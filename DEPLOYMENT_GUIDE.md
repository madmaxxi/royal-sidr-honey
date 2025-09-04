# Royal Sidr Honey - Production Deployment Guide

This guide covers deploying the Royal Sidr Honey e-commerce website to production servers. The deployment includes the customer website, admin panel, and API server.

## 🏗️ Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Production Architecture                   │
├─────────────────────────────────────────────────────────────┤
│  Domain: royalsidr.com                                      │
│  ├── Frontend (Customer Website)                            │
│  │   └── Static files served by Nginx                      │
│  │                                                          │
│  Domain: admin.royalsidr.com                               │
│  ├── Admin Panel                                            │
│  │   └── Static files served by Nginx                      │
│  │                                                          │
│  Domain: api.royalsidr.com                                 │
│  ├── Backend API                                            │
│  │   └── Flask app with Gunicorn + Nginx                   │
│  │                                                          │
│  ├── Database: PostgreSQL                                   │
│  ├── SSL: Let's Encrypt certificates                        │
│  ├── Email: SMTP (Gmail/SendGrid)                          │
│  └── Storage: Local filesystem or S3                       │
└─────────────────────────────────────────────────────────────┘
```

## 🖥️ Server Requirements

### Minimum Requirements
- **OS**: Ubuntu 20.04 LTS or newer
- **RAM**: 2GB minimum, 4GB recommended
- **Storage**: 20GB minimum, 50GB recommended
- **CPU**: 1 vCPU minimum, 2 vCPU recommended
- **Network**: Static IP address

### Recommended VPS Providers
- **DigitalOcean**: $12/month droplet (2GB RAM, 1 vCPU, 50GB SSD)
- **Linode**: $12/month nanode (2GB RAM, 1 vCPU, 50GB SSD)
- **Vultr**: $12/month instance (2GB RAM, 1 vCPU, 55GB SSD)
- **AWS EC2**: t3.small instance (2GB RAM, 2 vCPU)

## 🚀 Step-by-Step Deployment

### Step 1: Server Setup

#### 1.1 Initial Server Configuration
```bash
# Connect to your server
ssh root@your-server-ip

# Update system packages
apt update && apt upgrade -y

# Create a new user (replace 'deploy' with your preferred username)
adduser deploy
usermod -aG sudo deploy

# Set up SSH key authentication (recommended)
mkdir -p /home/deploy/.ssh
cp ~/.ssh/authorized_keys /home/deploy/.ssh/
chown -R deploy:deploy /home/deploy/.ssh
chmod 700 /home/deploy/.ssh
chmod 600 /home/deploy/.ssh/authorized_keys

# Switch to deploy user
su - deploy
```

#### 1.2 Install Required Software
```bash
# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Python 3.11 and pip
sudo apt install -y python3.11 python3.11-venv python3-pip

# Install Nginx
sudo apt install -y nginx

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Git
sudo apt install -y git

# Install pnpm
sudo npm install -g pnpm

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Certbot for SSL
sudo apt install -y certbot python3-certbot-nginx
```

### Step 2: Database Setup

#### 2.1 Configure PostgreSQL
```bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE royal_sidr_db;
CREATE USER royal_sidr_user WITH PASSWORD 'your-strong-password-here';
GRANT ALL PRIVILEGES ON DATABASE royal_sidr_db TO royal_sidr_user;
\q

# Test connection
psql -h localhost -U royal_sidr_user -d royal_sidr_db
```

#### 2.2 Configure PostgreSQL for Production
```bash
# Edit PostgreSQL configuration
sudo nano /etc/postgresql/14/main/postgresql.conf

# Uncomment and modify these lines:
listen_addresses = 'localhost'
max_connections = 100
shared_buffers = 256MB

# Edit pg_hba.conf for authentication
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Add this line for local connections:
local   royal_sidr_db   royal_sidr_user                     md5

