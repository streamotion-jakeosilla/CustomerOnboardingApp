# Customer Registration & Onboarding System

This repository contains a full-stack customer onboarding system built with **ASP.NET Core (.NET)** and **React (Vite)**.

---

# Project Structure

```
CustomerOnboardingApp
│
├── backend
│   ├── Api              # ASP.NET Core Web API
│   ├── Application      # Business logic / services
│   ├── Domain           # Domain entities
│   ├── Infrastructure   # EF Core + SQLite data access
│   └── Tests            # xUnit backend tests
│
├── frontend             # React + Vite frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# Running the Application

## Run Backend API

```bash
cd backend/Api
dotnet run
```

The API will start at:

```
http://localhost:5081
```

---

# Swagger API Documentation

Swagger UI is enabled for exploring and testing the API.

Open in your browser:

```
http://localhost:5081/swagger
```

Swagger allows you to:

* View all API endpoints
* Send requests directly from the browser
* Inspect request/response models

---

# Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

The frontend proxies API calls to the backend.

---

# Running Backend Tests

Unit tests are located in:

```
backend/Tests
```

Run all backend tests:

```bash
cd backend
dotnet test
```

Or run tests directly from the test project:

```bash
cd backend/Tests
dotnet test
```

Show detailed test results:

```bash
dotnet test -v normal
```

---

# Running Frontend Tests

Frontend tests use **Vitest**.

```bash
cd frontend
npm run test
```

---

# API Endpoints

| Method | Endpoint              | Description             |
| ------ | --------------------- | ----------------------- |
| POST   | `/api/customers`      | Register a new customer |
| GET    | `/api/customers`      | List all customers      |
| GET    | `/api/customers/{id}` | Get customer details    |

---

# Notes

* SQLite database (`customer.db`) is created automatically.
* Signature data is stored as **Base64 encoded image**.
