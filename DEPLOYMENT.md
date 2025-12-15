# Deployment Instructions

## Files to Upload to Server

Upload these folders and files to your server:

```
.next/              (entire folder - production build)
app/                (entire folder - source code)
public/             (entire folder - static assets)
node_modules/       (entire folder - dependencies)
package.json
package-lock.json
next.config.ts
next.config.js
tsconfig.json
postcss.config.mjs
eslint.config.mjs
next-env.d.ts
```

## Server Requirements

- **Node.js**: Version 18 or higher
- **Port**: 3000 (or configure as needed)
- **OS**: Windows, Linux, or macOS

## Installation Steps on Server

1. **Upload all files** to your server directory

2. **Install dependencies** (if node_modules not uploaded):
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Build the application** (if .next folder not uploaded):
   ```bash
   npm run build
   ```

4. **Start the production server**:
   ```bash
   npm start
   ```
   Or use Node directly:
   ```bash
   node node_modules/next/dist/bin/next start
   ```

## Running on Different Port

To run on a different port (e.g., 8080):
```bash
PORT=8080 npm start
```

On Windows:
```cmd
set PORT=8080 && npm start
```

## Keep Server Running (Production)

### Using PM2 (Recommended):
```bash
npm install -g pm2
pm2 start npm --name "erp-pro" -- start
pm2 save
pm2 startup
```

### Using nohup (Linux):
```bash
nohup npm start > app.log 2>&1 &
```

### Using screen (Linux):
```bash
screen -S erp-pro
npm start
# Press Ctrl+A then D to detach
```

## Environment Variables (Optional)

Create a `.env.local` file if needed:
```
PORT=3000
NODE_ENV=production
```

## Firewall Configuration

Make sure port 3000 (or your chosen port) is open:

**Windows:**
```cmd
netsh advfirewall firewall add rule name="Next.js App" dir=in action=allow protocol=TCP localport=3000
```

**Linux (ufw):**
```bash
sudo ufw allow 3000/tcp
```

## Access Your Application

After starting the server, access at:
- Local: `http://localhost:3000`
- Network: `http://YOUR_SERVER_IP:3000`

## Troubleshooting

- **Port already in use**: Change port or stop conflicting service
- **Permission denied**: Run with appropriate permissions
- **Module not found**: Run `npm install --legacy-peer-deps` again
- **Build errors**: Make sure Node.js version is 18+

## SSL/HTTPS Setup (Optional)

For production with HTTPS, use a reverse proxy like:
- **Nginx**
- **Apache**
- **Caddy** (automatic HTTPS)

Example Nginx config:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
