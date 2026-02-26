# 🚀 DEPLOYMENT GUIDE FOR ANTIGRAVITY CLAUDE

## Quick Start (Copy & Run These Commands)

### Step 1: Navigate to Portfolio Directory
```bash
cd /path/to/portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Test Locally (Optional)
```bash
npm run dev
```
Open http://localhost:3000 to test

### Step 4: Deploy to Vercel

**Option A: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login (opens browser)
vercel login

# Deploy (follow prompts)
vercel

# For production
vercel --prod
```

**Option B: Deploy via GitHub**
1. Initialize git repo:
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

2. Push to GitHub:
```bash
# Create repo on GitHub first, then:
git remote add origin https://github.com/mishragaurav01/portfolio.git
git branch -M main
git push -u origin main
```

3. Import to Vercel:
- Go to vercel.com
- Click "Add New Project"
- Import from GitHub
- Deploy!

## 📝 Before Deployment Checklist

1. ✅ Add resume PDF to `public/` folder as `Gaurav_Mishra_Resume.pdf`
2. ✅ Verify all links work (GitHub, LinkedIn, LeetCode)
3. ✅ Test locally with `npm run dev`
4. ✅ Check mobile responsiveness

## 🔗 After Deployment

Your site will be live at:
- `https://your-project.vercel.app`

### Custom Domain (Optional)
1. Buy domain (gauravmishra.dev recommended)
2. In Vercel dashboard → Settings → Domains
3. Add custom domain
4. Update DNS records

## 🛠️ Common Issues

**Issue**: `npm install` fails
**Fix**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

**Issue**: Build fails
**Fix**: Check Next.js version compatibility
```bash
npm install next@14.2.3 --save-exact
```

**Issue**: Vercel CLI not found
**Fix**:
```bash
npm install -g vercel
# or
npx vercel
```

## 📦 Project Files

All files are in `/home/claude/portfolio/`:
```
portfolio/
├── app/                    # Next.js app directory
├── components/             # React components
├── public/                 # Static files (add resume here)
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind config
├── tsconfig.json           # TypeScript config
└── next.config.js          # Next.js config
```

## ✨ Live URL

After deployment, share:
- Portfolio: https://your-site.vercel.app
- GitHub: https://github.com/mishragaurav01
- Resume: Download from site

## 🎉 You're Done!

Portfolio is live and ready to share with recruiters!

Next steps:
1. Update LinkedIn with portfolio link
2. Add portfolio to resume
3. Share on Twitter/LinkedIn
4. Start applying! 💪
