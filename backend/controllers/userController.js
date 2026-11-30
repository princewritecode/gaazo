import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
});

const authUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  generateToken(res, user._id);
  res.json(formatUser(user));
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password) {
    res.status(400);
    throw new Error('Name, email, and password are required');
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error('Password must be at least 6 characters');
  }

  const normalizedEmail = email.toLowerCase().trim();
  const exists = await User.findOne({ email: normalizedEmail });
  if (exists) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
  });

  generateToken(res, user._id);
  res.status(201).json(formatUser(user));
};

const demoLogin = async (req, res) => {
  let user = await User.findOne({ email: 'guest@gaazo.com' });

  if (!user) {
    user = await User.create({
      name: 'Guest User',
      email: 'guest@gaazo.com',
      password: `guest-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      isAdmin: false,
    });
  }

  generateToken(res, user._id);
  res.json(formatUser(user));
};

const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.json({ message: 'Logged out' });
};

const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(formatUser(user));
};

const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (req.body.name?.trim()) {
    user.name = req.body.name.trim();
  }

  if (req.body.email?.trim()) {
    const nextEmail = req.body.email.toLowerCase().trim();
    if (nextEmail !== user.email) {
      const taken = await User.findOne({ email: nextEmail });
      if (taken) {
        res.status(400);
        throw new Error('Email is already in use');
      }
      user.email = nextEmail;
    }
  }

  if (req.body.password) {
    if (req.body.password.length < 6) {
      res.status(400);
      throw new Error('Password must be at least 6 characters');
    }
    user.password = req.body.password;
  }

  const updated = await user.save();
  res.json(formatUser(updated));
};

const getUsers = async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
};

const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(user);
};

const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name?.trim() || user.name;
  user.email = req.body.email?.toLowerCase().trim() || user.email;
  if (typeof req.body.isAdmin === 'boolean') {
    user.isAdmin = req.body.isAdmin;
  }

  const updated = await user.save();
  res.json(formatUser(updated));
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (user.isAdmin) {
    res.status(400);
    throw new Error('Cannot delete an admin user');
  }

  await User.deleteOne({ _id: user._id });
  res.json({ message: 'User removed' });
};

export {
  authUser,
  registerUser,
  demoLogin,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
