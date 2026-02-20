# Netlify Deployment Configuration

This project is built using Vite and Express. For Netlify deployment, you should deploy it as a static site (frontend) or use Netlify Functions for the backend.

## Recommended: Netlify + Replit Deployment
For the best experience, we recommend using Replit's built-in publishing. However, if you must use Netlify:

1. **Build Command:** `npm run build`
2. **Publish Directory:** `dist/public`

## Environment Variables
Ensure you set any required environment variables in the Netlify dashboard.

## Redirects
Create a `_redirects` file in your public folder to handle SPA routing:
`/* /index.html 200`
