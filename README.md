# Gaurav Mishra - Portfolio Website

A modern, responsive portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Inspired by Brittany Chiang's portfolio with a dark theme and teal accents
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Built with Framer Motion for delightful user experience
- **Performance Optimized**: Static site generation with Next.js for fast loading
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Type Safe**: Built with TypeScript for better development experience

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 📦 Installation

1. **Install Dependencies**:
```bash
npm install
```

2. **Run Development Server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

For production deployment:
```bash
vercel --prod
```

### Alternative: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel will automatically detect Next.js and deploy

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── About.tsx             # About section
│   ├── Contact.tsx           # Contact section
│   ├── Experience.tsx        # Work experience
│   ├── Hero.tsx              # Hero/landing section
│   ├── Navigation.tsx        # Navigation bar
│   └── Projects.tsx          # Projects showcase
├── public/
│   └── Gaurav_Mishra_Resume.pdf  # Resume (add this)
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## ✏️ Customization

### Update Resume

Place your resume PDF in the `public` folder as `Gaurav_Mishra_Resume.pdf`.

### Update Projects

Edit `components/Projects.tsx` to add/modify projects. Each project has:
- Title
- Description
- Technologies
- GitHub link (optional)
- Demo link (optional)

### Update Experience

Edit `components/Experience.tsx` to add/modify work experience.

### Update About

Edit `components/About.tsx` to update your bio and skills.

### Color Scheme

Colors are defined in `tailwind.config.js`:
- **navy**: `#0a192f` (background)
- **teal**: `#64ffda` (accent)
- **slate**: `#8892b0` (text)

## 📝 Content Updates

All content is in the component files. Update these sections:

1. **Hero** (`components/Hero.tsx`): Your intro and tagline
2. **About** (`components/About.tsx`): Your story and skills
3. **Experience** (`components/Experience.tsx`): Work history
4. **Projects** (`components/Projects.tsx`): Portfolio projects
5. **Contact** (`components/Contact.tsx`): Contact info

## 🔗 Links

Update these in respective components:
- Email: `mishra.gaurav5490@gmail.com`
- GitHub: `https://github.com/mishragaurav01`
- LinkedIn: `https://www.linkedin.com/in/gaurav-mishra01/`
- LeetCode: `https://leetcode.com/u/gauravmishra001/`

## 📱 Social Links

Social links appear in:
- Hero section
- Contact section

Update URLs in both components to match your profiles.

## 🎨 Design Credits

Design inspired by [Brittany Chiang](https://brittanychiang.com/)

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Gaurav Mishra
