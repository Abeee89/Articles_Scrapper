# 🚀 DEPLOYMENT GUIDE

## Development Deployment (Local)

### Prerequisites
- Python 3.8+ installed
- Node.js 14+ installed
- npm atau yarn installed

### Quick Start
```bash
# Run setup script
setup-and-run.bat

# Or manual setup
cd backend && pip install -r requirements.txt && python app.py
cd frontend && npm install && npm start
```

## Production Deployment

### Option 1: Traditional Server (VPS/Dedicated)

#### Backend Deployment

##### 1. Setup Python Environment
```bash
# Install Python 3.8+
sudo apt update
sudo apt install python3 python3-pip python3-venv

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt
```

##### 2. Install Gunicorn
```bash
pip install gunicorn eventlet
```

##### 3. Run with Gunicorn
```bash
cd backend
gunicorn --worker-class eventlet -w 1 app:app --bind 0.0.0.0:5000
```

##### 4. Setup Systemd Service
Create `/etc/systemd/system/detik-scraper-backend.service`:
```ini
[Unit]
Description=Detik Scraper Backend
After=network.target

[Service]
User=www-data
WorkingDirectory=/path/to/Scrapping_Articles/backend
Environment="PATH=/path/to/venv/bin"
ExecStart=/path/to/venv/bin/gunicorn --worker-class eventlet -w 1 app:app --bind 0.0.0.0:5000

[Install]
WantedBy=multi-user.target
```

##### 5. Enable and Start
```bash
sudo systemctl enable detik-scraper-backend
sudo systemctl start detik-scraper-backend
sudo systemctl status detik-scraper-backend
```

#### Frontend Deployment

##### 1. Build React App
```bash
cd frontend
npm install
npm run build
```

##### 2. Serve with Nginx
Install Nginx:
```bash
sudo apt install nginx
```

