# AI Job Market Analyzer

A comprehensive full-stack application that helps job seekers analyze resumes, match jobs, and gain insights into the job market. Features intelligent resume analysis, job matching recommendations, market trend insights, and an admin dashboard for system management.

## Features

### For Job Seekers
- **Resume Analysis**: Upload your resume (TXT/PDF) to extract skills and competencies
- **Job Matching**: Match your profile against current job market demands
- **Market Insights**: View trending skills and job market analytics
- **Recommendations**: Get personalized career recommendations based on market trends
- **Secure Dashboard**: Access your analysis history and personal data

### For Administrators
- **Admin Panel**: Manage users and monitor system activity
- **User Management**: View all registered users and system statistics
- **System Analytics**: Track total resumes analyzed, job matches, and market insights

## Technology Stack

- **Frontend**: Next.js 13, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL database, Edge Functions)
- **Authentication**: Supabase Auth with email/password
- **APIs**: AI-powered analysis functions for resume processing and job matching

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Supabase account and project
- Environment variables configured

### Installation

1. Install dependencies
```bash
npm install
```

2. Configure environment variables
Create a `.env` file in the project root with your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## Usage

### Creating an Account
1. Navigate to the Sign Up page
2. Enter your email and password
3. Click "Create Account" to register

### Logging In
1. Go to the Login page
2. Enter your credentials
3. Click "Sign In"

### Analyzing Your Resume
1. Login to your account
2. Click the "Resume Analysis" tile on the home page
3. Upload a resume file (TXT or PDF) or paste text directly
4. View extracted skills and competencies

### Exploring Job Matches
1. Click the "Job Matching" tile
2. View jobs that match your skills and experience
3. Get match scores and recommendations

### Viewing Market Insights
1. Click the "Market Insights" tile
2. Explore trending skills and market demand
3. View skill categories and demand metrics

### Getting Recommendations
1. Click the "Recommendations" tile
2. Receive personalized career suggestions
3. Identify high-demand skills to learn

### Admin Access
1. Login with admin account
2. Navigate to `/admin` to access the admin panel
3. View system statistics and manage users
4. Monitor app usage and user activity

## File Structure

```
├── app/
│   ├── layout.tsx           # Root layout with Toaster
│   ├── page.tsx             # Home page with feature tiles
│   ├── admin/               # Admin panel routes
│   ├── analyzer/            # Resume analysis page
│   ├── auth/                # Authentication pages
│   │   ├── login/           # Login page
│   │   └── signup/          # Signup page
│   ├── dashboard/           # User dashboard
│   ├── globals.css          # Global styles
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── [other components]
├── lib/
│   ├── auth-context.tsx     # Authentication context provider
│   ├── supabase.ts          # Supabase client initialization
│   └── utils.ts             # Utility functions
├── hooks/
│   └── use-toast.ts         # Toast notification hook
├── supabase/
│   ├── migrations/          # Database migrations
│   └── functions/           # Edge functions for AI analysis
├── public/                  # Static assets
└── [config files]
```

## Database Schema

### Users
- Managed by Supabase Auth
- Stores user authentication and profile data

### Resumes
- `id`: Unique identifier
- `user_id`: Associated user
- `filename`: Original filename
- `content`: Resume text content
- `extracted_skills`: Array of skills extracted from resume
- `created_at`: Upload timestamp

### Job Descriptions
- `id`: Unique identifier
- `user_id`: Associated user
- `title`: Job title
- `content`: Job description text
- `required_skills`: Array of required skills
- `created_at`: Creation timestamp

### Market Data
- `id`: Unique identifier
- `skill`: Skill name
- `demand_score`: Market demand (1-100)
- `category`: Skill category
- `updated_at`: Last update timestamp

## API Endpoints

### Edge Functions

#### `/functions/v1/analyze-resume`
Analyzes resume content and extracts skills.
- **Method**: POST
- **Body**: `{ "resume_text": string }`
- **Response**: `{ "skills": string[] }`

#### `/functions/v1/analyze-job-match`
Matches user profile against job descriptions.
- **Method**: POST
- **Body**: `{ "user_skills": string[], "job_description": string }`
- **Response**: `{ "match_score": number, "missing_skills": string[] }`

## Authentication

The app uses Supabase Auth with email/password authentication. All sensitive routes require authentication and use Row Level Security (RLS) policies to ensure users can only access their own data.

### Protected Routes
- `/dashboard` - User dashboard (requires authentication)
- `/analyzer` - Resume analyzer (requires authentication)
- `/admin` - Admin panel (requires admin role)

## Security Features

- **Row Level Security**: Database policies ensure users can only access their own data
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Passwords are securely hashed by Supabase Auth
- **Protected API Routes**: Edge functions verify JWT tokens
- **Admin Role Management**: Only admin users can access the admin panel

## Deployment

### Deploy to Netlify
This project is configured for Netlify deployment with Next.js support.

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set environment variables in Netlify dashboard
4. Deploy

### Deploy to Vercel
1. Push to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Vercel auto-deploys on push

## Environment Variables

Required environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=         # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=    # Supabase anonymous key
```

Optional:
```
NEXT_PUBLIC_APP_URL=              # App URL for redirects
```

## Troubleshooting

### "Cannot read property of undefined" errors
Ensure all environment variables are set correctly in `.env` file.

### Authentication not working
1. Check Supabase credentials in `.env`
2. Verify Supabase project is active
3. Check browser console for detailed errors

### Resume upload fails
1. Ensure file is TXT or PDF format
2. Check file size is reasonable
3. Verify you're logged in

### Admin panel not accessible
1. Verify your user account has admin role in Supabase
2. Check RLS policies allow admin access
3. Clear browser cache and login again

## Contributing

Contributions are welcome! Please follow these steps:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and feature requests, please open an issue in the repository or contact the development team.

## Roadmap

- [ ] Social login (Google, GitHub)
- [ ] Resume template suggestions
- [ ] Interview preparation guides
- [ ] Salary range insights by skill
- [ ] Custom job alerts
- [ ] Team/company profiles
- [ ] Export analysis reports

---

Built with ❤️ for job seekers and career growth.
