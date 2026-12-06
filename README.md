# NHEC IMS — National Heavy Engineering Cooperative Limited
### Inventory Management System · Version 1.0

**Developed by Civitas Atlas Technologies Pvt. Ltd., Pune, India**
📧 civitasatlasco@gmail.com

---

<div align="center">

![NHEC Logo](frontend/public/nhec-logo.jpg)

**National Heavy Engineering Cooperative Limited**
Talegaon Dabhade, Pune, Maharashtra, India · Est. 1974

*A Government Cooperative Company manufacturing Sugar Machinery, Dairy Equipment,
Agricultural Machinery, Boilers, Belt Conveyors, Storage Silos & Industrial Fabrication*

</div>

---

## About NHEC

National Heavy Engineering Cooperative Limited (NHEC) is a government cooperative company established in 1974, located at Talegaon Dabhade, Pune. NHEC manufactures:

- 🏭 **Sugar Processing Machinery** — Sugar silos, elevators, conveyors, weighing systems
- 🥛 **Dairy Equipment** — Milk storage tanks, processing equipment, stainless steel vessels
- 🌾 **Agricultural Machinery** — Industrial machinery for cooperative sugar factories
- 🔥 **Boilers & Pressure Vessels** — Industrial boilers and fabricated pressure equipment
- 🔩 **Structural Fabrication** — Heavy structural steel assemblies, plant machinery components
- 💨 **Wind & Cement Plant Components** — Fabricated components for wind and cement industries

**Revival Partner:** IDMC Limited (Letter of Intent — 2026)

---

## About This System

The **NHEC IMS** is a full-stack web-based Inventory Management System built specifically for NHEC's manufacturing operations. It manages the complete lifecycle of materials from raw material receipt to finished product dispatch.

### Key Features

| Feature | Description |
|---------|-------------|
| 📦 **Raw Materials** | Track 38+ materials — structural steel, stainless steel, welding consumables, bearings, motors, electrical components |
| 🏗️ **Finished Products** | Manage sugar silos, conveyors, dairy tanks, elevators, structural frames |
| 📋 **Bill of Materials (BOM)** | Define component requirements per product, feasibility check |
| 🔄 **Manufacture** | Atomic BOM deduction, produce runs, inward/outward stock movements |
| 👥 **Clients** | Sugar cooperatives, dairy plants, engineering companies across Maharashtra |
| 📊 **Dashboard** | Live stock value, low-stock alerts, manufacture readiness, cost analysis |
| 🤖 **Civi AI** | AI-powered inventory intelligence — reorder alerts, replenishment planning, chat assistant |
| 📄 **Reports** | CSV, Excel, PDF exports with full timestamp tracking |
| 🔐 **Role-Based Access** | ADMIN, EDITOR, VIEWER roles with customisable permissions |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 17 (local) / Neon (production) |
| ORM | Prisma 5 |
| AI Assistant | Groq SDK — Civi AI |
| Deployment | Railway (backend) + Vercel (frontend) |

---

## Quick Start — Local Development

### Prerequisites
- Node.js 18+
- PostgreSQL 17

### 1. Database Setup
```bash
# Run as postgres superuser
psql -U postgres -h 127.0.0.1 -f backend/setup-local-db.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run db:setup        # creates tables + seeds NHEC data
npm run dev             # starts on http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev             # starts on http://localhost:3000
```

Open **http://localhost:3000**

---

## Login Credentials

| Username | Password | Role |
|----------|----------|------|
| `sandeep` | `Admin@NHEC2025` | ADMIN |
| `rohan` | `Admin@NHEC2026` | ADMIN |
| `akshay` | `Admin@NHEC2027` | ADMIN |
| `emp1` | `Nhec@Emp1001` | EDITOR |
| `emp2` | `Nhec@Emp1002` | EDITOR |
| `emp3` | `Nhec@Emp1003` | EDITOR |
| `emp4` | `Nhec@Emp1004` | EDITOR |
| `emp5` | `Nhec@Emp1005` | EDITOR |
| `emp6` | `Nhec@Emp1006` | EDITOR |
| `emp7` | `Nhec@Emp1007` | EDITOR |
| `emp8` | `Nhec@Emp1008` | EDITOR |
| `emp9` | `Nhec@Emp1009` | EDITOR |
| `emp10` | `Nhec@Emp1010` | EDITOR |

