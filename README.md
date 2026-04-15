# Organic Harvest - Organic Food E-commerce Website

A modern, high-performance e-commerce website for an organic food brand, built with React, TypeScript, Tailwind CSS, and Supabase.

![Organic Harvest](https://e6hows37lztmc.ok.kimi.link)

## Live Demo

**Website URL:** https://e6hows37lztmc.ok.kimi.link

## Features

### Customer Features
- **Home Page**: Hero section, featured categories, bestsellers, testimonials, and CTAs
- **Shop Page**: Product listing with filters (category, price, search), sorting options
- **Product Detail Page**: Image gallery, quantity selector, reviews, related products
- **Cart Page**: Add/remove items, update quantities, coupon codes
- **Checkout Page**: Shipping information, order summary, cash on delivery
- **Authentication**: Login, register, password reset
- **About Us**: Brand story, mission, vision, milestones
- **Contact Page**: Contact form with Google Maps integration

### Admin Features
- **Dashboard**: Overview with stats and recent orders
- **Product Management**: Add, edit, delete products
- **Order Management**: View orders, update order status

### Technical Features
- Responsive design (mobile-first)
- Smooth animations with Framer Motion
- Persistent cart (localStorage)
- WhatsApp chat integration
- Newsletter subscription
- Social media links
- SEO-friendly structure

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite 7
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Backend**: Supabase (Auth, Database, Storage)
- **Icons**: Lucide React
- **Notifications**: Sonner

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Navbar, Footer, AdminLayout)
│   │   ├── product/         # Product-related components (ProductCard)
│   │   └── ui/              # shadcn/ui components
│   ├── contexts/            # React contexts (Auth, Cart)
│   ├── data/                # Mock data (products, categories)
│   ├── lib/                 # Utility functions and Supabase config
│   ├── pages/               # Page components
│   │   ├── admin/           # Admin pages (Dashboard, Products, Orders)
│   │   └── ...              # Public pages
│   ├── sections/            # Homepage sections (from template)
│   ├── types/               # TypeScript type definitions
│   └── App.tsx              # Main app component with routing
├── public/                  # Static assets
├── dist/                    # Build output
└── package.json
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with all sections |
| Shop | `/shop` | Product listing with filters |
| Category | `/shop/:category` | Filtered by category |
| Product Detail | `/product/:slug` | Individual product page |
| About | `/about` | Brand story and values |
| Contact | `/contact` | Contact form and map |
| Cart | `/cart` | Shopping cart |
| Checkout | `/checkout` | Order checkout (protected) |
| Login | `/login` | User login |
| Register | `/register` | User registration |
| Order Success | `/order-success` | Order confirmation (protected) |
| Admin Dashboard | `/admin` | Admin overview (admin only) |
| Admin Products | `/admin/products` | Product management (admin only) |
| Admin Orders | `/admin/orders` | Order management (admin only) |

## Database Schema (Supabase)

### Tables

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  image TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  category_id UUID REFERENCES categories(id),
  images TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  benefits TEXT[],
  ingredients TEXT[],
  weight VARCHAR(50),
  is_bestseller BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  total_price DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Order Items
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  rating INTEGER NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  avatar TEXT,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT NOW()
);

-- Contact Messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Setup Instructions

## Demo Mode (No Supabase Yet)

If Supabase is not configured, the app runs in demo auth mode automatically.

- Customer login: `demo@organicharvest.com` / `demo123`
- Admin login: `admin@organicharvest.com` / `admin123`
- Registration is disabled in demo mode

Once you add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, real Supabase auth is used automatically.

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone the Repository

```bash
git clone <repository-url>
cd organic-harvest
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set Up Supabase

1. Create a new project on [Supabase](https://supabase.com)
2. Run the SQL schema above in the SQL Editor
3. Enable Email authentication in Authentication settings
4. Create a storage bucket for product images

### 5. Seed Initial Data

Insert initial categories and products into your Supabase database, or use the mock data provided in `src/data/products.ts`.

### 6. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Connect your repository to [Netlify](https://netlify.com)
3. Add environment variables in Netlify dashboard
4. Deploy!

## Product Categories

- **Honey**: Wild Forest Honey, Tulsi Honey, Kashmir Saffron Honey
- **Ghee**: A2 Desi Cow Ghee, Buffalo Ghee
- **Pickles**: Mango Pickle (Avakaya), Lemon Pickle, Gongura Pickle
- **Millets**: Foxtail Millet, Pearl Millet, Little Millet, Multi-Millet Flour
- **Spices**: Lakadong Turmeric, Byadgi Chili Powder, Garam Masala, Whole Spice Box

## Key Features Explained

### Cart System
- Uses React Context for state management
- Persists to localStorage for session continuity
- Supports add, remove, update quantity operations

### Authentication
- Supabase Auth for secure user management
- JWT tokens for session handling
- Protected routes for checkout and admin pages

### Admin Panel
- Role-based access control
- Product CRUD operations
- Order status management

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface

## Customization

### Colors
Edit `src/index.css` to customize the color scheme:

```css
--jungle-deep: #05140A;
--jungle-primary: #0D2818;
--jungle-secondary: #1a3a25;
--gold-primary: #C9A227;
--text-ivory: #F5F5DC;
```

### Products
Edit `src/data/products.ts` to add/modify products.

### Content
Edit page components in `src/pages/` to customize content.

## Performance Optimizations

- Lazy loading for images
- Code splitting with React Router
- Optimized bundle size with Vite
- CSS purging with Tailwind

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use this project for your own e-commerce store!

## Support

For questions or support, contact:
- Email: hello@organicharvest.com
- WhatsApp: +91 98765 43210

---

Built with love for a healthier India! 🌱
