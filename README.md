# NextAuth.js with Auth0

Modern authentication system built with Next.js 14+, NextAuth.js, and Auth0.

## 🚀 Features

- **Secure Authentication**: Auth0 integration with JWT tokens
- **Role-Based Access Control**: Admin and user role management
- **Modern UI/UX**: Beautiful, responsive design with TailwindCSS
- **TypeScript Support**: Full type safety
- **Docker Support**: Containerized deployment
- **SOLID Principles**: Clean, maintainable code architecture
- **12-Factor App**: Production-ready configuration

## 📋 Requirements

- Node.js 18+
- npm or yarn
- Auth0 account

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-auth
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your Auth0 credentials in `.env.local`:
   ```env
   AUTH0_CLIENT_ID=your-client-id
   AUTH0_CLIENT_SECRET=your-client-secret
   AUTH0_ISSUER_BASE_URL=https://your-domain.auth0.com
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests for CI
npm run test:ci
```

### Test Coverage
- **Unit Tests**: Component and hook testing
- **Integration Tests**: Authentication flow testing
- **Coverage Threshold**: 80% minimum coverage
- **Test Files**: 
  - `src/components/ui/*.test.tsx`
  - `src/hooks/*.test.ts`
  - `src/app/*/page.test.tsx`
  - `src/__tests__/integration/*.test.tsx`

### Test Structure
```
src/
├── components/ui/
│   ├── LoadingSpinner.test.tsx
│   └── UserInfo.test.tsx
├── hooks/
│   └── useAuth.test.ts
├── app/
│   ├── dashboard/page.test.tsx
│   └── auth/signin/page.test.tsx
└── __tests__/integration/
    └── auth-flow.test.tsx
```

## 🐳 Docker

### Build and Run
```bash
# Build Docker image
npm run docker:build

# Run with Docker
npm run docker:run

# Run with Docker Compose
npm run docker:compose
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   └── api/               # API routes
├── components/            # Reusable components
│   ├── ui/               # UI components
│   └── providers/        # Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── types/                # TypeScript definitions
└── __tests__/           # Integration tests
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript check

### Code Quality
- **ESLint**: Code linting
- **TypeScript**: Type checking
- **Prettier**: Code formatting
- **SOLID Principles**: Clean architecture

## 🚀 Deployment

### Environment Variables
Make sure to set all required environment variables in production:

```env
AUTH0_CLIENT_ID=your-production-client-id
AUTH0_CLIENT_SECRET=your-production-client-secret
AUTH0_ISSUER_BASE_URL=https://your-domain.auth0.com
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://your-domain.com
```

### Docker Deployment
```bash
# Build production image
docker build -t next-auth-app .

# Run container
docker run -p 3000:3000 next-auth-app
```

## 📊 Features Overview

### Authentication Flow
1. User visits sign-in page
2. Clicks "Sign in with Auth0"
3. Redirected to Auth0 login
4. After successful authentication, redirected to dashboard
5. Role-based access control applied

### Role Management
- **User Role**: Access to dashboard and basic features
- **Admin Role**: Access to admin panel and system management

### Security Features
- JWT token-based sessions
- Secure logout with Auth0
- Protected routes with middleware
- Environment variable configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.
