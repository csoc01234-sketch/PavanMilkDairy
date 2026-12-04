# Pavan Milk Dairy Products - E-commerce Website

A complete, production-ready dairy products e-commerce website built with Next.js 15, TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM.

## Features

### Customer Website
- **Home Page**: Hero banner, featured products, categories, testimonials, WhatsApp CTA
- **Products Listing**: Search, filter by category/brand, sort options
- **Product Details**: Image gallery, variant selection, quantity, add to cart, WhatsApp order
- **Shopping Cart**: Persistent cart, quantity management, delivery charge calculation
- **Checkout**: Guest checkout, delivery area selection, multiple payment methods
- **Order Success**: Order confirmation, tracking, WhatsApp integration
- **Static Pages**: About Us, Contact Us, Privacy Policy, Terms & Conditions

### Admin Dashboard
- **Dashboard**: Statistics, recent orders, quick actions
- **Products Management**: CRUD, variants, images, stock, availability
- **Orders Management**: View, filter, update status, payment status
- **Delivery Areas**: CRUD, charges, minimum orders, availability toggle
- **Categories & Brands**: Full management
- **Customers**: View customer list with order history
- **Settings**: Store config, payment gateways, notifications, appearance

### Integrations
- **WhatsApp**: Click-to-chat on all pages, order notifications, pre-filled messages
- **Payments**: Razorpay integration structure (COD, UPI, Card), server-side verification
- **Database**: PostgreSQL with Prisma ORM, proper relationships and constraints

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT-based admin auth
- **Forms**: React Hook Form + Zod
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## Project Structure

```
pavan-milk-dairy-products/
├── app/
│   ├── (customer)/          # Customer-facing pages
│   │   ├── page.tsx         # Home
│   │   ├── products/        # Products listing
│   │   ├── product/[slug]/  # Product details
│   │   ├── cart/            # Shopping cart
│   │   ├── checkout/        # Checkout
│   │   ├── order/success/   # Order confirmation
│   │   ├── about/           # About Us
│   │   ├── contact/         # Contact Us
│   │   ├── privacy/         # Privacy Policy
│   │   └── terms/           # Terms & Conditions
│   ├── (admin)/             # Admin dashboard
│   │   ├── dashboard/       # Admin dashboard
│   │   ├── products/        # Product management
│   │   ├── orders/          # Order management
│   │   ├── delivery/        # Delivery areas
│   │   ├── categories/      # Categories
│   │   ├── brands/          # Brands
│   │   ├── customers/       # Customers
│   │   └── settings/        # Settings
│   └── api/                 # API routes
│       ├── products/        # Product APIs
│       ├── orders/          # Order APIs
│       ├── admin/           # Admin APIs
│       ├── whatsapp/        # WhatsApp integration
│       └── payment/         # Payment integration
├── components/              # Reusable components
├── lib/                     # Utilities
│   ├── auth.ts              # Auth utilities
│   ├── cart-context.tsx     # Cart state management
│   ├── db.ts                # Prisma client
│   └── utils.ts             # Helper functions
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── public/                  # Static assets
├── .env.example             # Environment template
├── tailwind.config.js       # Tailwind configuration
├── next.config.js           # Next.js configuration
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone and install dependencies**
   ```bash
   cd pavan-milk-dairy-products
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and other settings
   ```

3. **Setup database**
   ```bash
   # Generate Prisma client
   npm run prisma:generate

   # Run migrations
   npm run prisma:migrate

   # Seed initial data
   npm run prisma:seed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Customer site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin
   - Admin login: admin@pavanmilk.com / admin123

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_SECRET` | Secret for admin JWT tokens | Yes |
| `NEXT_PUBLIC_APP_URL` | Application URL | Yes |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number | Yes |
| `RAZORPAY_KEY_ID` | Razorpay key ID | No (for payments) |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret | No (for payments) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Razorpay key | No (for payments) |

## Database Schema

The application uses the following main models:

- **Admin**: Admin users with roles
- **Category**: Product categories
- **Brand**: Milk/dairy brands
- **Product**: Products with variants
- **ProductVariant**: Product variants (size, price)
- **Customer**: Customer information
- **DeliveryArea**: Delivery zones with charges
- **Order**: Orders with status tracking
- **OrderItem**: Order line items
- **Payment**: Payment records
- **Offer**: Discounts and promotions
- **WebsiteSetting**: Configurable settings
- **ContactMessage**: Contact form submissions

## Payment Integration

### Razorpay Setup
1. Create account at [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Get Key ID and Key Secret from Settings > API Keys
3. Add to `.env`:
   ```
   RAZORPAY_KEY_ID=rzp_test_xxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxx
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
   ```
4. Replace mock order creation in `/app/api/payment/razorpay/create-order/route.ts` with actual Razorpay SDK call

### Payment Flow
1. Customer selects online payment at checkout
2. Frontend calls `/api/payment/razorpay/create-order` to create Razorpay order
3. Razorpay checkout opens with the order
4. On payment completion, Razorpay redirects to callback URL
5. Frontend calls `/api/payment/razorpay/verify` with payment details
6. Server verifies signature and updates order status

## WhatsApp Integration

### Click-to-Chat (Current)
- Uses `wa.me` links with pre-filled messages
- Works on all pages: Home, Products, Cart, Checkout, Order Success, Contact
- No API credentials required

### WhatsApp Business API (Future)
1. Apply for WhatsApp Business API access
2. Get Phone Number ID and Access Token from Meta Developer Console
3. Add to environment variables:
   ```
   WHATSAPP_PHONE_NUMBER_ID=xxxxxx
   WHATSAPP_ACCESS_TOKEN=xxxxxx
   ```
4. Update `/app/api/whatsapp/send/route.ts` to make actual API calls

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables for Production
- Use strong `JWT_SECRET`
- Use production database URL
- Configure Razorpay live keys
- Set `NODE_ENV=production`

## Admin Features

### Default Admin
- Email: `admin@pavanmilk.com`
- Password: `admin123`
- **Change immediately after first login!**

### Creating New Admin
```bash
# Via Prisma studio or script
npx prisma studio
# Or create programmatically
```

## Development

### Useful Commands
```bash
# Development
npm run dev

# Build
npm run build

# Production start
npm start

# Lint
npm run lint

# Database
npm run prisma:generate    # Generate Prisma client
npm run prisma:migrate     # Run migrations
npm run prisma:seed        # Seed database
npm run prisma:studio      # Open Prisma Studio
```

### Adding New Features
1. Create API routes in `app/api/`
2. Create pages in `app/(customer)/` or `app/(admin)/`
3. Add components in `components/`
4. Update Prisma schema if needed
5. Run migration: `npm run prisma:migrate`

## Business Configuration

### Delivery Areas
Manage from Admin > Delivery Areas:
- Add/edit/delete areas
- Set delivery charge per area
- Set minimum order amount
- Toggle availability

### Products
Admin > Products:
- Add products with variants
- Set stock quantities
- Upload images
- Mark as featured
- Enable/disable availability

### Categories & Brands
Admin > Categories / Brands:
- Organize products
- Set images for homepage cards

## Support

For issues or questions:
- Email: support@pavanmilk.com
- WhatsApp: +91 8522802935

## License

MIT License - feel free to use for your dairy business!

---

**Built with ❤️ for Pavan Milk Dairy Products**