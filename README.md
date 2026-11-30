# Gaazo

**Curated Tech & Everyday Hardware Storefront** — a full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express 5, React 19, Node.js), styled with **Tailwind CSS 4** and **DaisyUI 5**, and bundled with **Vite 8**.

Gaazo provides a complete end-to-end shopping and store-management experience: cookie-based JWT authentication, instant guest demo access, searchable and filterable product catalog, persistent shopping cart, multi-step checkout with server-verified pricing and stock deduction, product reviews, and a role-protected Admin dashboard with image uploads.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Seeding](#database-seeding)
  - [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Frontend Routes](#frontend-routes)
- [Data Models](#data-models)
- [Pricing & Business Rules](#pricing--business-rules)
- [Author & License](#author--license)

---

## Features

### Storefront & Customer Experience
- **Authentication & Guest Demo**: Register, sign in, or launch a one-click **Demo Sign In (Guest)** session (`guest@gaazo.com`). Sessions use HTTP-only JWT cookies (`30d` expiration) with `Bearer` token fallback.
- **Catalog Discovery**: Search across product name, brand, and category; filter dynamically by category; sort by newest, price (ascending/descending), or rating; and browse paginated results.
- **Product Details & Verified Reviews**: View live stock status, pricing, ratings, and descriptions. Authenticated users can submit one rating (`1–5`) and comment per product, with average ratings recalculated automatically.
- **Persistent Shopping Cart**: Cart items, shipping address, and preferred payment method persist in `localStorage` (`gaazo_cart`), with live item count and price breakdown in the header and cart view.
- **Multi-Step Checkout**: Guided checkout flow (`Cart` → `Shipping` → `Payment` → `Place Order`) supporting **PayPal**, **Card**, and **Cash on Delivery**.
- **Server-Verified Orders & Inventory**: Totals, tax, and shipping are recalculated on the backend at order placement, stock levels are validated and atomically decremented, and order receipts track payment and delivery timestamps.
- **Profile & Order History**: Update account name, email, or password and review past orders from the user profile page.

### Admin Dashboard
- **Product Management**: Create sample products, edit all product attributes, upload product images (`.jpg`, `.jpeg`, `.png`, `.webp`, max `5 MB`) via `multer`, and delete listings.
- **Order Management**: Inspect all customer orders, check payment status, and mark orders as delivered.
- **User Management**: View registered users, edit user names, emails, or admin privileges, and remove non-admin users (admin deletion is blocked).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React `19.3`, Vite `8.4`, React Router `8.5`, Axios `1.21`, React Icons `5.7` |
| **Styling & UI** | Tailwind CSS `4.3` (`@tailwindcss/vite`), DaisyUI `5.8` (custom `gaazo` light theme) |
| **Backend** | Node.js (ES Modules), Express `5.3`, Mongoose `9.13`, Multer `2.5` |
| **Auth & Security** | `jsonwebtoken` `9.0`, `bcrypt` `6.0`, `cookie-parser` `1.4` |
| **Tooling** | `concurrently`, `nodemon`, `oxlint`, `dotenv`, `colors` |

---

## Project Structure

```text
gaazo/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection setup
│   ├── controllers/
│   │   ├── orderController.js     # Order creation, payment, delivery, queries
│   │   ├── productController.js   # Catalog filtering, CRUD, reviews
│   │   └── userController.js      # Auth, demo login, profile, admin user CRUD
│   ├── data/
│   │   ├── products.js            # Sample hardware catalog for seeding
│   │   └── users.js               # Sample admin & customer accounts for seeding
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT `protect` and `admin` route guards
│   │   └── errorMiddleware.js     # 404 handler and centralized error formatter
│   ├── models/
│   │   ├── orderModel.js          # Order schema
│   │   ├── productModel.js        # Product & embedded Review schemas
│   │   └── userModel.js           # User schema with bcrypt password hashing
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── uploadRoutes.js        # Multer image upload endpoint (/api/upload)
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── calcPrices.js          # Server-side subtotal, shipping, tax, total
│   │   └── generateToken.js       # Signs JWT & sets HTTP-only cookie
│   ├── seeder.js                  # CLI script to import or destroy seed data
│   └── server.js                  # Express app entry point & production static host
├── frontend/
│   ├── public/                    # Static assets & seeded product images
│   ├── src/
│   │   ├── components/            # Header, Footer, Product, Rating, Route guards, etc.
│   │   ├── context/               # AuthContext & CartContext providers
│   │   ├── hooks/                 # useAuth & useCart hooks
│   │   ├── screens/               # Storefront, checkout, profile & admin screens
│   │   ├── utils/                 # Axios API client & currency/date formatters
│   │   ├── App.jsx                # Root layout shell
│   │   ├── index.css              # Tailwind CSS + DaisyUI `gaazo` theme config
│   │   └── main.jsx               # React Router & context provider setup
│   ├── index.html
│   ├── package.json
│   └── vite.config.js             # Vite config with /api & /uploads proxy to :8000
├── uploads/                       # Uploaded product images (served at /uploads)
├── .env.example                   # Environment variable template
├── .gitignore
└── package.json                   # Root scripts & backend dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended; uses native ES Modules) and **npm**
- **MongoDB** instance (local MongoDB server or [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/princewritecode/gaazo.git
   cd gaazo
   ```

2. **Install backend and frontend dependencies**
   ```bash
   npm install
   npm install --prefix frontend
   ```

### Environment Variables

Create a `.env` file in the project root based on [`.env.example`](.env.example):

```env
NODE_ENV=development
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PAYPAL_CLIENT_ID=sb
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NODE_ENV` | Runtime mode (`development` or `production`) | `development` |
| `PORT` | Express API server port | `8000` |
| `MONGO_URI` | MongoDB connection string | *Required* |
| `JWT_SECRET` | Secret key used to sign JWT tokens | *Required* |
| `PAYPAL_CLIENT_ID` | PayPal client ID exposed via `/api/config/paypal` | `""` (`sb` in example) |

### Database Seeding

Populate MongoDB with sample users and 6 starter electronics products (or clear all collections):

```bash
# Import sample users and products
npm run data:import

# Destroy all users, products, and orders
npm run data:destroy
```

**Seeded Sample Accounts** *(development only — change credentials in production)*:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| Admin | Admin User | `admin@gmail.com` | `123456` |
| Customer | John Doe | `john@gmail.com` | `123456` |
| Customer | Jane Doe | `jane@gmail.com` | `123456` |

> You can also sign in without seeding users by clicking **Demo Sign In (Guest)** on `/login`.

### Running the Application

**Development mode** (runs Express API on `http://localhost:8000` and Vite dev server on `http://localhost:5173` with `/api` and `/uploads` proxied to `:8000`):

```bash
npm run dev
```

**Production mode** (builds `frontend/dist` and serves both the API and static React SPA from Express):

```bash
npm run build
NODE_ENV=production npm start
```

---

## Available Scripts

### Root (`package.json`)

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `concurrently "npm run server" "npm run client"` | Run backend and frontend concurrently in dev mode |
| `npm run server` | `nodemon backend/server.js` | Run Express backend with hot reload |
| `npm run client` | `npm run dev --prefix frontend` | Run Vite frontend dev server |
| `npm start` | `node backend/server.js` | Start Express backend in standard Node mode |
| `npm run build` | `npm run build --prefix frontend` | Build production frontend bundle to `frontend/dist` |
| `npm run data:import` | `node backend/seeder.js` | Seed database with sample users and products |
| `npm run data:destroy` | `node backend/seeder.js -d` | Wipe all orders, products, and users from MongoDB |

### Frontend (`frontend/package.json`)

| Script | Description |
| :--- | :--- |
| `npm run dev --prefix frontend` | Start Vite dev server |
| `npm run build --prefix frontend` | Build production assets |
| `npm run lint --prefix frontend` | Run `oxlint` across frontend source files |
| `npm run preview --prefix frontend` | Preview the built production bundle locally |

---

## API Reference

All endpoints are prefixed under `/api` (except static uploads at `/uploads`).
**Access levels**: `Public` (no auth), `Private` (valid `jwt` cookie or `Authorization: Bearer` token), `Admin` (`Private` + `isAdmin: true`).

### Users (`/api/users`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users` | Public | Register a new user and issue JWT cookie |
| `POST` | `/api/users/login` | Public | Authenticate user with email & password |
| `POST` | `/api/users/demo` | Public | Sign in as or auto-create `guest@gaazo.com` |
| `POST` | `/api/users/logout` | Public | Clear the `jwt` HTTP-only cookie |
| `GET` | `/api/users/profile` | Private | Get logged-in user profile |
| `PUT` | `/api/users/profile` | Private | Update logged-in user name, email, or password |
| `GET` | `/api/users` | Admin | List all users (passwords excluded) |
| `GET` | `/api/users/:id` | Admin | Get user details by ID |
| `PUT` | `/api/users/:id` | Admin | Update user name, email, or `isAdmin` role |
| `DELETE` | `/api/users/:id` | Admin | Delete a non-admin user |

### Products (`/api/products`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Paginated catalog with `keyword`, `category`, `sort`, `pageNumber`, `pageSize` |
| `GET` | `/api/products/top` | Public | Top 4 highest-rated products |
| `GET` | `/api/products/:id` | Public | Get single product with reviews |
| `POST` | `/api/products` | Admin | Create a new product |
| `PUT` | `/api/products/:id` | Admin | Update product details |
| `DELETE` | `/api/products/:id` | Admin | Delete a product |
| `POST` | `/api/products/:id/reviews` | Private | Add a rating (`1–5`) and comment (one per user) |

### Orders (`/api/orders`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Private | Create order, compute prices server-side, decrement stock |
| `GET` | `/api/orders/mine` | Private | Get orders belonging to the authenticated user |
| `GET` | `/api/orders/:id` | Private | Get order by ID (owner or admin only) |
| `PUT` | `/api/orders/:id/pay` | Private | Mark order as paid with payment receipt data |
| `GET` | `/api/orders` | Admin | List all orders across all customers |
| `PUT` | `/api/orders/:id/deliver` | Admin | Mark order as delivered |

### Uploads & Config

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/upload` | Admin | Upload single image (`image` field; jpg/jpeg/png/webp, max `5 MB`) |
| `GET` | `/api/config/paypal` | Public | Return configured `PAYPAL_CLIENT_ID` |

---

## Frontend Routes

| Access | Path | Screen |
| :--- | :--- | :--- |
| **Public** | `/login` | Sign in & one-click Demo Guest login |
| **Public** | `/register` | New account registration |
| **Private** | `/` | Storefront home with search, category filter, sorting & pagination |
| **Private** | `/product/:id` | Product detail view, add to cart & customer reviews |
| **Private** | `/cart` | Shopping cart & order summary |
| **Private** | `/shipping` | Shipping address form (Step 2) |
| **Private** | `/payment` | Payment method selection (Step 3) |
| **Private** | `/placeorder` | Final order review & submission (Step 4) |
| **Private** | `/order/:id` | Order receipt, payment confirmation & delivery status |
| **Private** | `/profile` | Account settings & personal order history |
| **Admin** | `/admin/productlist` | Admin product catalog table |
| **Admin** | `/admin/product/:id/edit` | Edit product & upload product image |
| **Admin** | `/admin/orderlist` | Admin order management table |
| **Admin** | `/admin/userlist` | Admin user management table |
| **Admin** | `/admin/user/:id/edit` | Edit user details & admin role |
| **Fallback** | `*` | 404 Not Found screen |

---

## Data Models

- **User** (`backend/models/userModel.js`): `name`, `email` (unique, lowercase), `password` (bcrypt hashed on save), `isAdmin` (`Boolean`, default `false`), `timestamps`.
- **Product** (`backend/models/productModel.js`): `user` (creator ref), `name`, `image`, `brand`, `category`, `description`, `reviews` (`[Review]`: `name`, `rating`, `comment`, `user`), `rating`, `numReviews`, `price`, `countInStock`, `timestamps`.
- **Order** (`backend/models/orderModel.js`): `user` (ref), `orderItems` (`name`, `qty`, `image`, `price`, `product` ref), `shippingAddress` (`address`, `city`, `postalCode`, `country`), `paymentMethod`, `paymentResult` (`id`, `status`, `update_time`, `email_address`), `itemsPrice`, `taxPrice`, `shippingPrice`, `totalPrice`, `isPaid`, `paidAt`, `isDelivered`, `deliveredAt`, `timestamps`.

---

## Pricing & Business Rules

- **Shipping**: Free shipping when `itemsPrice > $100`; otherwise a flat `$10.00` fee (`$0.00` when cart is empty).
- **Tax**: `15%` calculated on `itemsPrice`, rounded to two decimal places.
- **Stock Integrity**: Order placement validates stock availability against live MongoDB documents and decrements `countInStock` via `Product.bulkWrite`.

---

## Author & License

- **Author**: Prince Patel ([@princewritecode](https://github.com/princewritecode))
- **Repository**: [github.com/princewritecode/gaazo](https://github.com/princewritecode/gaazo)
- **License**: [ISC](package.json)
