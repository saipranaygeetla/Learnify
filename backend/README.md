Learnify Backend (Docker + Spring Boot + PostgreSQL)

How to run with Docker (recommended):
1. Make sure Docker Desktop is running.
2. From this folder run:
   docker compose up --build
3. Backend will be available at http://localhost:8080
4. API endpoints examples:
   GET /api/modules
   POST /api/auth/register
   POST /api/auth/login

Default DB credentials (in docker-compose):
  user: postgres
  password: root
  db: learnify_db
