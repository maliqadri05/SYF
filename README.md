# ProConnect — Multi-Professional Service Marketplace

A full-stack marketplace platform enabling **Builders**, **Plumbers**, **Electricians**, and **Property Dealers** to showcase their work and connect with clients.

Built with **React (Vite)**, **Node.js / Express**, **Prisma ORM**, **PostgreSQL**, **Redis**, and containerized with **Docker** & **Kubernetes**.

---

## 🚀 Features

- **JWT Authentication** — Secure register/login with hashed passwords (bcrypt)
- **Role-Based Accounts** — Client, Builder, Plumber, Electrician, Property Dealer
- **Professional Profiles** — Bio, location, hourly rate, contact details
- **Portfolio Showcase** — Professionals can upload and display past work
- **Reviews & Ratings** — Clients can rate and review professionals
- **Search & Discovery** — Filter professionals by role and location
- **Glassmorphism UI** — Modern, premium dark-themed frontend
- **Containerized** — Docker Compose for local dev, Kubernetes manifests for production

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 7, TypeScript, React Router |
| Backend | Node.js, Express 5, REST APIs |
| Database | PostgreSQL (via Prisma ORM) |
| Caching | Redis |
| Auth | JWT + bcrypt |
| Containerization | Docker, Docker Compose |
| Orchestration | Kubernetes |

---

## 📁 Project Structure

```
SYF/
├── client/                    # React frontend (Vite + TypeScript)
│   ├── src/
│   │   ├── api.ts             # Centralized Axios instance with JWT interceptor
│   │   ├── App.tsx            # Root component with auth-aware navbar
│   │   ├── index.css          # Design system (glassmorphism theme)
│   │   └── pages/
│   │       ├── Home.tsx       # Landing page with category cards
│   │       ├── Login.tsx      # Login form
│   │       ├── Register.tsx   # Registration with role selection
│   │       └── Dashboard.tsx  # User dashboard with profile overview
│   ├── Dockerfile             # Multi-stage build → Nginx
│   └── index.html
│
├── server/                    # Node.js backend (Express)
│   ├── controllers/
│   │   ├── authController.js      # Register & Login logic
│   │   ├── profileController.js   # Profile CRUD & search
│   │   └── reviewController.js    # Review submission & retrieval
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   └── review.js
│   ├── prisma/
│   │   └── schema.prisma          # Database schema (User, Profile, Portfolio, Review)
│   ├── index.js                   # Express entry point
│   ├── Dockerfile
│   └── .env                       # Environment variables (not committed)
│
├── k8s/                       # Kubernetes manifests
│   ├── client-deployment.yaml
│   ├── server-deployment.yaml
│   └── secrets.yaml
│
└── docker-compose.yml         # Local full-stack orchestration
```

---

## ⚡ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) (or use Docker)
- [Docker](https://www.docker.com/) (optional, for containerized setup)

### Option 1: Run with Docker Compose (Recommended)

```bash
docker-compose up --build
```

This starts **PostgreSQL**, **Redis**, the **Express API** (port 5000), and the **React client** (port 80).

### Option 2: Run Locally

**1. Set up the database**

Create a PostgreSQL database named `syf` and update `server/.env`:

```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/syf?schema=public"
JWT_SECRET="your-secret-key"
```

**2. Start the server**

```bash
cd server
npm install
npx prisma generate
npx prisma db push
npm run dev
```

**3. Start the client**

```bash
cd client
npm install
npm run dev
```

The client runs at `http://localhost:5173` and the API at `http://localhost:5000`.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Profiles
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/profiles/search?role=BUILDER&location=NYC` | No | Search professionals |
| GET | `/api/profiles/:id` | No | Get a professional's profile |
| GET | `/api/profiles/` | Yes | Get your own profile |
| POST | `/api/profiles/` | Yes | Create or update your profile |
| POST | `/api/profiles/portfolio` | Yes | Add a portfolio item |

### Reviews
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/reviews/:profileId` | No | Get reviews for a professional |
| POST | `/api/reviews/` | Yes | Submit a review (1–5 rating) |

---

## 🐳 Docker & Kubernetes

### Docker Compose

```bash
docker-compose up --build       # Start all services
docker-compose down             # Stop all services
```

### Kubernetes

```bash
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/server-deployment.yaml
kubectl apply -f k8s/client-deployment.yaml
```

---

## 📄 License

This project is licensed under the ISC License.
