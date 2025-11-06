# Next.js Secure Project

A modern, secure web application built with Next.js 15, featuring authentication, data validation, and security best practices.

## 🚀 Features

- **Secure Authentication**: Multi-provider authentication with NextAuth.js (Google, GitHub, Credentials)
- **Data Protection**: Password hashing with bcrypt, input validation with Zod
- **User Management**: Complete user registration, login, and profile management
- **Role-Based Access Control**: Admin and user roles with protected routes
- **Modern UI**: Built with TailwindCSS and custom components
- **Database Integration**: PostgreSQL with Prisma ORM
- **Security Headers**: Configured security middleware
- **Input Validation**: Server and client-side validation with Zod
- **Testing**: Jest and Testing Library setup

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3
- **React**: React 19
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: TailwindCSS 4.0
- **Validation**: Zod
- **Testing**: Jest, Testing Library
- **Icons**: Lucide React
- **Form Handling**: React Hook Form

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Next.js-Secure-Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables in `.env.local`:
   - Database URL
   - NextAuth configuration
   - OAuth provider credentials
   - Email configuration

4. **Set up the database**
   ```bash
   npm run db:migrate
   npm run db:generate
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/                   # Next.js app router
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # Protected dashboard
│   │   └── posts/             # Posts functionality
│   ├── components/            # Reusable UI components
│   │   └── ui/                # Base UI components
│   ├── lib/                   # Utility functions
│   │   ├── auth.js            # NextAuth configuration
│   │   ├── db.js              # Database connection
│   │   ├── utils.js           # Utility functions
│   │   └── validations.js     # Zod schemas
│   └── middleware.js          # Security middleware
├── __tests__/                 # Test files
└── public/                    # Static assets
```

## 🔐 Security Features

- **Password Security**: Bcrypt hashing with salt rounds
- **Input Validation**: Zod schemas for all forms
- **CSRF Protection**: Built-in NextAuth CSRF protection  
- **Secure Headers**: Security middleware configuration
- **Route Protection**: Middleware-based route protection
- **SQL Injection Prevention**: Prisma ORM parameterized queries
- **XSS Prevention**: React built-in XSS protection

## 🧪 Testing

Run the test suite:

```bash
npm test
npm run test:watch
```

## 📊 Database

The application uses PostgreSQL with Prisma ORM. Key models:

- **User**: User accounts with authentication
- **Post**: User-generated content
- **Account**: OAuth account linking
- **Session**: User sessions

## 🔧 API Routes

- `POST /api/auth/register` - User registration
- `GET/POST /api/posts` - Posts CRUD operations
- `/api/auth/[...nextauth]` - NextAuth endpoints

## 🎨 UI Components

Built with a custom design system using TailwindCSS:

- Button variants and sizes
- Form components (Input, Label)
- Card layouts
- Responsive navigation
- Loading states

## 🚀 Deployment

### Environment Variables

Set up the following environment variables in production:

```env
DATABASE_URL=your-production-database-url
NEXTAUTH_URL=your-production-url
NEXTAUTH_SECRET=your-production-secret
# OAuth credentials
# Email configuration
```

### Build and Deploy

```bash
npm run build
npm start
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email [your-email] or open an issue on GitHub.
