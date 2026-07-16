# Incipere NGO

A multi-language, responsive website for the Incipere NGO built with React and React Router.

## Features

- **Multi-Language Support** - Built with i18n for multiple language support
- **Client-Side Routing** - Uses HashRouter for seamless navigation without server rewrites
- **Responsive Design** - Mobile-friendly layout
- **GitHub Pages Ready** - Pre-configured for deployment to GitHub Pages

## Pages

- **Home** - Landing page
- **About** - Organization information
- **Programs** - NGO programs and initiatives
- **Get Involved** - Volunteer and participation opportunities
- **Events** - Upcoming and past events
- **Contact** - Contact information and form
- **Donate** - Donation page

## Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Development

The app runs on [http://localhost:3000](http://localhost:3000) in development mode. It will automatically reload when you make changes.

## Deployment

### GitHub Pages Deployment

This project is configured for deployment to GitHub Pages using `gh-pages`.

#### One-Time Setup

1. **Create a GitHub Repository**
   ```bash
   cd incipere-ngo
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/incipere-ngo.git
   git push -u origin main
   ```

2. **Update the Homepage URL**
   
   Open `package.json` and update the `homepage` field with your GitHub username:
   ```json
   "homepage": "https://<YOUR_GITHUB_USERNAME>.github.io/incipere-ngo"
   ```
   
   > **Note:** If your repo name is `<username>.github.io`, use `https://<username>.github.io` instead.

#### Deploy

Run the deploy command from the project directory:

```bash
npm run deploy
```

This will:
1. Build the project (`npm run build`)
2. Deploy the build folder to the `gh-pages` branch
3. Make your site live at `https://<YOUR_GITHUB_USERNAME>.github.io/incipere-ngo`

## Project Structure

```
src/
├── components/         # Reusable React components
├── pages/             # Page components for each route
├── i18n/              # Internationalization (language context & translations)
├── App.js             # Main App component with routing
├── App.css            # Global styles
└── index.js           # Entry point
```

## Technologies

- React 19.2
- React Router 7.15
- React Scripts 5.0
- Testing Library
- gh-pages (deployment)

## Build Status

✅ Project is ready for deployment
- Build folder already generated
- Dependencies configured
- GitHub Pages setup complete

## License

See LICENSE file for details.
