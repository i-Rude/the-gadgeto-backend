# The Gadgeto Backend

A robust e-commerce backend API built with NestJS, TypeScript, and PostgreSQL.

## Features

- 🛍️ **E-commerce Core**: Complete product catalog, order management, and customer accounts
- 👥 **Multi-role Support**: Admin, Customer, and Seller roles with role-based access control
- 🔐 **Authentication**: JWT-based authentication with cookie support
- 📧 **Email Service**: Integrated mailing system using Nodemailer
- 📸 **File Upload**: Image upload and static file serving
- ⭐ **Reviews & Ratings**: Customer review and rating system
- 💰 **Discount System**: Flexible discount and coupon management
- 🏷️ **Categories**: Product categorization system
- 📄 **PDF Generation**: Built-in PDF generation capabilities

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Passport JWT
- **Email**: Nodemailer with Handlebars templates
- **File Upload**: Multer
- **Validation**: Class Validator & Class Transformer
- **PDF Generation**: PDFKit

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd the-gadgeto-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following variables:
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=ecommerce

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1h

MAIL_HOST=smtp.your-provider.com
MAIL_PORT=587
MAIL_USER=your-email@example.com
MAIL_PASSWORD=your-email-password
MAIL_FROM=noreply@yourdomain.com
```

4. Start the PostgreSQL database and create the database:
```sql
CREATE DATABASE ecommerce;
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Debug Mode
```bash
npm run start:debug
```

The API will be available at `http://localhost:4000`

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh JWT token

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create new product (Seller/Admin)
- `PUT /products/:id` - Update product (Seller/Admin)
- `DELETE /products/:id` - Delete product (Admin)

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category (Admin)
- `PUT /categories/:id` - Update category (Admin)
- `DELETE /categories/:id` - Delete category (Admin)

### Orders
- `GET /orders` - Get user orders
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/status` - Update order status (Admin)

### Reviews
- `GET /products/:id/reviews` - Get product reviews
- `POST /products/:id/reviews` - Create product review
- `PUT /reviews/:id` - Update review
- `DELETE /reviews/:id` - Delete review

### Customers
- `POST /customers/register` - Customer registration
- `GET /customers/profile` - Get customer profile
- `PUT /customers/profile` - Update customer profile

### Admin
- `GET /admin/dashboard` - Admin dashboard data
- `GET /admin/users` - Get all users (Admin)
- `PUT /admin/users/:id/status` - Update user status (Admin)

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
