npm run dev to start
# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.

created project using npx create-react-router@latest (https://react.dev/learn/creating-a-react-app)

Pronblem - unstructured management of offline and online orders
Trying to build a website for burger selling shop to manage online orders

React.js 
React Router
React Icons

Task 2
Home page (welcome)

```jsx
<div className="welcome">
  <Header />
  <main>Main</main>
  <Footer />
</div>
```

css
body {
box-sizing: border-box;
}
.welcome {
display: flex;
flex-direction: column;
height: 100vh;
margin: 0;
}
main {
flex: 1;
}



TODO:
sticky header
css tokens
navlink styling
Intersection_Observer_API for auto select side menu on scroll https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
about styles in differeny screens
navigation not working in small screen
download mobile css when needed