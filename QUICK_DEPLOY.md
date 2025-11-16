# Quick Deploy Guide - KK Cinemas

Your website is ready to deploy! Here are the easiest options:

## 🚀 Option 1: Deploy via Vercel Dashboard (Easiest - No CLI needed)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login (free account)

2. **Click "Add New Project"**

3. **Import your project:**
   - If you have GitHub/GitLab: Connect your repository and import
   - If not: Use Vercel CLI (see Option 2 below) or drag & drop your project folder

4. **Vercel will auto-detect Next.js** - just click "Deploy"

5. **Your site will be live in ~2 minutes!** 🎉

## 🚀 Option 2: Deploy via Vercel CLI (Already installed)

Run these commands in your terminal:

```bash
cd "/Users/vigneshkrishna/Documents/KK Cinemas "

# Login to Vercel (first time only)
npx vercel login

# Deploy to preview
npx vercel

# Deploy to production
npx vercel --prod
```

Or use the npm scripts:
```bash
npm run deploy        # Preview deployment
npm run deploy:prod   # Production deployment
```

## 📋 What Happens Next?

1. Vercel will build your Next.js app
2. You'll get a live URL like: `https://kk-cinemas-xyz.vercel.app`
3. Every time you push to Git, Vercel auto-deploys (if connected to Git)

## ✅ Pre-Deployment Checklist

- ✅ Build tested successfully
- ✅ Git repository initialized
- ✅ Vercel CLI installed locally
- ✅ All files committed

## 🔗 After Deployment

Your website will be accessible at:
- Preview: `https://your-project-git-main.vercel.app`
- Production: `https://your-project.vercel.app`

## 💡 Pro Tips

1. **Custom Domain**: Add your domain in Vercel project settings
2. **Environment Variables**: Add any API keys in Vercel dashboard if needed
3. **Auto-Deploy**: Connect GitHub for automatic deployments on every push

## 🆘 Need Help?

- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions
- Vercel Docs: https://vercel.com/docs
- Support: https://vercel.com/support

---

**Ready to go live? Run `npx vercel` now!** 🚀

