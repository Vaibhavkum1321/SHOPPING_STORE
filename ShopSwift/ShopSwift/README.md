# ShopCart - Fullstack Shopping Cart Application

A modern e-commerce shopping cart application built with React and Express.js, featuring JWT authentication, cart management, and order processing.

## Features

- **User Authentication**: JWT-based login and registration system
- **Product Catalog**: Browse products with images, descriptions, and ratings
- **Shopping Cart**: Add items to cart with quantity management
- **Order Processing**: Complete checkout and order history tracking
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Type Safety**: Full TypeScript implementation across frontend and backend

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** components for consistent UI
- **TanStack Query** for server state management
- **Wouter** for lightweight routing
- **React Hook Form** with Zod validation

### Backend
- **Express.js** with TypeScript
- **JWT** authentication with bcrypt password hashing
- **PostgreSQL** database with Drizzle ORM
- **Neon** serverless PostgreSQL hosting
- **Zod** schema validation

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database (or use the provided Neon database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopcart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   The following environment variables are automatically configured:
   - `DATABASE_URL` - PostgreSQL connection string
   - `JWT_SECRET` - JWT token signing secret (auto-generated in development)

4. **Database Setup**
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/user` - Get current user (protected)

### Products
- `GET /api/items` - Get all products
- `POST /api/items/seed` - Add sample products

### Shopping Cart
- `GET /api/cart` - Get user's cart items (protected)
- `POST /api/cart` - Add item to cart (protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (protected)

### Orders
- `POST /api/orders` - Create order from cart (protected)
- `GET /api/orders` - Get user's order history (protected)

## Usage

1. **Register/Login**: Create an account or sign in
2. **Browse Products**: View the product catalog
3. **Add to Cart**: Click on any product to add it to your cart
4. **View Cart**: Click the "Cart" button to see cart items
5. **Checkout**: Click "Checkout" to place your order
6. **Order History**: View past orders with the "Orders" button

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions
│   │   ├── pages/          # Application pages
│   │   └── App.tsx         # Main application component
├── server/                 # Express.js backend
│   ├── auth.ts            # JWT authentication utilities
│   ├── db.ts              # Database connection
│   ├── routes.ts          # API route handlers
│   ├── storage.ts         # Database operations
│   └── index.ts           # Server entry point
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schema and validation
└── README.md
```

## Development

### Database Migration
```bash
npm run db:push
```

### Type Checking
```bash
npm run type-check
```

### Adding Sample Data
The application includes a seed endpoint to add sample products. Use the "Add Sample Products" button in the UI or make a POST request to `/api/items/seed`.

## Production Deployment

The application is designed to work seamlessly with Replit's deployment system:

1. Ensure all environment variables are configured
2. Run `npm run build` to build the frontend
3. Deploy using Replit's deployment feature

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with configurable salt rounds
- **Input Validation**: Zod schema validation on all inputs
- **SQL Injection Protection**: Parameterized queries with Drizzle ORM
- **CORS Protection**: Configured for secure cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.