# Restart PostgreSQL
sudo systemctl restart postgresql
```

### Step 3: Application Deployment

#### 3.1 Clone Repository
```bash
# Clone to /var/www directory
sudo mkdir -p /var/www
sudo chown deploy:deploy /var/www
cd /var/www

git clone https://github.com/your-username/royal-sidr-honey.git
cd royal-sidr-honey
```

#### 3.2 Backend Deployment
```bash
cd /var/www/royal-sidr-honey/backend/royal-sidr-backend

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install Gunicorn for production
pip install gunicorn

# Create production environment file
cp .env.example .env
nano .env
```

**Production .env configuration:**
```env
SECRET_KEY=your-super-secret-production-key-here
DATABASE_URL=postgresql://royal_sidr_user:your-strong-password-here@localhost:5432/royal_sidr_db
JWT_SECRET_KEY=your-jwt-secret-production-key
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=royalsidrh@gmail.com
MAIL_PASSWORD=your-gmail-app-password
ADMIN_EMAIL=admin@royalsidr.com
ADMIN_PHONE=+923180539694
FLASK_ENV=production
```

#### 3.3 Initialize Production Database
```bash
# Initialize database with tables
python src/main.py
```

#### 3.4 Create Gunicorn Configuration
```bash
# Create Gunicorn config file
nano /var/www/royal-sidr-honey/backend/royal-sidr-backend/gunicorn.conf.py
```

**gunicorn.conf.py:**
```python
bind = "127.0.0.1:5000"
workers = 2
worker_class = "sync"
worker_connections = 1000
max_requests = 1000
max_requests_jitter = 100
timeout = 30
keepalive = 2
preload_app = True
```

#### 3.5 Create Systemd Service for Backend
```bash
sudo nano /etc/systemd/system/royal-sidr-api.service
```

**royal-sidr-api.service:**
```ini
[Unit]
Description=Royal Sidr Honey API
After=network.target

[Service]
User=deploy
Group=deploy
WorkingDirectory=/var/www/royal-sidr-honey/backend/royal-sidr-backend
Environment=PATH=/var/www/royal-sidr-honey/backend/royal-sidr-backend/venv/bin
ExecStart=/var/www/royal-sidr-honey/backend/royal-sidr-backend/venv/bin/gunicorn -c gunicorn.conf.py src.main:app
Restart=always

[Install]
WantedBy=multi-user.target
```

#### 3.6 Start Backend Service
```bash
# Enable and start the service
sudo systemctl daemon-reload
sudo systemctl enable royal-sidr-api
sudo systemctl start royal-sidr-api

# Check status
sudo systemctl status royal-sidr-api
```

### Step 4: Frontend Deployment

#### 4.1 Build Frontend
```bash
cd /var/www/royal-sidr-honey/frontend/royal-sidr-frontend

# Install dependencies
pnpm install

# Create production environment file
cp .env.example .env
nano .env
```

**Frontend production .env:**
```env
VITE_API_BASE_URL=https://api.royalsidr.com
VITE_WHATSAPP_NUMBER=923180539694
VITE_CONTACT_EMAIL=royalsidrh@gmail.com
```

#### 4.2 Build for Production
```bash
# Build the application
pnpm run build

# Verify build directory
ls -la dist/
```

### Step 5: Admin Panel Deployment

#### 5.1 Build Admin Panel
```bash
cd /var/www/royal-sidr-honey/admin-panel

# Install dependencies
pnpm install

# Build for production
pnpm run build

