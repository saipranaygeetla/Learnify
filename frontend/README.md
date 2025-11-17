Learnify Frontend (Dark Gradient)
- Run locally:
  npm install
  npm run dev
- Build & run with Docker:
  docker build -t learnify-frontend .
  docker run -p 5173:80 learnify-frontend
Environment:
- Frontend expects backend at http://localhost:8080/api by default (VITE_API_BASE_URL)
Demo:
- Use Login -> "Login as Demo" to auto-fill demo@learnify.com / demo123
