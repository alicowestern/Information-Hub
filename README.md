# Information Hub

A centralized frontend platform that curates and organizes high-quality learning resources (articles, videos, courses, tools) for students and developers.

## 🎯 Project Overview

Information Hub is a **frontend-only** application built with React. It provides a clean, modern interface for discovering learning resources across various categories like Programming, AI, Cloud Computing, and Cybersecurity.

## 🚀 Tech Stack

- **React 18** - UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript/JSX** - Programming language

## 📁 Project Structure

```
Information Hub/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── Footer.jsx     # Site footer
│   │   ├── Button.jsx     # Reusable button component
│   │   ├── ResourceCard.jsx    # Resource display card
│   │   └── CategoryCard.jsx    # Category display card
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Homepage with hero, categories, featured
│   │   ├── Resources.jsx  # Resources listing with filters
│   │   ├── ResourceDetails.jsx # Individual resource details
│   │   ├── About.jsx      # About page
│   │   └── Contact.jsx    # Contact form page
│   ├── data/              # Mock data
│   │   └── mockData.js    # Categories and resources data
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles and Tailwind imports
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── postcss.config.js      # PostCSS configuration
```

## 🎨 Key Components

### Reusable Components

1. **Header** (`components/Header.jsx`)
   - Responsive navigation bar
   - Active route highlighting
   - Mobile-friendly menu

2. **Footer** (`components/Footer.jsx`)
   - Site links and category quick access
   - Consistent branding

3. **Button** (`components/Button.jsx`)
   - Multiple variants (primary, secondary, outline, danger)
   - Different sizes (sm, md, lg)
   - Supports both button and anchor tags

4. **ResourceCard** (`components/ResourceCard.jsx`)
   - Displays resource information
   - Category badges and featured tags
   - Links to resource details

5. **CategoryCard** (`components/CategoryCard.jsx`)
   - Visual category representation
   - Hover effects and animations
   - Links to filtered resources

### Pages

1. **Home** (`pages/Home.jsx`)
   - Hero section with call-to-action
   - Category grid
   - Featured resources showcase

2. **Resources** (`pages/Resources.jsx`)
   - Search functionality (frontend filtering)
   - Category filtering
   - Resource grid display
   - Results count

3. **Resource Details** (`pages/ResourceDetails.jsx`)
   - Full resource information
   - External link to official source
   - Related resources suggestions

4. **About** (`pages/About.jsx`)
   - Platform purpose and mission
   - Target audience information
   - Features overview

5. **Contact** (`pages/Contact.jsx`)
   - Static contact form (no backend submission)
   - Form validation
   - Success state simulation

## 📊 Mock Data

All data is stored in `src/data/mockData.js`:

- **Categories**: 6 categories (Programming, AI, Cloud, Cybersecurity, Web Dev, Mobile)
- **Resources**: 12 sample resources with complete metadata
- Easy to extend with more categories and resources

## 🛠️ Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## ✨ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Client-side routing with React Router
- ✅ Search and filter functionality (frontend-only)
- ✅ Category-based organization
- ✅ Featured resources highlighting
- ✅ Clean, modern UI with Tailwind CSS
- ✅ Reusable component architecture
- ✅ Mock data for all resources
- ✅ No backend required

## 🎯 Design Principles

- **Student-friendly**: Clean, approachable design
- **Modern UI**: Contemporary styling with gradients and shadows
- **Responsive**: Works seamlessly on all device sizes
- **Accessible**: Semantic HTML and proper contrast
- **Performance**: Fast loading with Vite

## 📝 Notes

- This is a **frontend-only** application
- No authentication or user tracking
- All data is static/mocked
- Contact form does not actually submit (demo only)
- All external links open in new tabs

## 🔮 Future Enhancements (Not Implemented)

- Backend API integration
- User authentication
- Favorite/bookmark resources
- User reviews and ratings
- Resource recommendations
- Admin panel for content management

## 📄 License

This project is for educational purposes.

---

Built with ❤️ for students and developers

