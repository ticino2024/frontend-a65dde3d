# E-Commerce Platform Frontend

A modern, production-ready e-commerce platform built with React, TypeScript, and Tailwind CSS. This application provides a complete shopping experience with inventory management, payment processing, and order tracking capabilities.

## 🚀 Features

### Customer Features
- **Product Catalog**: Browse products with advanced filtering and search
- **Product Details**: Detailed product information with image gallery
- **Shopping Cart**: Add, remove, and update items with real-time totals
- **Secure Checkout**: Multi-step checkout with payment processing
- **Order Tracking**: Track order status with real-time updates
- **User Authentication**: Secure login and registration
- **User Profile**: Manage account information

### Admin Features
- **Dashboard**: Overview with key metrics and analytics
- **Inventory Management**: Full CRUD operations for products
- **Order Management**: View and update order statuses
- **Stock Tracking**: Monitor inventory levels with low-stock alerts

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios with interceptors
- **Testing**: Jest + React Testing Library
- **Build Tool**: Vite
- **Containerization**: Docker + Docker Compose

## 📋 Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized deployment)
- A running backend API (see API Configuration section)

## 🔧 Installation

### Local Development

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_API_TIMEOUT=30000
VITE_APP_ENV=development
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG=true
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key_here
```

4. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Docker Deployment

1. **Build and run with Docker Compose**
```bash
docker-compose up -d
```

2. **Access the application**
```
http://localhost:3000
```

3. **Stop the containers**
```bash
docker-compose down
```

## 📁 Project Structure

```
ecommerce-frontend/
├── src/
│   ├── api/                    # API integration layer
│   │   ├── auth.ts
│   │   ├── products.ts
│   │   ├── orders.ts
│   │   └── dashboard.ts
│   ├── components/             # Reusable components
│   │   ├── ui/                 # UI components (Button, Input, etc.)
│   │   ├── admin/              # Admin-specific components
│   │   ├── ErrorBoundary.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── Layout.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/                  # Page components
│   │   ├── auth/               # Authentication pages
│   │   ├── products/           # Product pages
│   │   ├── cart/               # Shopping cart
│   │   ├── checkout/           # Checkout process
│   │   ├── orders/             # Order tracking
│   │   ├── profile/            # User profile
│   │   └── admin/              # Admin panel
│   ├── store/                  # State management (Zustand)
│   │   ├── authStore.ts
│   │   └── cartStore.ts
│   ├── lib/                    # Utilities and helpers
│   │   ├── axios.ts
│   │   └── utils.ts
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts
│   ├── config/                 # Configuration
│   │   └── constants.ts
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── tests/                      # Test files
├── Dockerfile                  # Docker configuration
├── docker-compose.yml          # Docker Compose setup
├── nginx.conf                  # Nginx configuration
├── vite.config.ts             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🧪 Testing

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Generate coverage report
```bash
npm run test:coverage
```

## 🏗️ Building for Production

### Build the application
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Build Docker image
```bash
docker build -t ecommerce-frontend .
```

## 🔑 API Configuration

The application expects a backend API with the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh access token

### Products
- `GET /products` - List products (with pagination and filters)
- `GET /products/:id` - Get product details
- `POST /products` - Create product (admin)
- `PUT /products/:id` - Update product (admin)
- `DELETE /products/:id` - Delete product (admin)

### Orders
- `GET /orders` - List user orders
- `GET /orders/:id` - Get order details
- `POST /orders` - Create new order
- `GET /admin/orders` - List all orders (admin)
- `PATCH /admin/orders/:id/status` - Update order status (admin)

### Dashboard
- `GET /admin/dashboard/stats` - Get dashboard statistics (admin)
- `GET /admin/dashboard/revenue` - Get revenue data (admin)

## 🎨 Styling and Theming

The application uses Tailwind CSS with a custom theme:

- **Primary Color**: Blue (`#0ea5e9`)
- **Font**: Inter
- **Design System**: Atomic design principles
- **Responsive**: Mobile-first approach

To customize the theme, edit `tailwind.config.js`.

## 🔒 Security Features

- **Authentication**: JWT-based with automatic token refresh
- **Protected Routes**: Role-based access control
- **Error Boundaries**: Graceful error handling
- **Input Validation**: Comprehensive form validation with Zod
- **Secure Headers**: Configured in nginx for production
- **HTTPS Ready**: Production-ready security configuration

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Vercel/Netlify
1. Connect your repository
2. Set environment variables
3. Deploy!

### Docker
```bash
docker build -t ecommerce-frontend .
docker run -p 3000:80 ecommerce-frontend
```

### Kubernetes
Example deployment configuration provided in `k8s/` directory (create if needed).

## 🐛 Troubleshooting

### Common Issues

**Issue**: Application won't start
- **Solution**: Make sure all dependencies are installed (`npm install`)
- Check Node.js version (18+)

**Issue**: API requests failing
- **Solution**: Verify `VITE_API_BASE_URL` in `.env`
- Ensure backend API is running

**Issue**: Build errors
- **Solution**: Clear cache and rebuild
```bash
rm -rf node_modules dist
npm install
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Quality

### Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run type-check
```

## 🔄 State Management

### Zustand Stores

**Auth Store** (`authStore.ts`):
- User authentication state
- Login/logout actions
- Persisted to localStorage

**Cart Store** (`cartStore.ts`):
- Shopping cart items
- Add/remove/update items
- Calculate totals
- Persisted to localStorage

## 📊 Performance Optimization

- **Code Splitting**: Lazy loading for routes
- **Image Optimization**: Proper image sizing and formats
- **Caching**: React Query caching strategy
- **Bundle Size**: Optimized with Vite
- **CDN**: Static assets served via CDN in production

## 🌍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email support@example.com or open an issue in the repository.

## 🎯 Roadmap

- [ ] Add wishlist functionality
- [ ] Implement product reviews and ratings
- [ ] Add social login (Google, Facebook)
- [ ] Multi-language support (i18n)
- [ ] Dark mode
- [ ] PWA support with offline mode
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] Chat support integration

## 📸 Screenshots

### Homepage
Modern landing page with hero section and feature highlights.

### Product Catalog
Grid view with filtering, search, and pagination.

### Shopping Cart
Real-time cart updates with quantity controls.

### Admin Dashboard
Comprehensive analytics and management tools.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
