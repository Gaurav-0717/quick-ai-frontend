# QuickAI Frontend

QuickAI is an AI-powered content generation platform that helps users create blogs, articles, and other AI-generated content through an intuitive web interface.

## Live Demo

🌐 Live Application: https://quick-ai-frontend-n17ovili9-gaurav-0717s-projects.vercel.app/

## Features

- AI-powered content generation
- Blog creation and management
- User authentication with Clerk
- Responsive UI
- Cloudinary-powered media uploads
- Modern React-based architecture
- Secure API integration with backend services

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Clerk Authentication
- Axios

### Deployment
- Vercel

## Project Structure

```text
src/
├── assets/
├── components/
├── pages/
├── context/
├── services/
├── App.jsx
├── main.jsx
└── index.css
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=https://quick-ai-backend-i0o5.onrender.com
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

## Installation

Clone the repository:

```bash
git clone <your-frontend-repository-url>
```

Navigate into the project:

```bash
cd quick-ai-frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Backend Integration

The frontend communicates with the backend API hosted on Render:

```text
https://quick-ai-backend-i0o5.onrender.com
```

Ensure the API URL is configured correctly in your environment variables.

## Authentication

Authentication is handled using Clerk.

Features include:

- User Sign Up
- User Sign In
- Protected Routes
- Session Management

## Deployment

This project is deployed on Vercel.

Production URL:

https://quick-ai-frontend-n17ovili9-gaurav-0717s-projects.vercel.app/

## Future Improvements

- AI chat assistant
- Content history
- User dashboard analytics
- Streaming AI responses
- Advanced prompt templates

## License

This project is licensed under the MIT License.
