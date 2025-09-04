# Royal Sidr Honey - Setup Guide

This guide will walk you through setting up the Royal Sidr Honey e-commerce website on your local development environment and deploying it to production.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software
- **Node.js** (version 18 or higher)
- **Python** (version 3.11 or higher)
- **Git** (for version control)
- **pnpm** (preferred) or npm (package manager)

### Optional but Recommended
- **Visual Studio Code** (code editor)
- **Postman** (API testing)
- **PostgreSQL** (for production database)

## 🚀 Local Development Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone <your-repository-url>
cd royal-sidr-honey

# Verify the project structure
ls -la
```

You should see the following directories:
- `frontend/` - Customer-facing website
- `backend/` - API server
- `admin-panel/` - Admin dashboard
- `assets/` - Shared assets
- `docs/` - Documentation

### Step 2: Backend Setup

#### 2.1 Navigate to Backend Directory
```bash
cd backend/royal-sidr-backend
```

#### 2.2 Create Python Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
venv\Scripts\activate
```

#### 2.3 Install Python Dependencies
```bash
pip install -r requirements.txt
```

#### 2.4 Configure Environment Variables
```bash
# Copy environment template
cp .env.example .env

# Edit the .env file with your configuration
nano .env  # or use your preferred editor
```

**Required Environment Variables:**
```env
SECRET_KEY=your-super-secret-key-here-change-this
DATABASE_URL=sqlite:///royal_sidr.db
JWT_SECRET_KEY=your-jwt-secret-key-change-this
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=royalsidrh@gmail.com
MAIL_PASSWORD=your-gmail-app-password
ADMIN_EMAIL=admin@royalsidr.com
ADMIN_PHONE=+923180539694
```

#### 2.5 Initialize Database
```bash
python src/main.py
```

The backend server will start on `http://localhost:5000`

### Step 3: Frontend Setup

#### 3.1 Open New Terminal and Navigate to Frontend
```bash
cd frontend/royal-sidr-frontend
```

#### 3.2 Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

#### 3.3 Configure Environment Variables
```bash
# Copy environment template
cp .env.example .env

# Edit the .env file
nano .env
```

**Required Environment Variables:**
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_WHATSAPP_NUMBER=923180539694
VITE_CONTACT_EMAIL=royalsidrh@gmail.com
```

#### 3.4 Start Development Server
```bash
# Using pnpm
pnpm run dev

# Or using npm
npm run dev
```

The frontend will start on `http://localhost:5173`

### Step 4: Admin Panel Setup

#### 4.1 Open New Terminal and Navigate to Admin Panel
```bash
cd admin-panel
```

#### 4.2 Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

#### 4.3 Start Development Server
```bash
# Using pnpm
pnpm run dev

# Or using npm
npm run dev
```

The admin panel will start on `http://localhost:5174`

## 🌐 Accessing the Applications

Once all servers are running, you can access:

1. **Customer Website**: http://localhost:5173
2. **Admin Panel**: http://localhost:5174
3. **API Server**: http://localhost:5000

### Default Admin Login
- **Email**: admin@royalsidr.com
- **Password**: admin123

**⚠️ Important**: Change these credentials immediately after setup!

## 🔧 Configuration Details

### Email Configuration

To enable email notifications, you'll need to configure SMTP settings:

1. **Gmail Setup** (recommended):
   - Enable 2-factor authentication on your Gmail account
   - Generate an App Password: https://myaccount.google.com/apppasswords
   - Use the App Password in your `.env` file

2. **Other Email Providers**:
   - Update `MAIL_SERVER` and `MAIL_PORT` accordingly
   - Ensure you have the correct authentication credentials

### WhatsApp Integration

The floating WhatsApp button uses the number specified in `VITE_WHATSAPP_NUMBER`. Format: country code + number (no spaces or special characters).

Example: `923180539694` for Pakistan number +92-318-0539694

### Database Configuration

#### Development (SQLite)
The default configuration uses SQLite, which requires no additional setup.

