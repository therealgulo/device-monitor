# Device Monitoring System

A full-stack **real-time device monitoring dashboard** built with:

- Spring Boot (Backend)
- React + TypeScript + Vite (Frontend)
- PostgreSQL (Database)
- Docker Compose (One-command deployment)

---

## Features

### Device Management
- Register new devices
- View all registered devices
- View detailed device information

### Monitoring
- Submit status reports (ONLINE / OFFLINE / DEGRADED)
- Auto-calculated device status
- Stale device detection
- Last report tracking

### UI/UX
- Real-time auto-refresh (15s)
- Live “last updated” indicator
- Toast notifications (success/error)
- Skeleton loading states
- Empty states
- Responsive table UI

---

# Run with Docker

## 1. Clone repository

````
git clone https://github.com/therealgulo/device-monitor.git
cd device-monitor
````
## 2. Start everything

````bash
docker-compose up --build
````
## 3. Access the application

Frontend - http://localhost:5173 

Backend - http://localhost:8080

Database - localhost:5432

## 4. Stop the application

````bash
docker-compose down
````

# Run locally

## 1. Backend Setup

### Prerequisites
- Java 21+
- Maven
- PostgreSQL running locally

### Configure DB
````
spring.datasource.url=jdbc:postgresql://localhost:5432/device_monitor
spring.datasource.username=postgres
spring.datasource.password=postgres
````
### Run backend
````
cd backend
mvn spring-boot:run
````
#### Backend runs at:

http://localhost:8080
### 2. Frontend Setup
####   Prerequisites
- Node.js 18+
- Install dependencies
````
cd frontend
npm install
````
#### Environment variables

Create .env file:
````
VITE_API_BASE_URL=http://localhost:8080/api/v1
````

### Run frontend
````
npm run dev
````

Frontend runs at:

http://localhost:5173

## Database Migrations

### This project uses Flyway migrations.

Location:

backend/src/main/resources/db/migration

#### Files:
- V1__create_device_table.sql
- V2__create_status_reports_table.sql
- V3__seed_sample_data.sql

Migrations run automatically on startup.

### API Overview
Register Device 
````POST /api/v1/devices````

Submit Status Report
````POST /api/v1/devices/{id}/reports````

Get Devices
````GET /api/v1/devices````

Get Device Details
````GET /api/v1/devices/{id}````

## Screenshots
### Dashboard

![Dashboard](screenshots/dashboard.png)

### Register Device (Form - Step 1)

![Register Device Step 1](screenshots/register-device-1.png)

### Register Device (Validation / Success State)

![Register Device Step 2](screenshots/register-device-2.png)

### Submit Status Report (Form View)

![Submit Report Step 1](screenshots/submit-report-1.png)

### Submit Status Report (Success / Updated View)

![Submit Report Step 2](screenshots/submit-report-2.png)

### Device Detail View (Status + Reports)

![Device Detail](screenshots/device-detail-status-view.png)


### Architecture Overview

Frontend (React + Vite)

↓

REST API (Spring Boot)

↓

PostgreSQL Database

↓

Flyway Migrations

### Key Engineering Highlights
- Auto-refreshing dashboard (15s polling)
- Clean separation of concerns (hooks + API layer)
- Production-ready error handling
- Optimistic UI updates
- Dockerized full-stack environment
- RESTful API design

