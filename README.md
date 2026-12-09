# Docker Web Application – Cloud DevOps Capstone

[![CI/CD Pipeline](https://github.com/VinothiniMuthu-08/docker-web-app/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/VinothiniMuthu-08/docker-web-app/actions/workflows/ci-cd.yml)

A containerized Node.js web application with PostgreSQL integration, cloud deployment, automated CI/CD, and application monitoring using Prometheus and Grafana.

## Live Application

- **Live URL:** https://docker-web-app-rugd.onrender.com
- **Health Check:** https://docker-web-app-rugd.onrender.com/health
- **Database Check:** https://docker-web-app-rugd.onrender.com/db
- **Prometheus Metrics:** https://docker-web-app-rugd.onrender.com/metrics

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose
- GitHub Actions
- Render
- Prometheus
- Grafana
- UptimeRobot

## Features

- Dockerized Node.js application
- PostgreSQL database integration
- Multi-stage Docker build
- Lightweight Alpine Linux image
- Non-root container user
- Persistent database storage
- Application health check endpoint
- Prometheus application metrics
- Grafana monitoring dashboard
- Automated CI/CD pipeline using GitHub Actions
- External uptime monitoring using UptimeRobot

## Application Endpoints

| Endpoint | Description |
|---|---|
| `/` | Application home page |
| `/health` | Application health check |
| `/db` | PostgreSQL connection test |
| `/metrics` | Prometheus metrics |

## Docker Setup

Build and start containers:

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

## Database Persistence

PostgreSQL data is stored in a named Docker volume called `postgres_data`.

Database persistence was tested by stopping and recreating containers without deleting the volume.

## Cloud Deployment

The application is deployed on Render.

Environment variables are configured through the Render service dashboard.

Database credentials are stored as environment variables and are not committed to GitHub.

## CI/CD Pipeline

GitHub Actions is used for automated integration and deployment-related checks.

The workflow includes:

1. Code checkout.
2. Dependency installation.
3. Lint checks.
4. Unit tests.
5. Docker image build.
6. Docker image publishing to GitHub Container Registry.

## Prometheus Monitoring

Prometheus collects application metrics from the live application.

- Metrics endpoint: `/metrics`
- Scrape interval: 30 seconds
- Target: `docker-web-app-rugd.onrender.com:443`

Prometheus target health was verified as UP.

## Grafana Dashboard

Grafana is connected to Prometheus as its data source.

Dashboard:## Grafana Dashboard

Grafana is connected to Prometheus as its data source.

Dashboard: Docker Web App Monitoring

Monitoring panels:
- Prometheus Target Health History
- Application Availability

An availability value of 1 indicates that the monitored target is UP.

## Uptime Monitoring

UptimeRobot monitors the application's health endpoint.

- Monitor URL: /health
- Check interval: 5 minutes
- Email alerts enabled
- Monitor status: UP

## Monitoring Architecture

Users
  |
  v
Render Application (Node.js)
  |
  +------> PostgreSQL
  |
  +------> /metrics
               |
               v
           Prometheus
               |
               v
             Grafana

UptimeRobot monitors the /health endpoint.

Note: Prometheus and Grafana currently run locally using Docker Compose and monitor the live Render application.

## Docker Image

- Image name: docker-web-app:v1
- Base image: node:22-alpine
- Approximate image size: 62.2 MB

## Repository

GitHub:
https://github.com/VinothiniMuthu-08/docker-web-app