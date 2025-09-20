# Zapboard 2.0

A modern PCB analysis and manufacturing platform built with Next.js, providing intelligent design validation and seamless quote generation for electronics professionals.

## 🚀 Features

- **Smart PCB Analysis**: Upload Gerber files for automated design rule checking and validation
- **Real-time Issue Detection**: Identify trace spacing, drill file issues, and design optimization opportunities
- **Interactive Visualizations**: Preview PCB layouts with detailed board specifications
- **Instant Quote Generation**: Get manufacturing quotes based on your board specifications
- **Multi-layer Support**: Analyze complex multi-layer PCB designs
- **Dark/Light Theme**: Beautiful UI with theme switching support
- **Secure Authentication**: Google OAuth and credentials-based login with NextAuth.js

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3.2 with App Router
- **Authentication**: NextAuth.js with Google OAuth
- **Styling**: Tailwind CSS with custom animations
- **Language**: TypeScript
- **UI Components**: Custom React components with modern design
- **File Processing**: Gerber file analysis and validation

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager
- Google OAuth credentials (for authentication)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zapboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
zapboard/
├── src/
│   ├── app/
│   │   ├── analysis/[id]/     # PCB analysis results page
│   │   ├── api/auth/          # NextAuth.js authentication
│   │   ├── login/             # Login page
│   │   ├── quote/[id]/        # Quote generation page
│   │   ├── upload/            # File upload interface
│   │   └── page.tsx           # Homepage
│   ├── components/            # Reusable UI components
│   └── types/                 # TypeScript type definitions
├── public/                    # Static assets
└── ...config files
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Key Features Breakdown

### PCB Analysis Engine
- Automated Gerber file processing
- Design rule checking (DRC)
- Trace spacing validation
- Missing file detection
- Board specification extraction

### Authentication System
- Google OAuth integration
- Demo credentials (email: demo@zapboard.com, password: password)
- Secure session management
- Protected routes

### User Interface
- Responsive design for all devices
- Smooth animations and transitions
- Loading states and error handling
- Modern gradient backgrounds
- Interactive components

## 🔐 Authentication

The application supports two authentication methods:

1. **Google OAuth**: Sign in with your Google account
2. **Demo Credentials**: 
   - Email: `demo@zapboard.com`
   - Password: `password`

## 🌐 Deployment

### Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

1. Connect your GitHub repository to Vercel
2. Set up environment variables in Vercel dashboard
3. Deploy automatically on every push to main branch

### Other Deployment Options

- **Netlify**: Connect repository and deploy
- **Railway**: Simple deployment with database support
- **DigitalOcean App Platform**: Scalable deployment option

## 📝 Environment Variables

Required environment variables for production:

```env
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-username/zapboard/issues) page
2. Create a new issue with detailed description
3. Contact the development team

## 🔮 Roadmap

- [ ] Real-time collaboration features
- [ ] Advanced PCB design tools
- [ ] Integration with popular EDA software
- [ ] Mobile app development
- [ ] AI-powered design suggestions
- [ ] Manufacturing partner network

---

Built with ❤️ by the Zapboard team using [Next.js](https://nextjs.org)