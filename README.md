# The Gadgeto Backend

E-commerce backend API built with NestJS, TypeScript, and PostgreSQL.

## Quick Start

### Prerequisites
- Node.js (v14+)
- PostgreSQL

### Setup & Run

1. **Install dependencies**
```bash
npm install
```

2. **Environment Setup**
Create `.env` file:
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=ecommerce

JWT_SECRET=your_jwt_secret
```

3. **Database Setup**
```sql
CREATE DATABASE ecommerce;
```

4. **Start Development Server**
```bash
npm run start:dev
```

Server runs on `http://localhost:4000`

## Available Scripts

```bash
# Development
npm run start:dev

# Production
npm run build && npm run start:prod

# Testing
npm run test

# Linting
npm run lint
```

## File Upload

The application supports file uploads for product images. Uploaded files are stored in the `/upload` directory and served at `/api/uploads/`.

## Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run test coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── admin/          # Admin management
├── auth/           # Authentication & authorization
├── category/       # Product categories
├── customer/       # Customer management
├── discount/       # Discount & coupon system
├── mail/          # Email service
├── order/         # Order management
├── product/       # Product catalog
├── review/        # Review & rating system
├── seller/        # Seller management
├── app.module.ts  # Root module
└── main.ts        # Application entry point
```

## Database Schema

The application uses TypeORM with the following main entities:
- **Admin**: Administrator accounts
- **Customer**: Customer accounts with addresses
- **Seller**: Seller accounts
- **Product**: Product catalog
- **Category**: Product categories
- **Order**: Customer orders with order items
- **Review**: Product reviews and ratings
- **Discount**: Discount codes and coupons

## CORS Configuration

The API is configured to accept requests from `http://localhost:4001` with credentials support.

## License

This project is licensed under UNLICENSED.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For support, please contact the development team or create an issue in the repository.
