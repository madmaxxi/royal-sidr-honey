# Royal Sidr Honey - Complete E-commerce Solution

A modern, responsive, SEO-friendly e-commerce website with an advanced Admin Panel featuring drag & drop CMS capabilities. Built for Royal Sidr Honey - 100% Pure Beri (Sidr) Honey business.

## 🌟 Project Overview

This is a complete e-commerce solution designed specifically for Royal Sidr Honey, featuring a conversion-focused landing page, comprehensive product management, and a powerful admin panel with drag & drop page builder functionality.

### ✨ Key Features

- **Modern Responsive Design**: Mobile-first approach with beautiful honey-inspired theme
- **Conversion-Focused Landing Page**: Long-scroll design optimized for sales
- **Advanced Admin Panel**: Complete management system with drag & drop CMS
- **SEO Optimized**: Clean URLs, meta tags, alt text, and sitemap ready
- **Multi-Channel Integration**: WhatsApp, SMS, and email notifications
- **Secure & Scalable**: Built with modern technologies and best practices

## 🏗️ Architecture

### Frontend (Customer Website)
- **Technology**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom Components
- **Features**: Responsive design, SEO optimization, performance optimized
- **Port**: 5173 (development)

### Backend (API Server)
- **Technology**: Flask + SQLAlchemy
- **Database**: SQLite (development) / PostgreSQL (production)
- **Features**: RESTful APIs, JWT authentication, CORS enabled
- **Port**: 5000 (development)

### Admin Panel
- **Technology**: React 18 + Vite + React DnD
- **Features**: Drag & drop page builder, product management, order tracking
- **Port**: 5174 (development)

## 📁 Project Structure

```
royal-sidr-honey/
├── frontend/                    # Customer-facing website
│   └── royal-sidr-frontend/
│       ├── src/
│       │   ├── components/      # React components
│       │   ├── assets/         # Images and static files
│       │   └── App.jsx         # Main application
│       ├── index.html
│       └── package.json
├── backend/                     # API server
│   └── royal-sidr-backend/
│       ├── src/
│       │   ├── routes/         # API endpoints
│       │   ├── models/         # Database models
│       │   └── main.py         # Flask application
│       ├── requirements.txt
│       └── .env.example
├── admin-panel/                 # Admin dashboard
│   ├── src/
│   │   ├── components/         # Admin components
│   │   └── App.jsx            # Admin application
│   └── package.json
├── assets/                      # Shared assets
├── docs/                       # Documentation
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm
- Python 3.11+
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd royal-sidr-honey
```

### 2. Backend Setup

```bash
cd backend/royal-sidr-backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Initialize database
python src/main.py
```

### 3. Frontend Setup

```bash
cd frontend/royal-sidr-frontend

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### 4. Admin Panel Setup

```bash
cd admin-panel

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

## 🌐 Access Points

- **Customer Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5174
- **API Server**: http://localhost:5000

### Default Admin Credentials
- **Email**: admin@royalsidr.com
- **Password**: admin123

## 📋 Features Overview

### Customer Website Features

#### 🏠 Landing Page Sections
1. **Hero Banner**: Compelling headline with honey imagery
2. **Trust Badges**: Quality certifications and guarantees
3. **Featured Products**: Product showcase with pricing
4. **Origin Story**: Brand storytelling with visuals
5. **Health Benefits**: Scientific benefits of Sidr honey
6. **Testimonials**: Customer reviews and ratings
7. **Guarantee Section**: Money-back guarantee details
8. **FAQ Section**: Common questions and answers
9. **Final CTA**: Strong call-to-action with urgency

#### 🛍️ E-commerce Features
- Product catalog with filtering
- Shopping cart functionality
- Checkout process
- Order tracking
- Customer accounts
- Wishlist functionality

#### 📱 Additional Pages
- **Shop**: Product listing with categories
- **About Us**: Company information
- **Blog**: Health benefits and articles
- **Contact**: Contact form and information
- **Legal Pages**: Privacy, Terms, Shipping, Returns

### Admin Panel Features

#### 📊 Dashboard
- Sales statistics and analytics
- Recent orders overview
- Export leads summary
- Quick action buttons

#### 🛠️ Management Modules

##### Products Management
- Add/edit/delete products
- Image upload and gallery
- Inventory tracking
- Pricing and discounts
- SEO optimization per product

##### Orders Management
- View and process orders
- Order status updates
- Customer information
- Shipping management
- Payment tracking

##### Export Leads
- Wholesale inquiry management
- Lead status tracking
- Contact information
- Follow-up reminders

##### Blog Management
- Create and edit blog posts
- Content scheduling
- SEO optimization
- Category management

##### Contact Messages
- View customer inquiries
- Response management
- Message categorization

#### 🎨 Drag & Drop Page Builder

##### Component Library
- **Text Blocks**: Rich text editing
- **Images**: Upload and positioning
- **Videos**: Embed and responsive
- **Testimonials**: Customer reviews
- **Call-to-Action**: Buttons and forms
- **FAQ Items**: Expandable Q&A

