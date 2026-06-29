# 🛍️ ShopReact — Production-Ready React E-Commerce Store

A complete, production-quality React e-commerce application built with **React 19**, **Vite**, and the **Fake Store API**. This project is ideal for beginners learning React as every file is thoroughly commented.

---

## 🚀 Quick Start

```bash
cd ecommerce-store
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📸 Screenshots

> _Add screenshots of your running app here._

| Home Page | Products | Product Detail |
|-----------|----------|----------------|
| ![Home]() | ![Products]() | ![Detail]() |

| Cart | Checkout | Admin |
|------|----------|-------|
| ![Cart]() | ![Checkout]() | ![Admin]() |

---

## 🏗️ Project Structure

```
src/
├── assets/           # Static assets (logo, etc.)
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Footer.jsx
│   ├── Loading.jsx
│   ├── ErrorMessage.jsx
│   ├── ProductCard.jsx
│   ├── ProductModal.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   ├── Checkout.jsx
│   ├── CompareProducts.jsx
│   ├── OrderHistory.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── CategoryMenu.jsx
│   ├── SearchBar.jsx
│   ├── SortProducts.jsx
│   └── Pagination.jsx
├── pages/            # Route-level page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── FeaturedProducts.jsx
│   ├── ProductDetails.jsx
│   ├── CartPage.jsx
│   ├── WishlistPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrdersPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── Admin.jsx
│   └── NotFound.jsx
├── hooks/            # Custom React hooks
│   ├── useProducts.js
│   ├── useLocalStorage.js
│   └── useTheme.js
├── services/         # API and auth service layer
│   ├── api.js
│   ├── productService.js
│   └── authService.js
├── context/          # React Context providers
│   ├── CartContext.jsx
│   ├── WishlistContext.jsx
│   ├── ThemeContext.jsx
│   ├── AuthContext.jsx
│   └── StoreContext.jsx
├── utils/            # Pure utility functions
│   ├── formatPrice.js
│   ├── calculateTotal.js
│   ├── filterProducts.js
│   ├── sortProducts.js
│   └── validation.js
├── styles/           # CSS files (split by feature)
│   ├── global.css
│   ├── navbar.css
│   ├── hero.css
│   ├── product.css
│   ├── cart.css
│   ├── checkout.css
│   ├── auth.css
│   ├── admin.css
│   └── responsive.css
├── App.jsx           # Root component with routes
└── main.jsx          # Entry point with all providers
```

---

## ✨ Features

### 🏠 Home Page
- Beautiful gradient hero section with call-to-action
- Shop by category grid (4 categories)
- Featured products section (top 8 products)
- "Why ShopReact?" features section

### 🛒 Products
- Fetches from [Fake Store API](https://fakestoreapi.com/products)
- Live search by product title
- Category filter (Electronics, Jewelery, Men's, Women's)
- Sort by: Price (low/high), Name (A-Z/Z-A), Rating
- Pagination: 6 products per page
- URL-based category filtering (`/products/electronics`)

### 📦 Product Details
- Dynamic route `/products/details/:id`
- Large image, full description, rating, category
- Quantity selector
- Add to Cart & Wishlist
- Add to Compare
- Reviews: write, display, delete (persistent in localStorage)

### 🛍️ Shopping Cart
- Slide-in cart sidebar (accessible from any page)
- Full cart page with editable quantities
- Real-time totals (subtotal, tax, shipping)
- Free shipping threshold indicator ($50+)
- Persistent via localStorage

### 💝 Wishlist
- Toggle products in/out of wishlist
- Persistent via localStorage
- Add to cart from wishlist

### ⚖️ Compare Products
- Select up to 4 products to compare
- Side-by-side attribute table
- Persistent via localStorage

### 💳 Checkout
- Customer information form with validation
- Shipping address collection
- Live order summary
- On success: saves to order history, clears cart

### 📋 Order History
- Lists all past orders
- Expandable order details (items, shipping, totals)
- Persistent via localStorage

### 🔐 Authentication (Frontend-Only)
- Register with name, email, password
- Login / logout
- Navbar shows logged-in user
- Users stored in localStorage

### ⚙️ Admin Panel
- Create, edit, delete products (stored in localStorage)
- Image URL preview
- Search within admin products

### 🌙 Dark Mode
- Toggle between light and dark themes
- Persisted in localStorage

### 📱 Responsive Design
- Desktop, tablet, and mobile layouts
- Hamburger menu on mobile

---

## 🧰 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| React Router DOM v6 | Client-side routing |
| Context API | Global state management |
| Plain CSS | Styling (no Tailwind) |
| Fake Store API | Product data |
| localStorage | Data persistence |

---

## 🛣️ Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/products` | All Products |
| `/products/:category` | Filtered by Category |
| `/products/details/:id` | Product Detail |
| `/featured` | Featured Products |
| `/cart` | Shopping Cart |
| `/wishlist` | Wishlist |
| `/checkout` | Checkout |
| `/orders` | Order History |
| `/login` | Sign In |
| `/register` | Register |
| `/admin` | Admin Panel |
| `*` | 404 Not Found |

---

## 🔮 Future Improvements

- [ ] Real backend / database integration
- [ ] Payment processing (Stripe)
- [ ] Product image zoom
- [ ] Advanced filtering (price range slider, multi-category)
- [ ] User profile page
- [ ] Order tracking
- [ ] Email notifications
- [ ] Unit and integration tests
- [ ] PWA support (offline mode)
- [ ] Internationalization (i18n)
- [ ] Product recommendations

---

## 📄 License

MIT — free to use for learning and personal projects.
"#ecommerce-app" 
