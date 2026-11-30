import Product from '../models/productModel.js';

const SORT_OPTIONS = {
  newest: { createdAt: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  rating: { rating: -1 },
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getProducts = async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 8;
  const page = Math.max(1, Number(req.query.pageNumber) || 1);

  const filter = {};

  if (req.query.keyword?.trim()) {
    const regex = new RegExp(escapeRegex(req.query.keyword.trim()), 'i');
    filter.$or = [{ name: regex }, { brand: regex }, { category: regex }];
  }

  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }

  const sortOrder = SORT_OPTIONS[req.query.sort] || SORT_OPTIONS.newest;

  const [total, products, categories] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter)
      .sort(sortOrder)
      .limit(pageSize)
      .skip(pageSize * (page - 1)),
    Product.distinct('category'),
  ]);

  res.json({
    products,
    page,
    pages: Math.max(1, Math.ceil(total / pageSize)),
    total,
    categories: categories.sort(),
  });
};

const getTopProducts = async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(4);
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
};

const createProduct = async (req, res) => {
  const {
    name = 'Sample Product',
    price = 0,
    image = '/products-and-images/images/sample.jpg',
    brand = 'Sample Brand',
    category = 'Electronics',
    countInStock = 0,
    description = 'Sample description',
  } = req.body || {};

  const product = new Product({
    user: req.user._id,
    name,
    price,
    image,
    brand,
    category,
    countInStock,
    numReviews: 0,
    description,
  });

  const created = await product.save();
  res.status(201).json(created);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const { name, price, description, image, brand, category, countInStock } = req.body;

  product.name = name ?? product.name;
  product.price = price ?? product.price;
  product.description = description ?? product.description;
  product.image = image ?? product.image;
  product.brand = brand ?? product.brand;
  product.category = category ?? product.category;
  product.countInStock = countInStock ?? product.countInStock;

  const updated = await product.save();
  res.json(updated);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await Product.deleteOne({ _id: product._id });
  res.json({ message: 'Product removed' });
};

const createProductReview = async (req, res) => {
  const { rating, comment } = req.body;
  const numericRating = Number(rating);

  if (!numericRating || numericRating < 1 || numericRating > 5 || !comment?.trim()) {
    res.status(400);
    throw new Error('Please provide a rating (1-5) and a comment');
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.some(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  product.reviews.push({
    name: req.user.name,
    rating: numericRating,
    comment: comment.trim(),
    user: req.user._id,
  });

  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;

  await product.save();
  res.status(201).json({ message: 'Review added' });
};

export {
  getProducts,
  getTopProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
};
