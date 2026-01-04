# Modern Portfolio Website

A sleek, modern portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Inspired by contemporary design trends with smooth animations and responsive layouts.

## 🚀 Features

- ⚡ **Next.js 15** with App Router
- 🎨 **Tailwind CSS** for styling
- 📱 **Fully Responsive** design
- ✨ **Smooth Animations** and transitions
- 🎯 **Sections:**
  - Hero with animated gradients
  - Expertise showcase
  - Project portfolio
  - Professional experience with accordion
  - Contact with testimonials
- 🌈 **Modern UI** with gradient effects
- 🎭 **Dark theme** optimized
- ♿ **Accessible** components

## 📦 Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization Guide

### Update Your Information

Edit `app/page.tsx` and replace placeholder content:

#### Hero Section
```tsx
<h1>Your Name</h1>
<h2>Your Title/Role</h2>
```

#### Expertise Section
Modify the expertise array with your skills:
```tsx
{
  title: 'Your Expertise',
  icon: '💻',
  description: 'Your description',
  skills: ['Skill 1', 'Skill 2'],
  color: 'from-blue-500 to-cyan-500'
}
```

#### Projects Section
Update project information in the projects grid

#### Experience Section
Replace with your work history

#### Contact Section
- Update email: `your.email@example.com`
- Update social links (GitHub, LinkedIn, etc.)
- Modify testimonials

### Styling Customization

#### Colors
Edit `tailwind.config.ts` to change color scheme:
```ts
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    },
  },
}
```

#### Fonts
Modify fonts in `app/layout.tsx`:
```tsx
import { YourFont } from "next/font/google";
```

#### Animations
Adjust animations in `app/globals.css`

## 📁 Project Structure

```
Portfolio/
├── app/
│   ├── layout.tsx      # Root layout with navigation
│   ├── page.tsx        # Main page with all sections
│   └── globals.css     # Global styles and animations
├── public/             # Static assets (add your images here)
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies
```

## 🔧 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
Build the project and deploy the `.next` folder:
```bash
npm run build
```

## 📝 To-Do

- [ ] Add your personal information
- [ ] Upload project images to `/public`
- [ ] Update social media links
- [ ] Add real testimonials
- [ ] Customize color scheme
- [ ] Add your resume/CV link
- [ ] Set up contact form (optional)
- [ ] Add Google Analytics (optional)

## 🎯 Tips

1. **Images:** Add your project screenshots to `/public/images/`
2. **SEO:** Update metadata in `app/layout.tsx`
3. **Icons:** Consider using `lucide-react` or `react-icons`
4. **Forms:** Add `react-hook-form` for contact forms
5. **Analytics:** Integrate Google Analytics or Vercel Analytics

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌟 Enhancement Ideas

- Add blog section
- Integrate CMS (Contentful, Sanity)
- Add dark/light theme toggle
- Implement contact form with email service
- Add loading animations
- Create project detail pages
- Add resume download button

## 🤝 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## 📄 License

MIT License - feel free to use this template for your own portfolio!

---

**Ready to customize?** Start by updating the content in `app/page.tsx` with your information! 🎉
