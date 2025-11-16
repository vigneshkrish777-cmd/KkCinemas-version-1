# Upload to GitHub - Step by Step Guide

## Method 1: Using GitHub Website (Easiest)

### Step 1: Create a New Repository on GitHub

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name**: `kk-cinemas` (or any name you prefer)
   - **Description**: "Theatre booking website for KK Cinemas"
   - **Visibility**: Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have files)
4. Click **"Create repository"**

### Step 2: Connect and Push Your Code

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
cd "/Users/vigneshkrishna/Documents/KK Cinemas "

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/kk-cinemas.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

## Method 2: Using GitHub CLI (gh)

If you have GitHub CLI installed:

```bash
# Login to GitHub
gh auth login

# Create repository and push
gh repo create kk-cinemas --public --source=. --remote=origin --push
```

## Method 3: Manual Upload via GitHub Website

1. Create a new repository on GitHub (without initializing)
2. Go to your repository page
3. Click "uploading an existing file"
4. Drag and drop your project folder
5. Commit the files

## After Uploading

Once your code is on GitHub:

1. **Deploy to Vercel**: 
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-deploy on every push!

2. **Share your code**: Others can now clone and contribute

3. **Version control**: All your changes are tracked

## Troubleshooting

### If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/kk-cinemas.git
```

### If you need to update your Git config:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### If you get authentication errors:
- Use a Personal Access Token instead of password
- Or use SSH keys for authentication

## Next Steps After Upload

1. ✅ Code is on GitHub
2. ✅ Connect to Vercel for auto-deployment
3. ✅ Share your repository link
4. ✅ Start collaborating!

---

**Need help?** Check GitHub's official guide: https://docs.github.com/en/get-started/quickstart/create-a-repo

