# 🚀 Micro-Frontend Architecture Demo

A comprehensive implementation of micro-frontend architecture using modern web technologies, demonstrating different rendering strategies and integration patterns.

## 🏗️ Architecture Overview

This project showcases a **production-ready micro-frontend architecture** with:

- **Shell Application** - Orchestrates and composes all micro-frontends
- **Marketing MFE** - Server-Side Rendering (SSR)
- **Reports MFE** - Incremental Static Regeneration (ISR/SSG)
- **Dashboard MFE** - Client-Side Rendering (CSR)

## 🔧 Tech Stack

| MFE | Technology | Rendering Strategy | Port |
|-----|------------|-------------------|------|
| Shell | Next.js 15 | CSR | 3000 |
| Marketing | Next.js 15 | SSR | 3001 |
| Reports | Next.js 15 | ISR/SSG | 3002 |
| Dashboard | Vite + React | CSR | 5173 |

## ✨ Key Features

- **🎨 Beautiful UI** - Modern design with Tailwind CSS
- **🔄 Dynamic Navigation** - Seamless switching between MFEs
- **🛡️ Isolation** - Complete isolation between micro-frontends
- **📱 Responsive** - Mobile-friendly design
- **⚡ Fast** - Optimized build and runtime performance
- **🚀 Production Ready** - Following MFE best practices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MFE-architecture
   ```

2. **Install dependencies for each MFE**
   ```bash
   # Marketing MFE
   cd marketing-mfe && npm install && cd ..
   
   # Reports MFE  
   cd reports-mfe && npm install && cd ..
   
   # Dashboard MFE
   cd dashboard-mfe && npm install && cd ..
   
   # Shell
   cd shell && npm install && cd ..
   ```

3. **Start all applications** (requires 4 terminal windows)
   ```bash
   # Terminal 1: Marketing MFE
   cd marketing-mfe && npm run dev
   
   # Terminal 2: Reports MFE
   cd reports-mfe && npm run dev
   
   # Terminal 3: Dashboard MFE  
   cd dashboard-mfe && npm run dev
   
   # Terminal 4: Shell
   cd shell && npm run dev
   ```

4. **Open the application**
   - Navigate to http://localhost:3000
   - Use the navigation buttons to switch between MFEs

## 📁 Project Structure

```
MFE-architecture/
├── dashboard-mfe/          # Vite React app (CSR)
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── marketing-mfe/          # Next.js app (SSR)
│   ├── src/
│   ├── package.json
│   └── next.config.js
├── reports-mfe/            # Next.js app (ISR/SSG)
│   ├── src/
│   ├── package.json
│   └── next.config.js
├── shell/                  # Next.js orchestrator
│   ├── src/
│   ├── package.json
│   └── next.config.js
├── .gitignore
└── README.md
```

## 🎯 Integration Pattern

This implementation uses **iframe integration** for micro-frontend composition:

### Why Iframe Integration?
- ✅ **Complete Isolation** - CSS, JavaScript, and state isolation
- ✅ **Technology Independence** - Each MFE can use any framework
- ✅ **Simple Deployment** - Independent deployment strategies
- ✅ **Error Boundary** - Failures in one MFE don't affect others
- ✅ **Security** - Natural sandboxing between applications

## 🔄 Alternative Integration Patterns

While this demo uses iframes, the architecture supports:
- **Module Federation** (Webpack 5)
- **Web Components**
- **Single-SPA**
- **Server-Side Composition**

## 🚀 Deployment

Each micro-frontend can be deployed independently:

### Individual MFE Deployment
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Deployment Platforms
- **Vercel** - Recommended for Next.js apps
- **Netlify** - Great for static/SSG content
- **AWS/Azure/GCP** - Enterprise solutions
- **Docker** - Containerized deployment

## 🎨 UI Features

- **Gradient Background** - Modern visual appeal
- **Color-coded Navigation** - Easy MFE identification
- **Smooth Animations** - Professional user experience
- **Responsive Design** - Works on all devices
- **Icon Integration** - Visual cues for different MFEs

## 🔧 Development

### Available Scripts
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint checking
```

### Adding New MFEs
1. Create new directory
2. Initialize with chosen framework
3. Add to shell navigation
4. Update documentation

## 📚 Learning Resources

- [Micro-Frontend Architecture](https://micro-frontends.org/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by micro-frontend best practices
- Designed for educational and production use

---

**🎯 Perfect for learning micro-frontend architecture patterns and modern web development!**