---

## NHEC Raw Materials (Sample)

| Category | Materials |
|----------|-----------|
| Structural Steel | MS Plate IS 2062, MS Channel ISMC150, MS Angle, MS Round Bar, MS I-Beam, MS Flat Bar, MS Pipe |
| Stainless Steel | SS Sheet SS304, SS316L Plate, SS304 Round Bar |
| Mechanical Components | Bearings (SKF), Gear Motors (Elecon), Conveyor Belts (Fenner), Drive Pulleys, Couplings, V-Belts |
| Electrical | Industrial Motors (Kirloskar), VFD (ABB), Copper Cable (Polycab), Contactors (Siemens) |
| Welding Consumables | Electrodes E7018/E6013 (D&H), MIG Wire, Argon/CO2 Gas (Linde) |
| Surface Finishing | Epoxy Paint, Red Oxide Primer (Berger) |

---

## NHEC Finished Products

| Product | Category | Price |
|---------|----------|-------|
| Sugar Storage Silo 50MT | Sugar Machinery | ₹8,50,000 |
| Belt Conveyor Assembly 10m | Sugar Machinery | ₹3,20,000 |
| Sugar Elevator Assembly | Sugar Machinery | ₹2,80,000 |
| Milk Storage Tank 5000L | Dairy Machinery | ₹4,80,000 |
| Industrial Structural Frame | Fabrication | ₹95,000 |

---

## Key Clients

| Client | Sector | Location |
|--------|--------|----------|
| KCP Sugar & Industries | Sugar | Talegaon Dabhade, Pune |
| Bajaj Hindusthan Sugar | Sugar | Loni, Ahmednagar |
| IDMC Limited | Engineering | Anand, Gujarat |
| Praj Industries | Engineering | Hadapsar, Pune |
| Walchandnagar Industries | Heavy Engineering | Walchandnagar, Pune |
| Vasantdada Sugar Institute | Research | Manjari, Pune |
| Triveni Engineering | Sugar | Muzaffarnagar, UP |

---

## Civi AI — Inventory Intelligence

Civi AI is the built-in AI assistant for NHEC's inventory operations:

- 🔴 **Reorder Alerts** — CRITICAL / HIGH / MEDIUM urgency per material
- 🏭 **Manufacture Readiness** — Can we produce X units right now?
- 📦 **Replenishment Plan** — Suggested order quantities with estimated cost
- 📈 **Velocity Analysis** — Days of stock remaining based on consumption
- 💬 **AI Chat** — Ask anything about NHEC inventory in plain language

> *"I'm Civi AI, the inventory assistant for National Heavy Engineering Cooperative Limited (NHEC), Talegaon Dabhade, Pune — powered by Civitas Atlas Technologies Pvt. Ltd."*

---

## Documentation

| File | Contents |
|------|----------|
| `DATABASE.md` | PostgreSQL 17 setup, Neon setup, schema reference |
| `DEPLOYMENT.md` | Local dev + Railway + Vercel production deployment |
| `FEATURES.md` | Complete feature reference — all 14 modules |
| `backend/README.md` | API endpoints, scripts, environment variables |
| `backend/prisma/README.md` | Full Prisma schema — all 8 models |
| `frontend/README.md` | Pages, components, auth flow, permissions |

---

## Production Deployment

| Service | Purpose | URL |
|---------|---------|-----|
| **Neon** | PostgreSQL database | console.neon.tech |
| **Railway** | Express backend | railway.app |
| **Vercel** | Next.js frontend | vercel.com |

See **DEPLOYMENT.md** for complete step-by-step guide.

---

## Ports

| Service | Port |
|---------|------|
| Frontend (Next.js) | 3000 |
| Backend (Express) | 4000 |
| PostgreSQL | 5432 |
| Prisma Studio | 5555 |

---

<div align="center">

**© 2026 Civitas Atlas Technologies Pvt. Ltd., Pune, India**

*Developed for National Heavy Engineering Cooperative Limited, Talegaon Dabhade, Pune*

</div>