# Verify build directory
ls -la dist/
```

### Step 6: Nginx Configuration

#### 6.1 Create Nginx Configuration for Frontend
```bash
sudo nano /etc/nginx/sites-available/royal-sidr-frontend
```

**royal-sidr-frontend:**
```nginx
server {
    listen 80;
    server_name royalsidr.com www.royalsidr.com;
    
    root /var/www/royal-sidr-honey/frontend/royal-sidr-frontend/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    
    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 6.2 Create Nginx Configuration for Admin Panel
```bash
sudo nano /etc/nginx/sites-available/royal-sidr-admin
```

**royal-sidr-admin:**
```nginx
server {
    listen 80;
    server_name admin.royalsidr.com;
    
    root /var/www/royal-sidr-honey/admin-panel/dist;
    index index.html;
    
    # Basic auth for additional security (optional)
    # auth_basic "Admin Area";
    # auth_basic_user_file /etc/nginx/.htpasswd;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    
    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 6.3 Create Nginx Configuration for API
```bash
sudo nano /etc/nginx/sites-available/royal-sidr-api
```

**royal-sidr-api:**
```nginx
server {
    listen 80;
    server_name api.royalsidr.com;
    
    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    
    location / {
        limit_req zone=api burst=20 nodelay;
        
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # CORS headers
        add_header Access-Control-Allow-Origin "*" always;
        add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS" always;
        add_header Access-Control-Allow-Headers "DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization" always;
        
        # Handle preflight requests
        if ($request_method = 'OPTIONS') {
            add_header Access-Control-Allow-Origin "*";
            add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS";
            add_header Access-Control-Allow-Headers "DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization";
            add_header Access-Control-Max-Age 1728000;
            add_header Content-Type 'text/plain; charset=utf-8';
            add_header Content-Length 0;
            return 204;
        }
    }
}
```

#### 6.4 Enable Sites
```bash
# Enable sites
sudo ln -s /etc/nginx/sites-available/royal-sidr-frontend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/royal-sidr-admin /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/royal-sidr-api /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### Step 7: Domain and DNS Configuration

#### 7.1 DNS Records
Configure the following DNS records with your domain provider:

```
Type    Name                Value               TTL
A       royalsidr.com       your-server-ip      300
A       www.royalsidr.com   your-server-ip      300
A       admin.royalsidr.com your-server-ip      300
A       api.royalsidr.com   your-server-ip      300
```

#### 7.2 SSL Certificate Setup
```bash
# Install SSL certificates for all domains
sudo certbot --nginx -d royalsidr.com -d www.royalsidr.com
sudo certbot --nginx -d admin.royalsidr.com
sudo certbot --nginx -d api.royalsidr.com

# Test automatic renewal
sudo certbot renew --dry-run

# Set up automatic renewal
sudo crontab -e
# Add this line:
0 12 * * * /usr/bin/certbot renew --quiet
```

### Step 8: Security Hardening

#### 8.1 Firewall Configuration
```bash
# Install and configure UFW
sudo ufw enable
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw status
```

#### 8.2 Fail2Ban Setup
```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Create custom configuration
sudo nano /etc/fail2ban/jail.local
```

**jail.local:**
```ini
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true

[nginx-http-auth]
enabled = true

[nginx-limit-req]
enabled = true
filter = nginx-limit-req
action = iptables-multiport[name=ReqLimit, port="http,https", protocol=tcp]
logpath = /var/log/nginx/*error.log
findtime = 600
bantime = 7200
maxretry = 10
```

#### 8.3 Automatic Updates
```bash
# Install unattended upgrades
sudo apt install -y unattended-upgrades

# Configure automatic security updates
sudo dpkg-reconfigure -plow unattended-upgrades
```

### Step 9: Monitoring and Backup

#### 9.1 Log Monitoring
```bash
# View application logs
sudo journalctl -u royal-sidr-api -f

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

#### 9.2 Database Backup
```bash
# Create backup script
nano /home/deploy/backup-db.sh
```

**backup-db.sh:**
```bash
#!/bin/bash
BACKUP_DIR="/home/deploy/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="royal_sidr_db"
DB_USER="royal_sidr_user"

mkdir -p $BACKUP_DIR

# Create database backup
pg_dump -h localhost -U $DB_USER $DB_NAME > $BACKUP_DIR/royal_sidr_backup_$DATE.sql

# Keep only last 7 days of backups
find $BACKUP_DIR -name "royal_sidr_backup_*.sql" -mtime +7 -delete

echo "Backup completed: royal_sidr_backup_$DATE.sql"
```

```bash
# Make script executable
chmod +x /home/deploy/backup-db.sh

# Set up daily backup cron job
crontab -e
# Add this line:
0 2 * * * /home/deploy/backup-db.sh
```

### Step 10: Performance Optimization

#### 10.1 Enable HTTP/2
```bash
# HTTP/2 is automatically enabled with SSL in modern Nginx versions
# Verify in browser developer tools
```

#### 10.2 Database Optimization
```bash
# Optimize PostgreSQL for production
sudo nano /etc/postgresql/14/main/postgresql.conf

# Add these optimizations:
shared_buffers = 256MB
effective_cache_size = 1GB
maintenance_work_mem = 64MB
checkpoint_completion_target = 0.9
wal_buffers = 16MB
default_statistics_target = 100
random_page_cost = 1.1
effective_io_concurrency = 200
```

#### 10.3 Nginx Caching
```bash
# Add caching configuration to Nginx
sudo nano /etc/nginx/nginx.conf

# Add in http block:
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=api_cache:10m max_size=10g inactive=60m use_temp_path=off;
```

## 🔍 Testing Deployment

### Verify All Services
```bash
# Check backend service
sudo systemctl status royal-sidr-api

# Check Nginx
sudo systemctl status nginx

# Check PostgreSQL
sudo systemctl status postgresql

# Test API endpoint
curl https://api.royalsidr.com/api/health

# Test websites
curl -I https://royalsidr.com
curl -I https://admin.royalsidr.com
```

### Performance Testing
```bash
# Install Apache Bench for testing
sudo apt install -y apache2-utils

# Test API performance
ab -n 100 -c 10 https://api.royalsidr.com/api/health

# Test website performance
ab -n 100 -c 10 https://royalsidr.com/
```

## 🚨 Troubleshooting

### Common Issues

#### Backend Not Starting
```bash
# Check logs
sudo journalctl -u royal-sidr-api -n 50

# Check if port is in use
sudo netstat -tlnp | grep :5000

# Restart service
sudo systemctl restart royal-sidr-api
```

#### SSL Certificate Issues
```bash
# Check certificate status
sudo certbot certificates

# Renew certificates manually
sudo certbot renew

# Check Nginx configuration
sudo nginx -t
```

#### Database Connection Issues
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test database connection
psql -h localhost -U royal_sidr_user -d royal_sidr_db

# Check database logs
sudo tail -f /var/log/postgresql/postgresql-14-main.log
```

## 📊 Monitoring and Maintenance

### Regular Maintenance Tasks

1. **Weekly**:
   - Check server resources (disk space, memory)
   - Review application logs
   - Verify backup integrity

2. **Monthly**:
   - Update system packages
   - Review security logs
   - Performance optimization

3. **Quarterly**:
   - Security audit
   - Database optimization
   - Backup strategy review

### Monitoring Tools (Optional)

- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, Rollbar
- **Analytics**: Google Analytics, Matomo
- **Server Monitoring**: New Relic, DataDog

## 🔄 Updates and Maintenance

### Deploying Updates
```bash
# Pull latest changes
cd /var/www/royal-sidr-honey
git pull origin main

# Update backend
cd backend/royal-sidr-backend
source venv/bin/activate
pip install -r requirements.txt
sudo systemctl restart royal-sidr-api

# Update frontend
cd ../../frontend/royal-sidr-frontend
pnpm install
pnpm run build

# Update admin panel
cd ../../admin-panel
pnpm install
pnpm run build

# Restart Nginx
sudo systemctl restart nginx
```

### Zero-Downtime Deployment (Advanced)
For production environments requiring zero downtime, consider:
- Blue-green deployment strategy
- Load balancer with multiple servers
- Database migration strategies
- Rolling updates

## 📞 Support

For deployment support:
- **Email**: royalsidrh@gmail.com
- **WhatsApp**: +92-318-0539694

---

**Deployment Complete! 🚀**

Your Royal Sidr Honey e-commerce website is now live and ready to serve customers worldwide.

