# Myntra Frontend - E-Commerce React Application

A modern, responsive e-commerce frontend built with React, TypeScript, and Vite. This application provides a complete shopping experience with user authentication, product browsing, cart management, and order tracking.

## 🚀 Features

- **Modern Tech Stack**: React 19, TypeScript, Vite
- **Routing**: React Router v7 for navigation
- **State Management**: React Context API for auth and cart
- **API Integration**: Axios with interceptors
- **Data Fetching**: TanStack Query (React Query)
- **Icons**: Lucide React
- **Responsive Design**: Mobile-first approach
- **Authentication**: JWT-based auth with protected routes
- **Shopping Cart**: Persistent cart with localStorage
- **Product Filtering**: Search, category, and brand filters
- **Order Management**: View and track orders

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Backend API running on `http://localhost:3000`

## 🛠️ Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
myntra-fe/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── ProductCard.tsx  # Product card component
│   │   ├── LoadingSpinner.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Landing page
│   │   ├── Login.tsx        # Login page
│   │   ├── Register.tsx     # Registration page
│   │   ├── ProductList.tsx  # Products listing
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx         # Shopping cart
│   │   ├── Checkout.tsx     # Checkout page
│   │   ├── Orders.tsx       # Orders list
│   │   ├── OrderDetail.tsx  # Order details
│   │   └── Profile.tsx      # User profile
│   ├── contexts/            # React contexts
│   │   ├── AuthContext.tsx  # Authentication state
│   │   └── CartContext.tsx  # Shopping cart state
│   ├── services/            # API services
│   │   ├── auth.service.ts
│   │   ├── product.service.ts
│   │   └── order.service.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   ├── config/              # Configuration
│   │   └── api.ts           # Axios configuration
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .env                     # Environment variables
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🌐 Pages & Routes

### Public Routes
- `/` - Home page with featured products
- `/login` - User login
- `/register` - User registration
- `/products` - Product listing with filters
- `/products/:id` - Product detail page

### Protected Routes (Authentication Required)
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/orders` - User's orders list
- `/orders/:id` - Order details
- `/profile` - User profile

## 🔑 Features Overview

### Authentication
- User registration with validation
- Login with JWT tokens
- Persistent authentication (localStorage)
- Protected routes
- Auto-redirect on token expiry

### Product Browsing
- Grid view with pagination
- Search functionality
- Filter by category and brand
- Product detail view
- Stock availability indicator

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart (localStorage)
- Real-time total calculation
- Stock validation

### Checkout
- Shipping address form
- Multiple payment methods
- Order summary
- Order creation

### Order Management
- View order history
- Track order status
- View order details
- Cancel orders (if allowed)

## 🎨 Design Features

- **Modern UI**: Clean and intuitive interface
- **Responsive**: Works seamlessly on all devices
- **Color Scheme**: Myntra-inspired pink/purple theme
- **Icons**: Lucide React icon set
- **Animations**: Smooth transitions and hover effects
- **Loading States**: Spinners for async operations
- **Error Handling**: User-friendly error messages

## 🔧 Configuration

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### API Integration

The app connects to the backend API at `http://localhost:3000/api/v1` with the following endpoints:

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile
- `GET /products` - List products (with filters)
- `GET /products/:id` - Get product details
- `GET /products/meta/categories` - Get categories
- `GET /products/meta/brands` - Get brands
- `POST /orders` - Create order
- `GET /orders` - List user orders
- `GET /orders/:id` - Get order details
- `DELETE /orders/:id` - Cancel order

## 🧪 Test Credentials

**Customer Account:**
- Email: `customer@example.com`
- Password: `customer123`

**Admin Account:**
- Email: `admin@myntra.com`
- Password: `admin123`

## 🚀 Development

### Running the app

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📦 Key Dependencies

- **react**: ^19.2.0 - UI library
- **react-router-dom**: ^7.13.0 - Routing
- **axios**: ^1.13.5 - HTTP client
- **@tanstack/react-query**: ^5.90.21 - Data fetching
- **lucide-react**: ^0.575.0 - Icon library
- **typescript**: ~5.9.3 - Type safety

## 🔒 Security

- JWT token stored in localStorage
- Axios interceptors for automatic token injection
- Auto-logout on 401 responses
- Protected routes with authentication guards
- Input validation on all forms

## 🎯 Features Breakdown

### State Management
- **AuthContext**: User authentication state, login/logout/register
- **CartContext**: Shopping cart state, add/remove/update items

### API Services
- **authService**: Authentication operations
- **productService**: Product CRUD and filtering
- **orderService**: Order creation and management

### Components
- **Header**: Navigation with cart badge
- **ProductCard**: Reusable product display
- **LoadingSpinner**: Loading indicator
- **ProtectedRoute**: Route guard for authenticated pages

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: below 768px

## 🐛 Troubleshooting

### API Connection Issues
- Ensure backend is running on port 3000
- Check CORS configuration in backend
- Verify API_BASE_URL in `.env`

### Authentication Issues
- Clear localStorage if token is invalid
- Check JWT_SECRET matches in backend

## 📚 Next Steps

Potential enhancements:
- Wishlist functionality
- Product reviews and ratings
- Advanced filters (price range slider)
- Product image gallery
- Order status tracking timeline
- Admin dashboard
- Payment gateway integration
- Email notifications

## 👥 Contributing

Follow these guidelines:
1. Use TypeScript for type safety
2. Follow existing code style
3. Create reusable components
4. Add proper error handling
5. Test on multiple devices

## 📄 License

ISC

---

**Built with ❤️ using React, TypeScript, and Vite**
