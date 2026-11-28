[![CI/CD Pipeline](https://github.com/VinothiniMuthu-08/docker-web-app/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/VinothiniMuthu-08/docker-web-app/actions/workflows/ci-cd.yml)
# Docker Web Application

A Node.js web application containerized using Docker with PostgreSQL database integration.

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose

## Features
- Multi-stage Docker build
- Lightweight Alpine Linux image
- Non-root container user
- PostgreSQL database integration
- Container health checks
- Persistent database storage using Docker volumes

## Run the Application

Build and start the containers:

```bash
docker compose up --build -d
```

Check container status:

```bash
docker compose ps
```

Stop containers:

```bash
docker compose down
```

## Application Endpoints

- `/` – Home page
- `/health` – Application health check
- `/db` – PostgreSQL connection test

Open in browser:

- http://localhost:3000
- http://localhost:3000/health
- http://localhost:3000/db

## Database Persistence

PostgreSQL data is stored in a named Docker volume called `postgres_data`.

Database persistence was tested by stopping and recreating containers without deleting the volume. The test record remained available.

## Docker Image

Image name: `docker-web-app:v1`

Base image: `node:22-alpine`

The final image size is approximately 62.2 MB.