#### Production (PostgreSQL)
For production, update the `DATABASE_URL` in your backend `.env`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/royal_sidr_db
```

## 🧪 Testing the Setup

### 1. Test Backend API
```bash
curl http://localhost:5000/api/health
```
Should return: `{"status": "healthy"}`

### 2. Test Frontend
- Navigate to http://localhost:5173
- Verify the landing page loads with honey imagery
- Check that all sections are visible
- Test the WhatsApp button functionality

### 3. Test Admin Panel
- Navigate to http://localhost:5174
- Login with default credentials
- Verify dashboard loads with statistics
- Test the drag & drop page builder

## 🚨 Troubleshooting

### Common Issues and Solutions

#### Backend Issues

**Issue**: `ModuleNotFoundError: No module named 'flask'`
**Solution**: Ensure virtual environment is activated and dependencies are installed
```bash
source venv/bin/activate
pip install -r requirements.txt
```

**Issue**: Database connection errors
**Solution**: Check DATABASE_URL in .env file and ensure database exists

**Issue**: Email sending fails
**Solution**: Verify SMTP credentials and enable "Less secure app access" or use App Passwords

#### Frontend Issues

**Issue**: `Command 'pnpm' not found`
**Solution**: Install pnpm globally
```bash
npm install -g pnpm
```

**Issue**: Build fails with dependency errors
**Solution**: Clear cache and reinstall
```bash
rm -rf node_modules package-lock.json
pnpm install
```

**Issue**: API calls fail with CORS errors
**Solution**: Ensure backend is running and VITE_API_BASE_URL is correct

#### Admin Panel Issues

**Issue**: Login fails with correct credentials
**Solution**: Check if backend is running and JWT_SECRET_KEY is set

**Issue**: Drag & drop not working
**Solution**: Ensure react-dnd dependencies are installed correctly

### Port Conflicts

If default ports are in use, you can change them:

**Backend** (Flask):
```bash
python src/main.py --port 5001
```

**Frontend** (Vite):
```bash
pnpm run dev --port 3000
```

**Admin Panel** (Vite):
```bash
pnpm run dev --port 3001
```

## 📝 Development Workflow

### Making Changes

1. **Backend Changes**:
   - Edit files in `backend/royal-sidr-backend/src/`
   - Flask auto-reloads in development mode
   - Test API endpoints with Postman or curl

2. **Frontend Changes**:
   - Edit files in `frontend/royal-sidr-frontend/src/`
   - Vite provides hot module replacement
   - Changes appear instantly in browser

3. **Admin Panel Changes**:
   - Edit files in `admin-panel/src/`
   - Hot reload enabled for immediate feedback

### Database Changes

When modifying database models:

1. Update models in `backend/royal-sidr-backend/src/models/`
2. Delete existing database file (development only):
   ```bash
   rm backend/royal-sidr-backend/royal_sidr.db
   ```
3. Restart backend server to recreate database

### Adding New Features

1. **New API Endpoints**:
   - Add routes in `backend/royal-sidr-backend/src/routes/`
   - Update models if needed
   - Test with Postman

2. **New Frontend Components**:
   - Add components in `frontend/royal-sidr-frontend/src/components/`
   - Follow existing naming conventions
   - Ensure responsive design

3. **New Admin Features**:
   - Add components in `admin-panel/src/components/`
   - Update navigation if needed
   - Test drag & drop functionality

## 🔐 Security Considerations

### Development Environment

1. **Change Default Credentials**:
   ```bash
   # Update in backend/royal-sidr-backend/src/main.py
   # Or create new admin user via API
   ```

2. **Use Strong Secret Keys**:
   - Generate random SECRET_KEY and JWT_SECRET_KEY
   - Never commit .env files to version control

3. **Environment Variables**:
   - Keep sensitive data in .env files
   - Add .env to .gitignore

### Production Deployment

1. **Use HTTPS**: Always use SSL certificates in production
2. **Database Security**: Use strong passwords and restrict access
3. **Server Security**: Keep OS and dependencies updated
4. **Backup Strategy**: Implement regular database backups

## 📚 Next Steps

After successful setup:

1. **Customize Content**: Update product information, images, and text
2. **Configure Payments**: Integrate payment gateways
3. **Set up Analytics**: Add Google Analytics or similar
4. **Test Thoroughly**: Test all functionality before going live
5. **Deploy to Production**: Follow the deployment guide

## 🆘 Getting Help

If you encounter issues:

1. **Check Logs**: Look at terminal output for error messages
2. **Review Documentation**: Check README.md and API documentation
3. **Contact Support**: 
   - Email: royalsidrh@gmail.com
   - WhatsApp: +92-318-0539694

---

**Happy Coding! 🍯**