##### Builder Features
- Drag and drop interface
- Real-time preview
- Component properties panel
- Section reordering
- Mobile responsive editing
- Save and publish functionality

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///royal_sidr.db
JWT_SECRET_KEY=your-jwt-secret
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=royalsidrh@gmail.com
MAIL_PASSWORD=your-app-password
ADMIN_EMAIL=admin@royalsidr.com
ADMIN_PHONE=+923180539694
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_WHATSAPP_NUMBER=923180539694
VITE_CONTACT_EMAIL=royalsidrh@gmail.com
```

### Database Schema

The application uses SQLAlchemy models with the following main entities:

- **Products**: Product information, pricing, inventory
- **Orders**: Customer orders and order items
- **ExportLeads**: Wholesale inquiries
- **BlogPosts**: Blog content management
- **ContactSubmissions**: Customer messages
- **Users**: Admin user management

## 🎨 Design System

### Color Palette
- **Primary**: Golden honey colors (#F59E0B, #D97706)
- **Secondary**: Warm browns (#92400E, #78350F)
- **Accent**: Natural greens (#10B981, #059669)
- **Neutral**: Clean grays (#F9FAFB, #6B7280)

### Typography
- **Headings**: Inter font family, bold weights
- **Body**: Inter font family, regular weights
- **Sizes**: Responsive scale from 14px to 72px

### Components
- Consistent button styles and hover states
- Card-based layouts with subtle shadows
- Responsive grid systems
- Mobile-first breakpoints

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

All components adapt seamlessly across devices with touch-friendly interactions on mobile.

## 🔍 SEO Features

### Technical SEO
- Clean URL structure
- Meta tags optimization
- Open Graph tags
- Schema markup ready
- XML sitemap generation
- Robots.txt configuration

### Content SEO
- Optimized page titles
- Meta descriptions
- Alt text for images
- Header tag hierarchy
- Internal linking structure

## 📧 Notifications & Integrations

### Email Notifications
- Order confirmations
- Export inquiry alerts
- Contact form submissions
- Admin notifications

### SMS/WhatsApp Integration
- Order status updates
- Customer support
- Marketing messages
- Admin alerts

### Third-party Integrations
- WhatsApp Business API ready
- Email service providers
- Payment gateways (ready for integration)
- Analytics tracking (Google Analytics ready)

## 🚀 Deployment Guide

### Production Setup

#### 1. Server Requirements
- Ubuntu 20.04+ or similar Linux distribution
- Node.js 18+
- Python 3.11+
- Nginx (recommended)
- SSL certificate

#### 2. Backend Deployment

```bash
# Clone repository
git clone <your-repo> /var/www/royal-sidr-honey
cd /var/www/royal-sidr-honey/backend/royal-sidr-backend

# Set up Python environment
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Configure production environment
cp .env.example .env
# Edit .env with production values

# Set up database (PostgreSQL recommended)
# Update DATABASE_URL in .env

# Run database migrations
python src/main.py

# Set up systemd service
sudo cp deployment/royal-sidr-api.service /etc/systemd/system/
sudo systemctl enable royal-sidr-api
sudo systemctl start royal-sidr-api
```

#### 3. Frontend Deployment

```bash
cd /var/www/royal-sidr-honey/frontend/royal-sidr-frontend

# Install dependencies
pnpm install

# Build for production
pnpm run build

# Configure Nginx
sudo cp deployment/nginx-frontend.conf /etc/nginx/sites-available/royal-sidr-frontend
sudo ln -s /etc/nginx/sites-available/royal-sidr-frontend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 4. Admin Panel Deployment

```bash
cd /var/www/royal-sidr-honey/admin-panel

# Install dependencies
pnpm install

# Build for production
pnpm run build

# Configure Nginx
sudo cp deployment/nginx-admin.conf /etc/nginx/sites-available/royal-sidr-admin
sudo ln -s /etc/nginx/sites-available/royal-sidr-admin /etc/nginx/sites-enabled/
sudo systemctl reload nginx
```

### Domain Configuration

#### DNS Settings
- **Main Website**: royalsidr.com → Frontend
- **Admin Panel**: admin.royalsidr.com → Admin Panel
- **API**: api.royalsidr.com → Backend

#### SSL Certificate
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificates
sudo certbot --nginx -d royalsidr.com -d www.royalsidr.com
sudo certbot --nginx -d admin.royalsidr.com
sudo certbot --nginx -d api.royalsidr.com
```

## 🔒 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control
- Secure password hashing
- Session management

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF protection
- Rate limiting

### Infrastructure Security
- HTTPS enforcement
- Secure headers
- Environment variable protection
- Database security

## 📊 Performance Optimization

### Frontend Optimization
- Code splitting and lazy loading
- Image optimization and lazy loading
- CSS and JS minification
- Gzip compression
- CDN ready

### Backend Optimization
- Database query optimization
- Caching strategies
- API response compression
- Connection pooling

### Monitoring
- Error tracking ready
- Performance monitoring
- Uptime monitoring
- Analytics integration

## 🧪 Testing

### Frontend Testing
```bash
cd frontend/royal-sidr-frontend
pnpm run test
```

### Backend Testing
```bash
cd backend/royal-sidr-backend
python -m pytest tests/
```

### E2E Testing
```bash
# Install Playwright
pnpm install @playwright/test
pnpm exec playwright test
```

## 🛠️ Development

### Code Style
- ESLint and Prettier for JavaScript/React
- Black and isort for Python
- Consistent naming conventions
- Component-based architecture

### Git Workflow
- Feature branch workflow
- Conventional commit messages
- Pull request reviews
- Automated testing on CI/CD

### Development Tools
- Hot reload for all applications
- Development proxy configuration
- Debug logging
- Browser developer tools integration

## 📞 Support & Contact

### Technical Support
- **Email**: royalsidrh@gmail.com
- **WhatsApp**: +92-318-0539694
- **Response Time**: Within 2 hours

### Business Contact
- **Website**: royalsidr.com
- **Email**: royalsidrh@gmail.com
- **Phone**: +92-318-0539694

## 📄 License

This project is proprietary software developed for Royal Sidr Honey. All rights reserved.

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce websites
- Component library based on Tailwind CSS
- Icons from Lucide React
- Images sourced from high-quality stock photography

---

**Built with ❤️ for Royal Sidr Honey**

*Experience the pure goodness of authentic Sidr honey from Pakistan's pristine valleys.*

