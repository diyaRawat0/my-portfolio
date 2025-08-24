# Developer Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features a dark theme with glassmorphism effects, smooth animations, and mobile-first responsive design.

## 🚀 Features

- **Modern Design**: Dark theme with glassmorphism effects and gradient accents
- **Responsive Layout**: Mobile-first design that works perfectly on all devices
- **Smooth Animations**: CSS animations and transitions throughout the interface
- **Interactive Elements**: Hover effects, smooth scrolling, and animated skill bars
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Performance Focused**: Built with Vite for fast development and building

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Fonts**: Inter (Google Fonts)

## 🎨 Design System

- **Primary Color**: Bright cyan (200 100% 50%)
- **Background**: Very dark blue (220 25% 6%)
- **Accent Colors**: Teal/cyan variations
- **Typography**: Inter font family
- **Effects**: Glassmorphism, gradients, and custom shadows

## 📱 Sections

1. **Navigation**: Fixed header with backdrop blur and mobile menu
2. **Hero**: Full viewport height with gradient text and CTA buttons
3. **About**: Personal introduction with animated skill progress bars
4. **Projects**: Grid layout of project cards with hover effects
5. **Contact**: Contact form and social media links

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.tsx  # Navigation bar component
│   ├── Hero.tsx        # Hero section component
│   ├── About.tsx       # About section component
│   ├── Projects.tsx    # Projects grid component
│   └── Contact.tsx     # Contact form component
├── pages/              # Page components
│   ├── Index.tsx       # Main portfolio page
│   └── NotFound.tsx    # 404 error page
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🎯 Customization

### Colors
Update the color scheme in `tailwind.config.js` and `src/index.css` to match your brand.

### Content
- Update personal information in the About component
- Add your projects to the Projects component
- Modify contact details in the Contact component
- Update meta tags in `index.html`

### Styling
- Modify component classes in the component files
- Update global styles in `src/index.css`
- Customize animations in `tailwind.config.js`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (default)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌟 Performance Features

- Lazy loading for images
- Optimized CSS with Tailwind
- Minimal dependencies
- Efficient component structure
- Smooth scrolling and animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
