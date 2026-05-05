# Flora Fusion – Complete Project Documentation

## A Beginner-Friendly Guide to Every File, Folder & Function

---

## Table of Contents

1. [What is Flora Fusion?](#1-what-is-flora-fusion)
2. [Technology Stack (Tools Used)](#2-technology-stack-tools-used)
3. [Project Folder Structure](#3-project-folder-structure)
4. [How the Application Works (Big Picture)](#4-how-the-application-works-big-picture)
5. [BACKEND – In Detail](#5-backend--in-detail)
   - 5.1 [server.js – The Starting Point](#51-serverjs--the-starting-point)
   - 5.2 [.env – Configuration / Secret Settings](#52-env--configuration--secret-settings)
   - 5.3 [package.json – Project Dependencies](#53-packagejson--project-dependencies)
   - 5.4 [config/db.js – Database Connection](#54-configdbjs--database-connection)
   - 5.5 [models/ – Data Blueprints](#55-models--data-blueprints)
   - 5.6 [middleware/auth.js – Request Guard](#56-middlewareauthjs--request-guard)
   - 5.7 [routes/ – URL Paths](#57-routes--url-paths)
   - 5.8 [controllers/ – Business Logic](#58-controllers--business-logic)
   - 5.9 [utils/sendEmail.js – Email Sender](#59-utilssendemailjs--email-sender)
   - 5.10 [seeder.js – Sample Data Loader](#510-seederjs--sample-data-loader)
6. [FRONTEND – In Detail](#6-frontend--in-detail)
   - 6.1 [index.html – Home Page](#61-indexhtml--home-page)
   - 6.2 [shop.html – Shop Page](#62-shophtml--shop-page)
   - 6.3 [product.html – Single Product Page](#63-producthtml--single-product-page)
   - 6.4 [cart.html – Shopping Cart Page](#64-carthtml--shopping-cart-page)
   - 6.5 [checkout.html – Checkout Page](#65-checkouthtml--checkout-page)
   - 6.6 [login.html – Login Page](#66-loginhtml--login-page)
   - 6.7 [signup.html – Sign Up Page](#67-signuphtml--sign-up-page)
   - 6.8 [forgot-password.html – Forgot Password Page](#68-forgot-passwordhtml--forgot-password-page)
   - 6.9 [reset-password.html – Reset Password Page](#69-reset-passwordhtml--reset-password-page)
   - 6.10 [js/utils.js – Shared Utility Functions](#610-jsutilsjs--shared-utility-functions)
   - 6.11 [js/navbar.js – Navbar & Footer Builder](#611-jsnavbarjs--navbar--footer-builder)
   - 6.12 [js/home.js – Home Page Logic](#612-jshomejs--home-page-logic)
   - 6.13 [js/shop.js – Shop Page Logic](#613-jsshopjs--shop-page-logic)
   - 6.14 [css/style.css – Global Styles](#614-cssstylecss--global-styles)
7. [ADMIN PANEL – In Detail](#7-admin-panel--in-detail)
   - 7.1 [admin/login.html – Admin Login](#71-adminloginhtml--admin-login)
   - 7.2 [admin/dashboard.html – Admin Dashboard](#72-admindashboardhtml--admin-dashboard)
   - 7.3 [admin/products.html – Product Management](#73-adminproductshtml--product-management)
   - 7.4 [admin/edit-product.html – Add / Edit Product](#74-adminedit-producthtml--add--edit-product)
   - 7.5 [admin/js/auth.js – Admin Auth Guard](#75-adminjsauthjs--admin-auth-guard)
   - 7.6 [admin/js/dashboard.js – Dashboard Logic](#76-adminjsdashboardjs--dashboard-logic)
   - 7.7 [admin/js/products.js – Products Table Logic](#77-adminjsproductsjs--products-table-logic)
   - 7.8 [admin/js/edit-product.js – Edit Product Logic](#78-adminjsedit-productjs--edit-product-logic)
   - 7.9 [admin/js/upload.js – Image Upload Logic](#79-adminjsuploadjs--image-upload-logic)
8. [Complete API Reference](#8-complete-api-reference)
9. [User Flows (Step-by-Step)](#9-user-flows-step-by-step)
10. [Data Storage: How localStorage Works in This Project](#10-data-storage-how-localstorage-works-in-this-project)
11. [How to Run the Project](#11-how-to-run-the-project)
12. [Glossary for Beginners](#12-glossary-for-beginners)

---

## 1. What is Flora Fusion?

Flora Fusion is a **full-stack e-commerce web application** for selling:

- **Plants** (Monstera, Snake Plant, etc.)
- **Pots & Planters** (Ceramic, Terracotta, Macramé, etc.)
- **Accessories** (Care kits, Fertilizer, Soil, etc.)

It has two separate areas:

- **Customer-facing website** – Users browse products, add them to a cart, and place orders.
- **Admin panel** – Admins manage products (add/edit/delete) and view orders.

---

## 2. Technology Stack (Tools Used)

| Area               | Tool                        | What It Does                                                        |
| ------------------ | --------------------------- | ------------------------------------------------------------------- |
| Backend Runtime    | **Node.js**                 | Runs JavaScript on the server                                       |
| Backend Framework  | **Express.js**              | Makes it easy to create API routes                                  |
| Database           | **MongoDB**                 | Stores all data (users, products, orders)                           |
| ODM (DB Helper)    | **Mongoose**                | Lets us define data structures for MongoDB                          |
| Authentication     | **JWT (jsonwebtoken)**      | Creates secure login tokens                                         |
| Password Security  | **bcryptjs**                | Hashes (scrambles) passwords so they are never stored as plain text |
| File Uploads       | **Multer**                  | Handles image file uploads                                          |
| Email              | **Nodemailer**              | Sends password-reset emails                                         |
| Environment Config | **dotenv**                  | Loads secret settings from `.env` file                              |
| Frontend           | **HTML + CSS + JavaScript** | Plain web pages (no React/Vue)                                      |
| CSS Framework      | **Bootstrap 5**             | Pre-built CSS classes for layout and components                     |
| Icons              | **Font Awesome 6**          | Icon library used throughout the UI                                 |

---

## 3. Project Folder Structure

```
flora-fusion/
│
├── backend/                    ← All server-side code
│   ├── .env                    ← Secret configuration (DB URL, JWT secret, etc.)
│   ├── package.json            ← Lists all backend dependencies
│   ├── server.js               ← MAIN ENTRY POINT – starts the server
│   │
│   ├── config/
│   │   └── db.js               ← Connects to MongoDB
│   │
│   ├── models/                 ← Data structure blueprints
│   │   ├── User.js             ← Blueprint for a User in DB
│   │   ├── Product.js          ← Blueprint for a Product in DB
│   │   └── Order.js            ← Blueprint for an Order in DB
│   │
│   ├── middleware/
│   │   └── auth.js             ← Checks if a user is logged in / is admin
│   │
│   ├── routes/                 ← URL path definitions
│   │   ├── auth.js             ← /api/auth routes
│   │   ├── products.js         ← /api/products routes
│   │   ├── orders.js           ← /api/orders routes
│   │   └── upload.js           ← /api/upload route
│   │
│   ├── controllers/            ← The actual business logic
│   │   ├── authController.js   ← Register, Login, Forgot/Reset Password
│   │   ├── productController.js← Get/Create/Update/Delete Products
│   │   └── orderController.js  ← Create/Get Orders, Update Status
│   │
│   ├── utils/
│   │   └── sendEmail.js        ← Helper to send emails
│   │
│   ├── seeder.js               ← Script to fill DB with sample products
│   └── uploads/                ← Folder where uploaded images are saved
│
└── frontend/                   ← All client-side (browser) code
    ├── index.html              ← Home page
    ├── shop.html               ← Shop/catalog page
    ├── product.html            ← Single product detail page
    ├── cart.html               ← Shopping cart page
    ├── checkout.html           ← Checkout / order placement page
    ├── login.html              ← Customer login page
    ├── signup.html             ← Customer registration page
    ├── forgot-password.html    ← Forgot password form
    ├── reset-password.html     ← Reset password form
    │
    ├── css/
    │   └── style.css           ← Global custom CSS styles
    │
    ├── js/
    │   ├── utils.js            ← Shared helper functions (cart, auth, API)
    │   ├── navbar.js           ← Builds navbar and footer HTML
    │   ├── home.js             ← Home page product loading logic
    │   └── shop.js             ← Shop page filter and display logic
    │
    ├── images/                 ← Local plant images (Plant_1.png … Plant_5.png)
    │
    └── admin/                  ← Separate Admin Panel
        ├── login.html          ← Admin login page
        ├── dashboard.html      ← Admin dashboard (overview)
        ├── products.html       ← Admin product list
        ├── edit-product.html   ← Add/Edit a product form
        │
        ├── css/
        │   └── admin.css       ← Admin-specific styles
        │
        └── js/
            ├── auth.js         ← Admin auth guard (redirect if not admin)
            ├── dashboard.js    ← Loads stats and recent products
            ├── products.js     ← Product list table logic
            ├── edit-product.js ← Load/save product form data
            └── upload.js       ← Image upload when editing a product
```

---

## 4. How the Application Works (Big Picture)

Think of this project like a restaurant:

```
CUSTOMER (Browser)
       │
       │  makes a request (e.g., "Show me all plants")
       ▼
WAITER (Routes – routes/products.js)
       │
       │  sends it to the right person
       ▼
CHEF (Controller – productController.js)
       │
       │  talks to the database
       ▼
STORAGE ROOM (MongoDB via Mongoose Models)
       │
       │  returns the data
       ▼
CHEF formats the response
       │
       ▼
WAITER delivers it back to the CUSTOMER
```

**The request lifecycle:**

1. User opens a web page in their browser
2. The browser JavaScript (in `/frontend/js/`) calls the backend API using `fetch()`
3. The request arrives at `server.js`
4. Server.js passes it to the correct **Route** file
5. The Route file calls the correct **Controller** function
6. The Controller function may check **Middleware** (is the user logged in?)
7. The Controller talks to the **Model** (database blueprint)
8. The Model queries **MongoDB** for data
9. Data flows back through Controller → Route → Response → Browser
10. Browser JavaScript renders the data as HTML on the page

---

## 5. BACKEND – In Detail

### 5.1 `server.js` – The Starting Point

**File path:** `backend/server.js`

This is the **heart of the backend**. When you run `node server.js`, this file executes first and sets everything up.

```javascript
const express = require("express"); // Import the Express framework
const cors = require("cors"); // Allows frontend to talk to backend
const dotenv = require("dotenv"); // Loads .env variables
const path = require("path"); // Node.js built-in for file paths
const connectDB = require("./config/db"); // Our database connector

dotenv.config(); // Read the .env file and load all variables
connectDB(); // Connect to MongoDB

const app = express(); // Create the Express application
```

**Middleware section** – Middleware are functions that run on every incoming request before it reaches a route:

```javascript
app.use(cors());                          // Allow all cross-origin requests
app.use(express.json());                  // Parse incoming JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use("/uploads", express.static(...)); // Serve uploaded images as static files
app.use(express.static(...));             // Serve frontend HTML files
```

> **Beginner tip:** Think of middleware like a security checkpoint at an airport. Every passenger (request) must pass through it before boarding their flight (reaching the route).

**Route registration:**

```javascript
app.use("/api/auth", require("./routes/auth")); // All auth-related URLs
app.use("/api/products", require("./routes/products")); // All product URLs
app.use("/api/orders", require("./routes/orders")); // All order URLs
app.use("/api/upload", require("./routes/upload")); // Image upload URL
```

**Health check endpoint:** A simple route to verify the server is running:

```javascript
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Flora Fusion API is running!" });
});
```

**Global error handler** – Catches any unhandled errors:

```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});
```

**Server startup:**

```javascript
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Flora Fusion Server running on http://localhost:${PORT}`);
});
```

> The server listens on **port 5000** by default. Every API call from the frontend goes to `http://localhost:5000/api/...`

---

### 5.2 `.env` – Configuration / Secret Settings

**File path:** `backend/.env`

This file stores **sensitive configuration** that should never be shared publicly (like passwords and secret keys). The `dotenv` package reads this file and makes these values available as `process.env.VARIABLE_NAME`.

```
PORT=5000                                    ← Server port
MONGO_URI=mongodb://localhost:27017/flora-fusion  ← MongoDB connection string
JWT_SECRET=flora_fusion_jwt_secret_key_2024  ← Secret key for signing tokens
JWT_EXPIRE=30d                               ← JWT tokens expire after 30 days
NODE_ENV=development                         ← Tells app it's in development mode

SMTP_HOST=smtp.gmail.com                     ← Email server address
SMTP_PORT=587                                ← Email server port
SMTP_EMAIL=...                               ← Gmail address to send emails from
SMTP_PASSWORD=...                            ← Gmail app password
FROM_EMAIL=...                               ← Email shown as "From" address
FROM_NAME=FloraFusion                        ← Name shown in the email
```

> **Important:** The `.env` file is listed in `.gitignore`, meaning it won't be pushed to GitHub. This keeps secrets safe.

---

### 5.3 `package.json` – Project Dependencies

**File path:** `backend/package.json`

Lists all the external packages (libraries) the backend needs:

| Package              | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `express`            | Web framework – handles routing and HTTP                |
| `mongoose`           | Connects to and queries MongoDB                         |
| `bcryptjs`           | Hashes passwords before storing them                    |
| `jsonwebtoken`       | Creates and verifies JWT tokens                         |
| `dotenv`             | Loads `.env` variables                                  |
| `cors`               | Allows browsers to make requests from different origins |
| `multer`             | Handles file (image) uploads                            |
| `nodemailer`         | Sends emails                                            |
| `nodemon` (dev only) | Automatically restarts server when files change         |

**Scripts:**

```json
"start": "node server.js"    ← Run in production
"dev":   "nodemon server.js" ← Run in development (auto-restarts)
"seed":  "node seeder.js"    ← Fill database with sample data
```

---

### 5.4 `config/db.js` – Database Connection

**File path:** `backend/config/db.js`

This file contains one function: `connectDB()`. It attempts to connect to the MongoDB database.

```javascript
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Stop the server if DB won't connect
  }
};
```

> **Beginner tip:** `async/await` means "wait for this operation to finish before continuing." Connecting to a database takes time (it's a network operation), so we must wait for it.

- `process.exit(1)` means "shut down the program with an error code." If the database can't connect, there's no point running the server.

---

### 5.5 `models/` – Data Blueprints

Models define the **shape of data stored in MongoDB**. Think of a model like a form template – it specifies exactly what fields are required, what type they are, and what rules apply.

---

#### `models/User.js` – User Blueprint

Every registered user in the system follows this blueprint:

| Field                 | Type   | Rules                                                         |
| --------------------- | ------ | ------------------------------------------------------------- |
| `name`                | String | Required, max 50 chars                                        |
| `email`               | String | Required, unique, must be valid email format                  |
| `password`            | String | Required, min 6 chars, **not returned in queries by default** |
| `role`                | String | Either `"user"` or `"admin"`, defaults to `"user"`            |
| `resetPasswordToken`  | String | Temporary token for password resets                           |
| `resetPasswordExpire` | Date   | When the reset token expires                                  |
| `createdAt`           | Date   | Automatically set to current time                             |

**Key logic in this model:**

**1. Password hashing (pre-save hook):**

```javascript
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Only hash if password changed
  const salt = await bcrypt.genSalt(10); // Create random salt
  this.password = await bcrypt.hash(this.password, salt); // Hash the password
  next(); // Continue saving
});
```

> **What this means:** Before a user is saved to the database, this function automatically runs and converts the plain text password (e.g., `"mypassword123"`) into a scrambled hash (e.g., `"$2a$10$..."`) that cannot be reversed. This is a security best practice.

**2. Password comparison method:**

```javascript
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

> When a user logs in, we use `bcrypt.compare()` to check if the entered password matches the stored hash — without ever decrypting the hash.

**3. Password reset token generator:**

```javascript
userSchema.methods.getResetPasswordToken = function () {
  const resetToken = crypto.randomBytes(20).toString("hex"); // Random 20-byte token

  // Hash the token and store the HASH in the database (not the plain token)
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Token expires in 10 minutes
  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken; // Return the PLAIN token (sent in the email link)
};
```

> The plain token goes in the email link. The database stores the hashed version. When the user clicks the link, we hash their token and compare it with the stored hash.

---

#### `models/Product.js` – Product Blueprint

Every product in the store follows this blueprint:

| Field         | Type    | Rules                                                      |
| ------------- | ------- | ---------------------------------------------------------- |
| `name`        | String  | Required, max 100 chars                                    |
| `price`       | Number  | Required, cannot be negative                               |
| `category`    | String  | Required, must be `"plants"`, `"pots"`, or `"accessories"` |
| `image`       | String  | Required, URL to the product image                         |
| `description` | String  | Required, max 500 chars                                    |
| `stock`       | Number  | Required, cannot be negative, defaults to 0                |
| `rating`      | Number  | 0 to 5, defaults to 0                                      |
| `numReviews`  | Number  | Count of reviews, defaults to 0                            |
| `featured`    | Boolean | Whether it's a featured product, defaults to false         |
| `newArrival`  | Boolean | Whether it's a new arrival, defaults to false              |
| `bestSeller`  | Boolean | Whether it's a best seller, defaults to false              |
| `createdAt`   | Date    | Automatically set to current time                          |

**Text index for search:**

```javascript
productSchema.index({ name: "text", description: "text", category: "text" });
```

> This tells MongoDB to create a special search index on these three fields, enabling fast text search queries.

---

#### `models/Order.js` – Order Blueprint

Every placed order follows this blueprint:

| Field             | Type     | Description                                                                 |
| ----------------- | -------- | --------------------------------------------------------------------------- |
| `userId`          | ObjectId | Reference to which User placed the order                                    |
| `products`        | Array    | List of ordered items (each with productId, name, price, quantity, image)   |
| `shippingAddress` | Object   | fullName, address, city, state, pincode, phone                              |
| `paymentMethod`   | String   | `"cod"`, `"razorpay"`, or `"card"`                                          |
| `paymentResult`   | Object   | Payment gateway response (id, status, update_time)                          |
| `totalAmount`     | Number   | Total price of all items                                                    |
| `shippingPrice`   | Number   | Shipping cost (0 if free)                                                   |
| `status`          | String   | `"pending"` → `"processing"` → `"shipped"` → `"delivered"` or `"cancelled"` |
| `isPaid`          | Boolean  | Whether payment has been received                                           |
| `paidAt`          | Date     | When it was paid                                                            |
| `isDelivered`     | Boolean  | Whether delivery is complete                                                |
| `deliveredAt`     | Date     | When it was delivered                                                       |
| `createdAt`       | Date     | Order creation time                                                         |

> **`ref: "User"`** and **`ref: "Product"`** mean these are **references** to documents in other collections (like foreign keys in SQL databases). Using `.populate()` in queries fills in the actual data from those referenced documents.

---

### 5.6 `middleware/auth.js` – Request Guard

**File path:** `backend/middleware/auth.js`

Middleware functions run **between** receiving a request and executing a controller. This file exports two middleware functions:

---

#### `protect` – Verify JWT Token

```javascript
exports.protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1]; // Extract the token part
  }

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify and decode
    req.user = await User.findById(decoded.id).select("-password"); // Attach user to request
    next(); // Continue to the controller
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Not authorized, token failed" });
  }
};
```

**How JWT authentication works, step by step:**

1. User logs in → server creates a JWT token containing the user's ID
2. Frontend stores this token in `localStorage`
3. Every future request to protected routes includes `Authorization: Bearer <token>` in the header
4. The `protect` middleware extracts the token, verifies it with the secret key
5. If valid, it decodes the user ID, finds the user in the DB, and attaches it to `req.user`
6. The controller can then access `req.user` to know who made the request

---

#### `adminOnly` – Check if User is Admin

```javascript
exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next(); // User is admin, proceed
  } else {
    return res
      .status(403)
      .json({ success: false, message: "Not authorized as admin" });
  }
};
```

> This middleware runs AFTER `protect`. It checks if the already-authenticated user has the `"admin"` role. If not, it returns a 403 Forbidden error.

**Status codes used:**

- `401 Unauthorized` – Not logged in (no token or invalid token)
- `403 Forbidden` – Logged in but doesn't have permission

---

### 5.7 `routes/` – URL Paths

Routes are like a **switchboard** that connects incoming URLs to the right controller function.

---

#### `routes/auth.js`

```javascript
router.post("/register", register); // POST /api/auth/register
router.post("/login", login); // POST /api/auth/login
router.get("/me", protect, getMe); // GET /api/auth/me (protected)
router.post("/forgotpassword", forgotPassword); // POST /api/auth/forgotpassword
router.put("/resetpassword/:resettoken", resetPassword); // PUT /api/auth/resetpassword/TOKEN
```

> **`:resettoken`** is a URL parameter. If the URL is `/api/auth/resetpassword/abc123`, then `req.params.resettoken` will be `"abc123"`.

---

#### `routes/products.js`

```javascript
router.get("/", getProducts); // GET /api/products (public)
router.get("/:id", getProduct); // GET /api/products/ID (public)
router.post("/", protect, adminOnly, createProduct); // POST /api/products (admin only)
router.put("/:id", protect, adminOnly, updateProduct); // PUT /api/products/ID (admin only)
router.delete("/:id", protect, adminOnly, deleteProduct); // DELETE /api/products/ID (admin only)
```

> Routes with both `protect` and `adminOnly` in the middle require the user to be logged in AND have admin role. Multiple middleware run in the order they are listed.

---

#### `routes/orders.js`

```javascript
router.post("/", protect, createOrder); // POST /api/orders (logged in user)
router.get("/", protect, getMyOrders); // GET /api/orders (logged in user)
router.get("/all", protect, adminOnly, getAllOrders); // GET /api/orders/all (admin only)
router.get("/:id", protect, getOrder); // GET /api/orders/ID (logged in user)
router.put("/:id/status", protect, adminOnly, updateOrderStatus); // PUT /api/orders/ID/status (admin)
```

> **Note:** `/all` must come BEFORE `/:id` in the route file, otherwise Express would treat "all" as an `:id` parameter.

---

#### `routes/upload.js`

This route file is special because it also configures the **Multer** file upload middleware:

```javascript
// Where to save uploaded files
const storage = multer.diskStorage({
  destination(req, file, cb) { cb(null, "uploads/"); },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    // Result: "image-1677654321000.png"
  },
});

// File type validation
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);
  if (extname && mimetype) return cb(null, true);
  else cb("Images only! (jpg, jpeg, png, webp)");
}

// Configure multer: 5MB max, image files only
const upload = multer({ storage, limits: { fileSize: 5000000 }, fileFilter: ... });

// The upload route – admin only
router.post("/", protect, adminOnly, upload.single("image"), (req, res) => {
  const imagePath = `/uploads/${req.file.filename}`;
  res.json({ success: true, image: imagePath });
});
```

**How image upload works:**

1. Admin sends a POST request with an image file attached (multipart/form-data)
2. Multer saves the file to `backend/uploads/` folder with a timestamped name
3. The route returns the path `/uploads/image-TIMESTAMP.png`
4. The frontend stores this path as the product's `image` field
5. When displaying, the server serves this file at `http://localhost:5000/uploads/image-TIMESTAMP.png` (because of the static file middleware in `server.js`)

---

### 5.8 `controllers/` – Business Logic

Controllers contain the actual logic for each operation. They receive the request (`req`), perform operations, and send back a response (`res`).

---

#### `controllers/authController.js`

**`generateToken(id)` – Helper function**

```javascript
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};
```

> Creates a JWT token that encodes the user's ID. The token is signed with the secret key, so it cannot be faked. It expires after 30 days (`JWT_EXPIRE=30d`).

---

**`register` – Create a new user account**

Steps:

1. Extract `name`, `email`, `password` from `req.body`
2. Check if an account with that email already exists
3. If yes → return error "Email already registered"
4. If no → create the user (the model's pre-save hook automatically hashes the password)
5. Generate a JWT token
6. Return the token and user info to the frontend

---

**`login` – Authenticate a user**

Steps:

1. Extract `email` and `password` from `req.body`
2. Validate that both fields are provided
3. Find user by email (use `.select("+password")` because password has `select: false` by default)
4. If no user found → return "Invalid email or password"
5. Call `user.matchPassword(password)` to compare entered password with stored hash
6. If password doesn't match → return "Invalid email or password"
7. Generate JWT token
8. Return token and user info

> **Security note:** Both "user not found" and "wrong password" return the same error message. This prevents attackers from knowing which emails are registered.

---

**`getMe` – Get current user's profile**

Simply finds and returns the user by the ID attached to `req.user` by the `protect` middleware.

---

**`forgotPassword` – Send password reset email**

Steps:

1. Find user by email from `req.body.email`
2. If not found → return "There is no user with that email"
3. Call `user.getResetPasswordToken()` to generate a reset token
4. Save the user (storing the hashed token + expiry in the database)
5. Build the reset URL: `http://your-frontend/reset-password.html?token=PLAIN_TOKEN`
6. Call `sendEmail()` to send the reset link to the user's email
7. If email sending fails → clear the token from the database and return error

---

**`resetPassword` – Set a new password**

Steps:

1. Get the plain token from `req.params.resettoken`
2. Hash it with SHA-256 (to match what's stored in the database)
3. Find the user where `resetPasswordToken === hashedToken` AND `resetPasswordExpire > now`
4. If not found → "Invalid or expired token"
5. Set `user.password = req.body.password` (the pre-save hook will hash it again)
6. Clear the reset token fields
7. Save the user
8. Return success

---

#### `controllers/productController.js`

**`getProducts` – Fetch products with filtering and sorting**

This is the most complex product function. It builds a MongoDB **query object** based on URL query parameters:

```javascript
// URL example: /api/products?search=monstera&category=plants&minPrice=200&maxPrice=1000&sort=price-asc

let query = {};

// Text search in name or description
if (search) {
  query.$or = [
    { name: { $regex: search, $options: "i" } }, // case-insensitive match
    { description: { $regex: search, $options: "i" } }, // in description too
  ];
}

// Filter by category
if (category && category !== "all") query.category = category;

// Filter by price range
if (minPrice || maxPrice) {
  query.price = {};
  if (minPrice) query.price.$gte = Number(minPrice); // greater than or equal
  if (maxPrice) query.price.$lte = Number(maxPrice); // less than or equal
}

// Filter by flags
if (featured === "true") query.featured = true;
if (newArrival === "true") query.newArrival = true;
if (bestSeller === "true") query.bestSeller = true;

// Sort options
let sortOption = { createdAt: -1 }; // Default: newest first
if (sort === "price-asc") sortOption = { price: 1 }; // Lowest price first
if (sort === "price-desc") sortOption = { price: -1 }; // Highest price first
if (sort === "rating") sortOption = { rating: -1 }; // Highest rated first

const products = await Product.find(query).sort(sortOption);
```

> **MongoDB query operators:**
>
> - `$or` – matches documents where at least one condition is true
> - `$regex` – pattern matching (like a search)
> - `$options: "i"` – case insensitive
> - `$gte` – greater than or equal to
> - `$lte` – less than or equal to

**`getProduct`** – Find one product by its `_id`

**`createProduct`** – Create a new product from the request body

**`updateProduct`** – Find a product by ID and update it

**`deleteProduct`** – Find a product by ID and delete it

All CRUD operations follow this pattern:

- Success → `res.json({ success: true, product })`
- Not found → `res.status(404).json({ success: false, message: "Product not found" })`
- Server error → `res.status(500).json({ success: false, message: error.message })`

---

#### `controllers/orderController.js`

**`createOrder`** – Place a new order

Steps:

1. Extract `products`, `shippingAddress`, `paymentMethod`, `totalAmount`, `shippingPrice` from `req.body`
2. Validate that `products` array is not empty
3. Create the order with `userId: req.user._id` (from the `protect` middleware)
4. Return the created order

**`getMyOrders`** – Get orders for the logged-in user

```javascript
const orders = await Order.find({ userId: req.user._id })
  .populate("products.productId", "name image price") // Fill in product details
  .sort({ createdAt: -1 }); // Newest first
```

> **`.populate()`** is a Mongoose feature that replaces the `productId` reference with the actual product data (name, image, price) from the Products collection.

**`getOrder`** – Get a specific order by ID

Has a security check:

```javascript
if (
  order.userId.toString() !== req.user._id.toString() &&
  req.user.role !== "admin"
) {
  return res.status(403).json({ message: "Not authorized" });
}
```

> Users can only see their own orders. Admins can see any order.

**`getAllOrders`** – Get ALL orders (admin only)

Populates both user info and product info for each order.

**`updateOrderStatus`** – Change order status (admin only)

Admin can change status to: `"pending"` → `"processing"` → `"shipped"` → `"delivered"` or `"cancelled"`.

---

### 5.9 `utils/sendEmail.js` – Email Sender

**File path:** `backend/utils/sendEmail.js`

This utility function sends an email using Nodemailer.

```javascript
const sendEmail = async (options) => {
  // options = { email, subject, message }

  // If SMTP is not configured, just log the email (development mode)
  const isPlaceholder = !process.env.SMTP_EMAIL || ...;
  if (isPlaceholder) {
    console.log("DEVELOPMENT MODE: Email Sending Mocked");
    console.log(`To: ${options.email}`);
    return;
  }

  // Create the email transporter (connection to Gmail)
  const transporter = nodemailer.createTransport({ service: "gmail", auth: {...} });

  // Send the email
  await transporter.sendMail({
    from: `FloraFusion <email@example.com>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  });
};
```

> **Nodemailer** is like a mail client for Node.js. It creates a connection to an SMTP server (Gmail in this case) and sends emails through it. In development, if SMTP credentials aren't configured, it just prints the email to the console instead of actually sending it.

---

### 5.10 `seeder.js` – Sample Data Loader

**File path:** `backend/seeder.js`

This is a **one-time script** you run to fill the database with sample products and test users. It is NOT part of the running server.

```javascript
// Run with: npm run seed (which runs: node seeder.js)

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // 1. Delete ALL existing products and users
  await Product.deleteMany({});
  await User.deleteMany({});

  // 2. Insert 16 sample products (plants, pots, accessories)
  await Product.insertMany(products);

  // 3. Create an admin account
  await User.create({
    name: "Admin",
    email: "admin@florafusion.com",
    password: "admin123",
    role: "admin",
  });

  // 4. Create a test user account
  await User.create({
    name: "Test User",
    email: "user@florafusion.com",
    password: "user123",
    role: "user",
  });

  process.exit(0); // Done!
};
```

**After running the seeder:**

- Admin login: `admin@florafusion.com` / `admin123`
- User login: `user@florafusion.com` / `user123`
- 16 products are available in 3 categories

---

## 6. FRONTEND – In Detail

The frontend is built with **plain HTML, CSS, and JavaScript** (no framework like React). Each page is a separate HTML file. Shared functionality is extracted into JavaScript utility files that are loaded by each page.

---

### 6.1 `index.html` – Home Page

**File path:** `frontend/index.html`

The main landing page of the store. It contains these sections:

| Section               | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| **Hero**              | Large banner with headline, CTA buttons, floating info cards |
| **Categories**        | 3 cards linking to Plants, Pots, Accessories in the shop     |
| **New Arrivals**      | Product grid loaded from API (`?newArrival=true`)            |
| **Best Sellers**      | Product grid loaded from API (`?bestSeller=true`)            |
| **Brand Story**       | About section with values (sourcing, delivery, support)      |
| **Featured Products** | Product grid loaded from API (`?featured=true`)              |
| **Newsletter**        | Email subscription form                                      |

**Key HTML patterns:**

```html
<!-- Navbar is injected here by navbar.js -->
<div id="navbar-placeholder" data-page="home"></div>

<!-- Product grids are empty divs, filled by home.js via API calls -->
<div id="new-arrivals-grid" class="row g-4">
  <div class="spinner"></div>
  ← Shows while loading
</div>

<!-- Footer is injected here by navbar.js -->
<div id="footer-placeholder"></div>

<!-- Scripts loaded at the bottom (in order) -->
<script src="js/utils.js"></script>
← Shared functions
<script src="js/navbar.js"></script>
← Navbar injection
<script src="js/home.js"></script>
← Page-specific logic
```

> **Why load scripts at the bottom?** The HTML must be parsed first so elements like `#new-arrivals-grid` exist before JavaScript tries to find them.

---

### 6.2 `shop.html` – Shop Page

**File path:** `frontend/shop.html`

A two-column layout:

- **Left sidebar** (col-lg-3): Filter panel with search, category radio buttons, price slider, tag checkboxes
- **Right content area** (col-lg-9): Product grid

**Filter controls:**

```html
<input type="text" id="search-input" oninput="filterProducts()" />

<input
  type="radio"
  name="category"
  value="all"
  checked
  onchange="filterProducts()"
/>
<input
  type="radio"
  name="category"
  value="plants"
  onchange="filterProducts()"
/>

<input
  type="range"
  id="price-range"
  min="0"
  max="3000"
  value="3000"
  oninput="document.getElementById('price-display').textContent='₹'+this.value; filterProducts()"
/>

<input type="checkbox" id="filter-featured" onchange="filterProducts()" />
<input type="checkbox" id="filter-new" onchange="filterProducts()" />
<input type="checkbox" id="filter-bestseller" onchange="filterProducts()" />

<select id="sort-select" onchange="filterProducts()">
  <option value="newest">Newest First</option>
  <option value="price-asc">Price: Low to High</option>
  ...
</select>
```

> Every filter change calls `filterProducts()` from `shop.js`, which filters the locally-cached product array and re-renders the grid. **No extra API call is made** when filtering — all products are fetched once and filtering happens in the browser.

---

### 6.3 `product.html` – Single Product Page

**File path:** `frontend/product.html`

This page shows the detail view of one product. The product ID is passed in the URL:
`product.html?id=6507a8b4c3d2e1f0a9b8c7d6`

The JavaScript in this page reads `?id` from the URL and fetches that specific product from the API.

---

### 6.4 `cart.html` – Shopping Cart Page

**File path:** `frontend/cart.html`

The cart page is **entirely driven by JavaScript** — the HTML just has one empty `<div id="cart-wrapper">`. All the cart UI is generated by the `renderCart()` function in an inline `<script>` tag.

**`renderCart()` function:**

1. Calls `getCart()` from `utils.js` to read cart from `localStorage`
2. If empty → shows "Your cart is empty" message
3. If not empty → renders:
   - Left column: list of cart items (with quantity controls)
   - Right column: order summary (subtotal, shipping, total)

**Shipping logic:**

```javascript
const subtotal = getCartTotal();
const shipping = subtotal >= 999 ? 0 : 99; // FREE shipping over ₹999
const total = subtotal + shipping;
```

**Cart item controls:**

```javascript
function changeQty(productId, newQty) {
  updateQuantity(productId, newQty); // Updates localStorage
  renderCart(); // Re-renders the page
}

function removeItem(productId) {
  removeFromCart(productId);
  renderCart();
  showToast("Item removed from cart", "info");
}
```

---

### 6.5 `checkout.html` – Checkout Page

**File path:** `frontend/checkout.html`

Like the cart page, this page is entirely JavaScript-rendered. The `renderCheckout()` function runs on load.

**Login check:**

```javascript
if (!isLoggedIn()) {
  // Show "Login Required" message instead of the checkout form
  content.innerHTML = `...Please login to complete your purchase...`;
  return;
}
```

**Empty cart check:**

```javascript
const cart = getCart();
if (cart.length === 0) {
  window.location.href = "cart.html";
  return;
}
```

**The checkout form has two steps:**

1. **Shipping Information** – fullName, phone, pincode, address, city, state
2. **Payment Method** – Cash on Delivery or Razorpay

**`placeOrder()` function – the most important function in this file:**

```javascript
async function placeOrder() {
  // 1. Validate all required fields are filled
  // 2. Build the order data object
  // 3. Disable the button (prevent double submission)
  // 4. Call apiRequest('/orders', 'POST', orderData)
  // 5. If success → clear cart, show success modal
  // 6. If fail → show error toast, re-enable button
}
```

The order data sent to the API:

```javascript
{
  products: [{ productId, name, price, quantity, image }, ...],
  shippingAddress: { fullName, phone, address, city, state, pincode },
  paymentMethod: "cod",
  totalAmount: 1499,
  shippingPrice: 99
}
```

**Success modal:**
A fixed-position overlay that appears after a successful order, showing the order ID and a "Back to Home" button.

---

### 6.6 `login.html` – Login Page

**File path:** `frontend/login.html`

A glassmorphism-style login form (semi-transparent glass card on a blurred botanical background).

**Login form submit handler:**

```javascript
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // Prevent page reload

  // 1. Get email and password values
  // 2. Disable button, show "Logging in..."
  // 3. POST to http://localhost:5000/api/auth/login
  // 4. If token received:
  //    - Store token in localStorage as "ff_token"
  //    - Store user data as "ff_user"
  //    - Check if there's a redirect URL (from checkout)
  //    - Redirect to home or the saved redirect page
  // 5. If error → show alert with error message
});
```

**Redirect after login logic:**
If a user tries to checkout without being logged in, they are redirected to the login page. After successful login, the page checks `localStorage.getItem("redirectAfterLogin")` and sends them to where they were going.

---

### 6.7 `signup.html` – Sign Up Page

**File path:** `frontend/signup.html`

Similar design to login. The form collects name, email, password and sends a POST to `/api/auth/register`.

On success, it immediately stores the token and user in `localStorage` and redirects to `index.html`.

---

### 6.8 `forgot-password.html` – Forgot Password Page

**File path:** `frontend/forgot-password.html`

A simple form asking for the user's email. On submit:

1. Gets the current URL prefix (e.g., `http://localhost:5500/`)
2. POSTs to `/api/auth/forgotpassword` with `{ email, baseUrl }`
3. The backend uses `baseUrl` to construct the correct reset link
4. Shows an alert when the email is sent

---

### 6.9 `reset-password.html` – Reset Password Page

**File path:** `frontend/reset-password.html`

This page reads the reset token from the URL:

```javascript
const urlParams = new URLSearchParams(window.location.search);
const token = urlParams.get("token"); // from ?token=abc123

if (!token) {
  alert("Invalid or missing token.");
  window.location.href = "forgot-password.html";
}
```

The form collects new password and confirm password. On submit:

1. Validates passwords match
2. PUTs to `/api/auth/resetpassword/TOKEN` with the new password
3. On success → redirect to `login.html`

---

### 6.10 `js/utils.js` – Shared Utility Functions

**File path:** `frontend/js/utils.js`

This is the **most important JavaScript file** in the frontend. It is loaded by almost every page and provides all shared functionality.

---

**Configuration:**

```javascript
const API_BASE = "http://localhost:5000/api"; // All API calls start with this
const SERVER_URL = "http://localhost:5000"; // For building image URLs
```

---

**`getImageUrl(imagePath)`**

```javascript
function getImageUrl(imagePath) {
  if (!imagePath) return "fallback-image-url"; // Default if no image
  if (imagePath.startsWith("http")) return imagePath; // Already a full URL
  return `${SERVER_URL}${imagePath}`; // Convert /uploads/file.png → full URL
}
```

> Products uploaded by admin have paths like `/uploads/image-123.png`. This function converts them to `http://localhost:5000/uploads/image-123.png`.

---

**`apiRequest(endpoint, method, body)` – The Universal API Caller**

```javascript
async function apiRequest(endpoint, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`; // Add auth header if logged in

  const config = { method, headers };
  if (body) config.body = JSON.stringify(body); // Attach request body for POST/PUT

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return {
      ok: false,
      data: { message: "Network error. Is the server running?" },
    };
  }
}
```

> **Every API call in the app goes through this function.** It automatically:
>
> - Adds the auth token from localStorage
> - Handles JSON parsing
> - Returns a consistent `{ ok, status, data }` object
> - Catches network errors gracefully

---

**Authentication functions (localStorage management):**

```javascript
function getToken() {
  return localStorage.getItem("ff_token");
}
function getUser() {
  return JSON.parse(localStorage.getItem("ff_user"));
}
function setAuth(token, user) {
  localStorage.setItem("ff_token", token);
  localStorage.setItem("ff_user", JSON.stringify(user));
}
function clearAuth() {
  localStorage.removeItem("ff_token");
  localStorage.removeItem("ff_user");
}
function isLoggedIn() {
  return !!getToken();
} // !! converts value to boolean
function isAdmin() {
  const u = getUser();
  return u && u.role === "admin";
}
```

---

**Cart functions:**

```javascript
function getCart() {
  return JSON.parse(localStorage.getItem("ff_cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("ff_cart", JSON.stringify(cart));
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}
```

**`addToCart(product)`:**

```javascript
function addToCart(product) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.productId === product._id);

  if (idx > -1) {
    cart[idx].quantity += 1; // Already in cart → increase quantity
  } else {
    cart.push({
      productId: product._id,
      name,
      price,
      image,
      quantity: 1,
      stock,
    });
  }

  saveCart(cart);
  updateCartBadge(); // Update the cart count number in the navbar
  showToast(`${product.name} added to cart! 🛒`, "success");
}
```

**`updateQuantity(productId, qty)`:**

```javascript
function updateQuantity(productId, qty) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.productId === productId);
  if (idx > -1) {
    if (qty <= 0)
      cart.splice(idx, 1); // Remove if qty goes to 0
    else cart[idx].quantity = Math.min(qty, cart[idx].stock || 99); // Cap at stock limit
  }
  saveCart(cart);
  updateCartBadge();
}
```

---

**`showToast(message, type)` – Notification Pop-ups**

```javascript
function showToast(message, type = "success") {
  // Create the toast container if it doesn't exist yet
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container-custom";
    document.body.appendChild(container);
  }

  // Create the toast element
  const icons = { success: "✓", error: "✕", info: "ℹ" };
  const toast = document.createElement("div");
  toast.className = `toast-custom ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  // Auto-remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300); // Wait for CSS fade-out animation
  }, 3500);
}
```

---

**`updateNavbar()` – Sync navbar with login state**

```javascript
function updateNavbar() {
  if (isLoggedIn()) {
    const user = getUser();
    loginLink.style.display = "none"; // Hide "Login" button
    userMenu.style.display = "flex"; // Show username + logout button
    userName.textContent = user.name.split(" ")[0]; // Show first name
    adminLink.style.display = isAdmin() ? "block" : "none"; // Show Admin link for admins
  } else {
    loginLink.style.display = "block"; // Show "Login" button
    userMenu.style.display = "none"; // Hide user menu
  }
  updateCartBadge();
}
```

---

**`renderStars(rating)` – Star Rating Display**

```javascript
function renderStars(rating) {
  const full = Math.floor(rating); // e.g., rating=4.6 → full=4
  const half = rating % 1 >= 0.5; // 4.6 % 1 = 0.6 → half=true
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full)
      stars += '<i class="fas fa-star"></i>'; // Full star
    else if (i === full && half)
      stars += '<i class="fas fa-star-half-alt"></i>'; // Half star
    else stars += '<i class="far fa-star"></i>'; // Empty star
  }
  return stars;
}
```

---

**`initScrollAnimations()` – Fade-in on scroll**

```javascript
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 },
  ); // Trigger when 10% of element is visible

  document
    .querySelectorAll(".fade-in-up")
    .forEach((el) => observer.observe(el));
}
```

> The `IntersectionObserver` API watches for elements entering the viewport. When a `.fade-in-up` element scrolls into view, it adds the `"visible"` CSS class, which triggers a CSS animation (defined in `style.css`).

---

### 6.11 `js/navbar.js` – Navbar & Footer Builder

**File path:** `frontend/js/navbar.js`

This file dynamically generates and injects the navigation bar and footer HTML into every page.

**Why dynamic injection?** Instead of copying the same navbar HTML into every page, it is defined once as a JavaScript template string and injected where needed. This way, changes to the navbar only need to be made in one file.

**`renderNavbar(activePage)` function:**

```javascript
function renderNavbar(activePage = "") {
  return `
  <nav class="navbar navbar-expand-lg">
    ...
    <li class="nav-item">
      <a class="nav-link ${activePage === "home" ? "active" : ""}" href="index.html">Home</a>
    </li>
    ...
    <span id="cart-badge" class="cart-badge" style="display:none;">0</span>
    ...
  </nav>`;
}
```

> The `activePage` parameter adds the `"active"` CSS class to the correct nav link. Each HTML file passes its page name via `data-page="home"` on the navbar placeholder div.

**Auto-injection on DOM ready:**

```javascript
document.addEventListener("DOMContentLoaded", () => {
  const navEl = document.getElementById("navbar-placeholder");
  const footerEl = document.getElementById("footer-placeholder");

  if (navEl) {
    const page = navEl.dataset.page || ""; // Read data-page="home"
    navEl.outerHTML = renderNavbar(page); // Replace the div with the full navbar
  }

  if (footerEl) footerEl.outerHTML = renderFooter();

  if (typeof updateNavbar === "function") {
    updateNavbar(); // Sync login state (defined in utils.js)
  }
});
```

---

### 6.12 `js/home.js` – Home Page Logic

**File path:** `frontend/js/home.js`

---

**`createProductCard(product)` – Generate HTML for one product card**

```javascript
function createProductCard(product) {
  // Determine which badge to show (New/Best Seller/Featured)
  const badges = [];
  if (product.newArrival)
    badges.push('<span class="product-badge badge-new">New</span>');
  else if (product.bestSeller)
    badges.push('<span class="product-badge">Best Seller</span>');
  else if (product.featured)
    badges.push('<span class="product-badge">Featured</span>');

  return `
  <div class="col-lg-3 col-md-4 col-sm-6 fade-in-up">
    <div class="product-card">
      <div class="product-img-wrapper">
        ${badges.join("")}
        <img src="${getImageUrl(product.image)}" alt="${product.name}"
             onerror="this.src='fallback-url'">  ← fallback if image fails
        <button class="wishlist-btn"><i class="far fa-heart"></i></button>
      </div>
      <div class="product-card-body">
        <div class="product-category">${product.category}</div>
        <a href="product.html?id=${product._id}">${product.name}</a>
        <div class="product-price">${formatPrice(product.price)}</div>
        <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
      </div>
    </div>
  </div>`;
}
```

---

**`loadSection(endpoint, containerId, limit)` – Load a product section from the API**

```javascript
async function loadSection(endpoint, containerId, limit = 4) {
  const container = document.getElementById(containerId);
  try {
    const { data } = await apiRequest(endpoint); // Fetch from API
    if (data.success && data.products.length > 0) {
      const items = data.products.slice(0, limit); // Take first N products
      container.innerHTML = items.map(createProductCard).join(""); // Render cards
      initScrollAnimations(); // Set up scroll animations for new cards
    } else {
      container.innerHTML = "<div>No products found.</div>";
    }
  } catch {
    container.innerHTML = "<div>Failed to load products.</div>";
  }
}
```

**On page load:**

```javascript
document.addEventListener("DOMContentLoaded", () => {
  loadSection("/products?newArrival=true", "new-arrivals-grid", 4);
  loadSection("/products?bestSeller=true", "best-sellers-grid", 4);
  loadSection("/products?featured=true", "featured-grid", 4);
});
```

---

**`subscribeNewsletter()` – Newsletter form handler**

Validates the email format using a regex pattern, shows a success toast, and clears the input. (Note: This is a UI-only feature — no actual API call is made.)

---

### 6.13 `js/shop.js` – Shop Page Logic

**File path:** `frontend/js/shop.js`

---

**`loadAllProducts()` – Fetch all products once**

```javascript
let allProducts = []; // Store in module-level variable

async function loadAllProducts() {
  const { data } = await apiRequest("/products");
  if (data.success) {
    allProducts = data.products; // Cache all products
    filterProducts(); // Apply any initial URL filters
  }
}
```

---

**`filterProducts()` – Client-side filtering**

This is the core of the shop page. It reads all filter values from the HTML and filters the cached `allProducts` array:

```javascript
function filterProducts() {
  const search = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();
  const category =
    document.querySelector('input[name="category"]:checked')?.value || "all";
  const maxPrice = parseInt(document.getElementById("price-range").value);
  const featuredOnly = document.getElementById("filter-featured").checked;
  const newOnly = document.getElementById("filter-new").checked;
  const bestOnly = document.getElementById("filter-bestseller").checked;
  const sort = document.getElementById("sort-select").value;

  let filtered = allProducts.filter((p) => {
    if (
      search &&
      !p.name.toLowerCase().includes(search) &&
      !p.description.toLowerCase().includes(search)
    )
      return false; // Exclude if search text not found
    if (category !== "all" && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (featuredOnly && !p.featured) return false;
    if (newOnly && !p.newArrival) return false;
    if (bestOnly && !p.bestSeller) return false;
    return true; // Include this product
  });

  // Sort the filtered results
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "rating")
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Newest

  renderProducts(filtered);
}
```

---

**`applyURLParams()` – Read URL query parameters**

When you click "New Arrivals →" from the home page, it goes to `shop.html?newArrival=true`. This function reads those URL parameters and pre-checks the corresponding filter checkboxes:

```javascript
function applyURLParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category"); // e.g., "plants"
  const newArr = params.get("newArrival"); // "true"
  const best = params.get("bestSeller"); // "true"

  if (cat) {
    document.querySelector(`input[name="category"][value="${cat}"]`).checked =
      true;
  }
  if (newArr === "true") document.getElementById("filter-new").checked = true;
  if (best === "true")
    document.getElementById("filter-bestseller").checked = true;
}
```

---

**`toggleWishlist(btn)` – Heart button toggle**

Toggles the heart icon between outlined (`far fa-heart`) and filled (`fas fa-heart`) states. This is **only visual** — no actual wishlist is saved.

---

### 6.14 `css/style.css` – Global Styles

**File path:** `frontend/css/style.css`

This file defines all the custom CSS for the customer-facing website including:

- CSS custom properties (variables) for colors, fonts, spacing
- Navbar styles (scrolled state, transparent initial state)
- Product card styles
- Hero section layout
- Cart and checkout form styles
- Toast notification styles
- Spinner/loading animation
- Scroll animation keyframes for `.fade-in-up` elements
- Responsive breakpoints

---

## 7. ADMIN PANEL – In Detail

The admin panel is a separate mini-application inside `frontend/admin/`. It uses its own CSS (`admin.css`) and has its own auth system (storing tokens under `ff_admin_token` and `ff_admin_user` in localStorage, separate from customer tokens).

---

### 7.1 `admin/login.html` – Admin Login

A clean login form with email/password fields.

**Login logic:**

1. POST to `/api/auth/login`
2. Check that `data.user.role === "admin"` — if not, throw an error
3. Store token as `"ff_admin_token"` and user as `"ff_admin_user"`
4. Wait 1.5 seconds (to show "Login successful!" message)
5. Redirect to `dashboard.html`

> Note: The admin login uses a **separate key** (`ff_admin_token`) in localStorage from the regular user login (`ff_token`). This means an admin can be logged in as both an admin (in the admin panel) and as a regular user (in the storefront) simultaneously.

---

### 7.2 `admin/dashboard.html` – Admin Dashboard

A two-column layout:

- **Left sidebar** – Navigation links (Dashboard, Products, Orders, Customers, Logout)
- **Right main area** – Stats cards + Recent Products table

**Stats cards (hardcoded except for product count):**

- Total Products → dynamically loaded from API
- New Orders → hardcoded as 124 (placeholder)
- Total Revenue → hardcoded as $12,450 (placeholder)

---

### 7.3 `admin/products.html` – Product Management

Shows a table of all products with columns: Name, Category, Price, Stock, Featured status, Actions (Edit/Delete).

Has a search bar at the top for filtering the table by name or category.

---

### 7.4 `admin/edit-product.html` – Add / Edit Product

A comprehensive form for creating or editing a product. Fields:

- Name, Category (dropdown), Price, Stock
- Description (textarea)
- Featured, Best Seller, New Arrival (checkboxes)
- Image: upload from device OR enter URL manually

The page detects whether it is in **Edit mode** or **Create mode** by checking if `?id=` is in the URL.

---

### 7.5 `admin/js/auth.js` – Admin Auth Guard

**File path:** `frontend/admin/js/auth.js`

This script runs **immediately** on every admin page (it's an IIFE – Immediately Invoked Function Expression):

```javascript
(function () {
  const token = localStorage.getItem("ff_admin_token");
  const user = JSON.parse(localStorage.getItem("ff_admin_user"));
  const isLoginPage = window.location.pathname.includes("login.html");

  // If not logged in as admin and not on the login page → redirect to login
  if (!token || !user || user.role !== "admin") {
    if (!isLoginPage) window.location.href = "login.html";
  } else {
    // If already logged in and on login page → redirect to dashboard
    if (isLoginPage) window.location.href = "dashboard.html";
  }
})();
```

> This runs before any page content loads, so unauthorized users are immediately redirected.

**`logoutAdmin()`** – Clears admin credentials from localStorage and redirects to login page.

**`getAuthHeaders()`** – Returns headers with the admin's Bearer token for API calls.

---

### 7.6 `admin/js/dashboard.js` – Dashboard Logic

Fetches all products from the API and:

1. Shows the total product count in the stats card (`data.count`)
2. Renders the 5 most recently added products in the table (`data.products.slice(0, 5)`)

**`renderRecentProducts(products)`** – Builds table rows with product image, name, category badge, price, stock count, and in-stock/out-of-stock badge.

---

### 7.7 `admin/js/products.js` – Products Table Logic

Manages the full products management table.

**`fetchProducts()`** – Loads all products from API and renders them.

**`renderProducts(products)`** – Builds the table with:

- Product image thumbnail + name + ID
- Category badge
- Price
- Stock quantity
- Featured checkmark/X icon
- Edit and Delete action buttons

**`filterProducts()`** – Searches the locally cached `allProducts` array by name/category as you type.

**`deleteProduct(id)`**

```javascript
async function deleteProduct(id) {
  if (confirm("Are you sure you want to delete this product?")) {
    const response = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(), // Requires admin token
    });
    if (data.success) fetchProducts(); // Reload table after deletion
  }
}
```

**`editProduct(id)`** – Redirects to `edit-product.html?id=ID`

---

### 7.8 `admin/js/edit-product.js` – Edit Product Logic

**On page load (if `?id=` exists in URL):**

```javascript
async function fetchProductDetails(id) {
  const response = await fetch(`http://localhost:5000/api/products/${id}`);
  const { product } = await response.json();

  // Fill in all form fields with the existing product data
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  // ... etc for all fields

  // Show the current image preview
  if (product.image) {
    document.getElementById("imagePreview").src = fullImageUrl;
  }
}
```

**On form submit:**

```javascript
document.getElementById("productForm").addEventListener("submit", async (e) => {
  const productData = {
    name,
    category,
    price,
    stock,
    description,
    featured,
    bestSeller,
    newArrival,
    image,
  };

  // Decide: PUT (update) if editing, POST (create) if new
  const url = productId ? `.../api/products/${productId}` : ".../api/products";
  const method = productId ? "PUT" : "POST";

  const response = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(productData),
  });

  if (data.success) window.location.href = "products.html"; // Go back to product list
});
```

---

### 7.9 `admin/js/upload.js` – Image Upload Logic

Handles the image file input on the edit-product page:

```javascript
document.getElementById("imageInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];

  // 1. Show local preview immediately (without waiting for upload)
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.src = e.target.result;
  };
  reader.readAsDataURL(file); // Convert file to base64 for preview

  // 2. Upload the file to the server
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch("http://localhost:5000/api/upload", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }, // Note: NO Content-Type header (multer sets it)
    body: formData,
  });

  // 3. Store the returned image path in the hidden input
  if (data.success) document.getElementById("imageUrl").value = data.image; // e.g., "/uploads/image-123.png"
});
```

> **Why no `Content-Type` header for file uploads?** When uploading files with `FormData`, the browser must set the `Content-Type` to `multipart/form-data` with a boundary string automatically. If you set it manually, you break the format.

---

## 8. Complete API Reference

All endpoints are prefixed with `/api`.

### Authentication Endpoints

| Method | URL                              | Access  | Description                          |
| ------ | -------------------------------- | ------- | ------------------------------------ |
| `POST` | `/api/auth/register`             | Public  | Create a new user account            |
| `POST` | `/api/auth/login`                | Public  | Login and receive JWT token          |
| `GET`  | `/api/auth/me`                   | Private | Get current logged-in user's profile |
| `POST` | `/api/auth/forgotpassword`       | Public  | Send password reset email            |
| `PUT`  | `/api/auth/resetpassword/:token` | Public  | Set new password using reset token   |

### Product Endpoints

| Method   | URL                 | Access     | Description                                          |
| -------- | ------------------- | ---------- | ---------------------------------------------------- |
| `GET`    | `/api/products`     | Public     | Get all products (supports filters via query params) |
| `GET`    | `/api/products/:id` | Public     | Get a single product by ID                           |
| `POST`   | `/api/products`     | Admin only | Create a new product                                 |
| `PUT`    | `/api/products/:id` | Admin only | Update an existing product                           |
| `DELETE` | `/api/products/:id` | Admin only | Delete a product                                     |

**Query parameters for `GET /api/products`:**

- `?search=monstera` – Search by name or description
- `?category=plants` – Filter by category
- `?minPrice=200&maxPrice=1000` – Filter by price range
- `?featured=true` – Only featured products
- `?newArrival=true` – Only new arrivals
- `?bestSeller=true` – Only best sellers
- `?sort=price-asc` – Sort (newest, price-asc, price-desc, rating)

### Order Endpoints

| Method | URL                      | Access     | Description                               |
| ------ | ------------------------ | ---------- | ----------------------------------------- |
| `POST` | `/api/orders`            | Logged in  | Place a new order                         |
| `GET`  | `/api/orders`            | Logged in  | Get current user's orders                 |
| `GET`  | `/api/orders/all`        | Admin only | Get ALL orders                            |
| `GET`  | `/api/orders/:id`        | Logged in  | Get a specific order (own order or admin) |
| `PUT`  | `/api/orders/:id/status` | Admin only | Update order status                       |

### Upload Endpoint

| Method | URL           | Access     | Description                                  |
| ------ | ------------- | ---------- | -------------------------------------------- |
| `POST` | `/api/upload` | Admin only | Upload a product image (multipart/form-data) |

### Health Check

| Method | URL           | Access | Description                    |
| ------ | ------------- | ------ | ------------------------------ |
| `GET`  | `/api/health` | Public | Check if the server is running |

---

## 9. User Flows (Step-by-Step)

### Flow 1: Customer Purchases a Plant

```
1. Customer opens http://localhost:5000 (index.html)
2. Navbar is built by navbar.js, cart badge shows 0
3. home.js fetches featured/new/bestseller products from the API
4. Customer clicks "Shop Now" → goes to shop.html
5. shop.js fetches ALL products, renders them in a grid
6. Customer filters by "Plants", price slider ₹500
7. filterProducts() runs, re-renders only matching products
8. Customer clicks "Add to Cart" on Monstera
   → addToCart(product) runs in utils.js
   → Product is saved to localStorage["ff_cart"]
   → Cart badge updates to show "1"
   → Toast shows "Monstera Deliciosa added to cart! 🛒"
9. Customer clicks cart icon → goes to cart.html
10. renderCart() reads localStorage, shows the item
11. Customer adjusts quantity to 2 using the + button
12. Customer clicks "Proceed to Checkout" → goes to checkout.html
13. renderCheckout() checks isLoggedIn() → NOT logged in
14. Shows "Login Required" message
15. Customer clicks "Login to Continue"
    → redirectAfterLogin is saved in localStorage
    → Goes to login.html
16. Customer fills email/password, submits
    → POST /api/auth/login
    → Gets token back, stored in localStorage["ff_token"]
    → Redirected to checkout.html (from redirectAfterLogin)
17. renderCheckout() runs again → isLoggedIn() is true → shows form
18. Customer fills shipping details, selects "Cash on Delivery"
19. Clicks "Place Order"
    → placeOrder() runs
    → POST /api/orders with cart data and shipping info
    → Server creates order in MongoDB
    → clearCart() clears localStorage cart
    → Success modal appears with Order ID
20. Customer clicks "Back to Home"
```

---

### Flow 2: Admin Adds a New Product

```
1. Admin opens http://localhost:5000/admin/login.html
2. Fills admin email and password (admin@florafusion.com / admin123)
3. POST /api/auth/login
4. Server verifies credentials, returns token + user with role "admin"
5. Token stored as ff_admin_token, user as ff_admin_user
6. Redirected to dashboard.html
7. auth.js checks ff_admin_token → valid admin → stay on page
8. dashboard.js loads product stats and recent products table
9. Admin clicks "Products" in sidebar → goes to products.html
10. products.js loads all products, renders table
11. Admin clicks "Add Product" (or navigates to edit-product.html with no ?id)
12. Sees the empty product form
13. Admin uploads an image:
    → Selects file → upload.js fires
    → Local preview shows immediately
    → POST /api/upload with the image file (multipart/form-data)
    → Server saves file to /uploads/, returns path "/uploads/image-123.png"
    → Path stored in hidden imageUrl input
14. Admin fills name, price, category, description, stock, flags
15. Clicks "Save Product"
    → edit-product.js reads all form values
    → POST /api/products with JSON data and admin token
    → Server creates product in MongoDB
    → Redirected back to products.html
16. New product appears in the table
```

---

### Flow 3: User Resets Their Password

```
1. User on login.html clicks "Forgot password?"
2. Redirected to forgot-password.html
3. Enters their email and clicks "Send Reset Link"
4. POST /api/auth/forgotpassword with { email, baseUrl }
5. Server:
   a. Finds the user by email
   b. Generates a random 20-byte token
   c. Hashes it with SHA-256, stores hash in DB with 10min expiry
   d. Builds reset URL: http://localhost:5500/reset-password.html?token=PLAIN_TOKEN
   e. Sends email with the reset link using Nodemailer
6. User checks email, clicks the link
7. reset-password.html opens, extracts token from URL
8. User enters new password and confirms it
9. Clicks "Update Password"
10. PUT /api/auth/resetpassword/PLAIN_TOKEN with { password: "newpassword" }
11. Server:
    a. Hashes the plain token
    b. Finds user where stored hash matches AND expiry is in the future
    c. Sets user.password = new password (pre-save hook hashes it)
    d. Clears resetPasswordToken and resetPasswordExpire fields
    e. Saves the user
12. Alert "Password updated successfully!"
13. Redirected to login.html
```

---

## 10. Data Storage: How localStorage Works in This Project

`localStorage` is the browser's built-in key-value storage. Data persists across page refreshes and browser sessions until explicitly cleared.

| Key                  | Stored By                    | Content                            | Used By                                         |
| -------------------- | ---------------------------- | ---------------------------------- | ----------------------------------------------- |
| `ff_token`           | login.html, signup.html      | JWT token string                   | utils.js (`getToken`, `apiRequest`)             |
| `ff_user`            | login.html, signup.html      | `{ id, name, email, role }` (JSON) | utils.js (`getUser`, `isAdmin`, `updateNavbar`) |
| `ff_cart`            | utils.js (`addToCart`, etc.) | Array of cart items (JSON)         | cart.html, checkout.html, navbar badge          |
| `ff_admin_token`     | admin/login.html             | JWT token string                   | admin/js/auth.js, getAuthHeaders()              |
| `ff_admin_user`      | admin/login.html             | `{ id, name, email, role }` (JSON) | admin/js/auth.js, dashboard.js                  |
| `redirectAfterLogin` | checkout.html                | URL string                         | login.html (redirect after login)               |

> **Why separate admin tokens?** The admin panel uses `ff_admin_token` while the storefront uses `ff_token`. This allows the same JWT (from the same API) to be used for both, but stored separately so they don't interfere.

---

## 11. How to Run the Project

### Prerequisites

- **Node.js** (version 14 or higher) – Download from nodejs.org
- **MongoDB** – Either install MongoDB locally or use MongoDB Atlas (cloud)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment

The `backend/.env` file is already set up for local development. If using a different MongoDB instance, update `MONGO_URI`.

### Step 3: Seed the Database (First Time Only)

```bash
npm run seed
```

This creates 16 sample products, an admin account, and a test user.

### Step 4: Start the Server

```bash
npm run dev       # Development mode (auto-restarts on file changes)
# OR
npm start         # Production mode
```

The server starts at `http://localhost:5000`

### Step 5: Open the Website

The server automatically serves the frontend files. Open your browser and go to:

- **Customer Website:** `http://localhost:5000`
- **Admin Panel:** `http://localhost:5000/admin/login.html`

### Default Login Credentials

| Account   | Email                 | Password |
| --------- | --------------------- | -------- |
| Admin     | admin@florafusion.com | admin123 |
| Test User | user@florafusion.com  | user123  |

---

## 12. Glossary for Beginners

| Term                      | Simple Explanation                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------- |
| **API**                   | A set of URL endpoints your frontend calls to get/send data to the backend                               |
| **REST API**              | A style of API where different HTTP methods (GET/POST/PUT/DELETE) mean different actions                 |
| **HTTP Methods**          | GET = read data, POST = create, PUT = update, DELETE = remove                                            |
| **JSON**                  | JavaScript Object Notation – the data format used to send/receive data (like `{"name": "Plant"}`)        |
| **Express.js**            | A Node.js framework that makes it easy to handle HTTP requests                                           |
| **MongoDB**               | A database that stores data as JSON-like documents instead of tables                                     |
| **Mongoose**              | A JavaScript library that makes it easy to define MongoDB data structures and run queries                |
| **Schema**                | A blueprint/template that defines what fields a database document must have                              |
| **Model**                 | A JavaScript class created from a schema that lets you query that collection                             |
| **JWT**                   | JSON Web Token – a signed string that proves a user is authenticated                                     |
| **Bearer Token**          | A JWT that is sent in the `Authorization` header as `Bearer <token>`                                     |
| **bcrypt**                | A hashing algorithm that scrambles passwords one-way (cannot be un-hashed)                               |
| **Salt**                  | Random data added to a password before hashing to prevent attacks                                        |
| **Middleware**            | Functions that run between receiving a request and executing the route handler                           |
| **CORS**                  | Cross-Origin Resource Sharing – allows the browser to make requests from one domain to another           |
| **localStorage**          | Browser storage that persists data as key-value strings even after closing the tab                       |
| **async/await**           | JavaScript syntax for handling asynchronous operations (like API calls) sequentially                     |
| **fetch()**               | Browser built-in function for making HTTP requests to APIs                                               |
| **Promise**               | A JavaScript object representing an operation that will complete in the future                           |
| **Callback**              | A function passed as an argument to be called later when an operation finishes                           |
| **`.populate()`**         | Mongoose method that replaces an ID reference with the actual document data                              |
| **ObjectId**              | MongoDB's unique identifier format for documents (looks like `6507a8b4c3d2e1f0a9b8c7d6`)                 |
| **IIFE**                  | Immediately Invoked Function Expression – a function that runs as soon as it's defined                   |
| **IntersectionObserver**  | Browser API that watches for elements entering/leaving the viewport                                      |
| **Multipart/form-data**   | A special encoding type for HTTP requests that include files                                             |
| **Nodemon**               | A development tool that auto-restarts Node.js server when files change                                   |
| **Environment Variables** | Configuration values stored outside the code (in `.env`) to keep secrets safe                            |
| **SHA-256**               | A cryptographic hash function used to hash reset tokens before storing them                              |
| **Static files**          | Files served directly to the browser without processing (HTML, CSS, images)                              |
| **Query Parameters**      | Values in a URL after `?` like `shop.html?category=plants&sort=price-asc`                                |
| **URL Parameters**        | Dynamic segments in a URL like `/api/products/:id` where `:id` is the parameter                          |
| **Bootstrap**             | A CSS framework that provides pre-built layout and component styles via class names                      |
| **CDN**                   | Content Delivery Network – servers that host common libraries (Bootstrap, Font Awesome) for fast loading |
| **Template Literal**      | JavaScript string using backticks that supports multi-line text and `${expressions}`                     |
| **Regex**                 | Regular Expression – a pattern for matching text (e.g., validate an email format)                        |
| **`.reduce()`**           | Array method that accumulates values (e.g., sum up all prices)                                           |
| **`.filter()`**           | Array method that returns a new array with only elements passing a test                                  |
| **`.map()`**              | Array method that transforms each element and returns a new array                                        |
| **`.find()`**             | Array method that returns the first element matching a condition                                         |
| **`.findIndex()`**        | Array method that returns the index of the first matching element                                        |
| **Glassmorphism**         | CSS design style with semi-transparent, blurred backgrounds                                              |
| **Seeder**                | A script that populates a database with initial/sample data                                              |
| **Hash**                  | A one-way transformation of data into a fixed-length string                                              |
| **SMTP**                  | Simple Mail Transfer Protocol – the standard for sending emails                                          |
| **Nodemailer**            | Node.js library for sending emails via SMTP                                                              |
| **Multer**                | Node.js middleware for handling file uploads                                                             |
| **Disk Storage**          | File storage on the server's hard drive (as opposed to memory or cloud storage)                          |
