# Deployment Guide - KK Cinemas

This guide will help you deploy your KK Cinemas booking website to production.

## Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications. It's free and takes just a few minutes.

### Option 1: Deploy via Vercel Dashboard

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Import Your Project**
   - Click "Add New Project"
   - Import your Git repository (or upload the project folder)
   - Vercel will auto-detect Next.js settings

3. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your site will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Alternative Deployment Options

### Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Create a new project
3. Connect your Git repository
4. Railway will auto-detect Next.js and deploy

### Deploy to Your Own Server

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

3. **Use a process manager** (PM2 recommended)
   ```bash
   npm install -g pm2
   pm2 start npm --name "kk-cinemas" -- start
   pm2 save
   pm2 startup
   ```

4. **Set up a reverse proxy** (Nginx recommended)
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

## Environment Variables

Currently, the app doesn't require any environment variables. If you add features like:
- Database connections
- API keys
- Email services
- Payment gateways

You'll need to add them in your deployment platform's environment variables section.

## Post-Deployment Checklist

- [ ] Test the homepage loads correctly
- [ ] Test movie selection and showtime booking
- [ ] Test seat selection and booking creation
- [ ] Test booking search by email
- [ ] Test booking search by phone number
- [ ] Test booking modification
- [ ] Verify all pages are accessible
- [ ] Check mobile responsiveness

## Custom Domain

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Configure DNS records

## Important Notes

⚠️ **Data Persistence**: The current app uses in-memory storage. This means:
- Data will be lost when the server restarts
- Data is not shared across multiple server instances
- For production, you should integrate a database (PostgreSQL, MongoDB, etc.)

🔒 **Security**: Before going live, consider:
- Adding rate limiting
- Implementing CSRF protection
- Adding input validation
- Setting up proper error logging
- Adding monitoring (Sentry, LogRocket, etc.)

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors: `npm run lint`

### Deployment Issues
- Ensure all files are committed to Git
- Check build logs in your deployment platform
- Verify environment variables are set correctly

## Support

For deployment issues, check:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)