Create `/etc/nginx/sites-available/detik-scraper`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /path/to/Scrapping_Articles/frontend/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /socket.io {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

##### 3. Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/detik-scraper /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

##### 4. Setup SSL (Optional but Recommended)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Option 2: Docker Deployment

#### Backend Dockerfile
Create `backend/Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--worker-class", "eventlet", "-w", "1", "app:app", "--bind", "0.0.0.0:5000"]
```

#### Frontend Dockerfile
Create `frontend/Dockerfile`:
```dockerfile
FROM node:16-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

#### Deploy with Docker Compose
```bash
docker-compose up -d
```

### Option 3: Cloud Platform Deployment

#### Heroku Deployment

##### Backend (Flask)
```bash
# Create Procfile
echo "web: gunicorn --worker-class eventlet -w 1 app:app" > backend/Procfile

# Deploy
cd backend
heroku create your-app-backend
git add .
git commit -m "Deploy backend"
git push heroku main
```

##### Frontend (React)
```bash
# Deploy to Netlify/Vercel
cd frontend

# Netlify
netlify deploy --prod

# Vercel
vercel --prod
```

#### AWS Deployment (EC2)

1. **Launch EC2 Instance** (Ubuntu 20.04)
2. **Configure Security Groups**:
   - Port 22 (SSH)
   - Port 80 (HTTP)
   - Port 443 (HTTPS)
   - Port 5000 (Backend - optional)

3. **Follow VPS deployment steps above**

#### Google Cloud Platform (App Engine)

##### Backend app.yaml
```yaml
runtime: python39
entrypoint: gunicorn --worker-class eventlet -w 1 app:app

instance_class: F2

automatic_scaling:
  target_cpu_utilization: 0.65
  min_instances: 1
  max_instances: 10
```

##### Deploy
```bash
gcloud app deploy backend/app.yaml
```

### Option 4: Serverless Deployment

#### Backend (AWS Lambda + API Gateway)
```bash
# Install Zappa
pip install zappa

# Initialize
zappa init

# Deploy
zappa deploy production
```

#### Frontend (AWS S3 + CloudFront)
```bash
# Build
npm run build

# Deploy to S3
aws s3 sync build/ s3://your-bucket-name

# Setup CloudFront
# (via AWS Console)
```

## Environment Configuration

### Production Environment Variables

#### Backend (.env)
```env
FLASK_ENV=production
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=https://your-frontend-domain.com
```

#### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_SOCKET_URL=https://your-backend-domain.com
```

### Update Frontend Config
Modify `frontend/src/App.js`:
```javascript
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';
```

## Performance Optimization

### Backend Optimizations
```python
# Enable compression
from flask_compress import Compress
Compress(app)

# Add caching
from flask_caching import Cache
cache = Cache(app, config={'CACHE_TYPE': 'simple'})

# Rate limiting
from flask_limiter import Limiter
limiter = Limiter(app)
```

### Frontend Optimizations
```bash
# Code splitting
# Already handled by Create React App

# Compress assets
npm install --save-dev compression-webpack-plugin

# Optimize images
npm install --save-dev image-webpack-loader
```

## Monitoring & Logging

### Backend Logging
```python
import logging
from logging.handlers import RotatingFileHandler

handler = RotatingFileHandler('app.log', maxBytes=10000, backupCount=3)
handler.setLevel(logging.INFO)
app.logger.addHandler(handler)
```

### Error Tracking
```bash
# Install Sentry
pip install sentry-sdk[flask]
npm install --save @sentry/react
```

```python
# Backend
import sentry_sdk
sentry_sdk.init(dsn="your-dsn")
```

```javascript
// Frontend
import * as Sentry from "@sentry/react";
Sentry.init({ dsn: "your-dsn" });
```

## Backup Strategy

### Database Backup (Future)
```bash
# MongoDB backup
mongodump --db detik_scraper --out /backup/

# PostgreSQL backup
pg_dump detik_scraper > backup.sql
```

### File Backup
```bash
# Backup JSON files
tar -czf backup-$(date +%Y%m%d).tar.gz detik_articles.json

# Automated backup (cron)
0 2 * * * /path/to/backup-script.sh
```

## Security Checklist

- [ ] Use HTTPS (SSL/TLS)
- [ ] Enable CORS with specific origins
- [ ] Implement rate limiting
- [ ] Add authentication (if needed)
- [ ] Sanitize user inputs
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Firewall configuration
- [ ] Regular backups
- [ ] Monitor logs

## Performance Checklist

- [ ] Enable Gzip compression
- [ ] Minify CSS/JS
- [ ] Optimize images
- [ ] Use CDN for static assets
- [ ] Implement caching
- [ ] Database indexing (if applicable)
- [ ] Load balancing (if needed)
- [ ] Monitor response times

## Maintenance

### Update Dependencies
```bash
# Backend
pip list --outdated
pip install --upgrade package-name

# Frontend
npm outdated
npm update
```

### Monitor Logs
```bash
# Backend logs
tail -f /var/log/detik-scraper/app.log

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Health Checks
```bash
# Backend health
curl http://localhost:5000/api/health

# Frontend check
curl http://localhost:3000
```

## Troubleshooting Production Issues

### Backend Not Starting
```bash
# Check logs
journalctl -u detik-scraper-backend -n 50

# Check process
ps aux | grep gunicorn

# Check port
netstat -tulpn | grep 5000
```

### Frontend Not Loading
```bash
# Check Nginx status
sudo systemctl status nginx

# Check Nginx config
sudo nginx -t

# Check logs
tail -f /var/log/nginx/error.log
```

### WebSocket Connection Failed
```bash
# Ensure eventlet worker class
gunicorn --worker-class eventlet -w 1 app:app

# Check firewall
sudo ufw status
sudo ufw allow 5000/tcp
```

## Cost Estimation

### AWS (Example)
- **EC2 t2.micro**: $8-10/month
- **S3 + CloudFront**: $5-10/month
- **Route 53**: $0.50/month
- **Total**: ~$15-20/month

### Heroku (Example)
- **Hobby Dyno**: $7/month
- **Total**: $7-14/month

### VPS (DigitalOcean/Linode)
- **Basic Droplet**: $5-10/month
- **Total**: $5-10/month

---

**Choose the deployment option that best fits your needs and budget! 🚀**
