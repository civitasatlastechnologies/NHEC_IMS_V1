# EIM IMS — Energy in Motion Limited
### Smart Inventory & Manufacturing Management System · Version 1.0

**Developed by Civitas Atlas Technologies Pvt. Ltd., Pune, India**
📧 civitasatlasco@gmail.com

---

<div align="center">

**Energy in Motion Limited (EIM)**
Village Ambi, Talegaon, Pune, Maharashtra, India

*India's integrated heavy electric mobility ecosystem company — Electric HCVs, Li-ion Battery Packs, Battery Swapping Stations & EV Charging Infrastructure*

*Associate company of Ravindra Energy Limited*

</div>

---

## About EIM

Energy in Motion Limited is a next-generation electric mobility company inaugurated in October 2026 at Talegaon, Pune. EIM manufactures:

- ⚡ **Electric Heavy Commercial Vehicles (HCV)** — Trucks, tractor-trailers, dumpers (40T GVW)
- 🔋 **Li-ion Battery Packs** — LFP and NMC based packs 200kWh–400kWh
- 🏭 **Battery Assembly & Testing** — Module assembly, BMS integration, QC
- 🔄 **Battery Swapping Stations** — Automated HCV battery swap infrastructure
- ⚡ **DC Fast Charging Stations** — 150kW CCS2 charging infrastructure
- 🛠️ **After-Sales Service** — EV service, spare parts, field support

**Key deployments:** 150+ electric trucks at JNPA, Mumbai-Pune corridor · 500 e-HCV deal with Sorigin Green Mobility

---

## Login Credentials

| Username | Password | Role | Department |
|----------|----------|------|------------|
| `admin` | `Admin@EIM2025` | ADMIN | Administration |
| `manager` | `Manager@EIM2025` | ADMIN | Management |
| `store1` | `Store@EIM1001` | EDITOR | Stores |
| `store2` | `Store@EIM1002` | EDITOR | Stores |
| `prod1` | `Prod@EIM1001` | EDITOR | Production |
| `prod2` | `Prod@EIM1002` | EDITOR | Production |
| `quality1` | `QC@EIM1001` | EDITOR | Quality Control |
| `quality2` | `QC@EIM1002` | EDITOR | Quality Control |
| `procure1` | `PO@EIM1001` | EDITOR | Procurement |
| `procure2` | `PO@EIM1002` | EDITOR | Procurement |
| `service1` | `Svc@EIM1001` | EDITOR | Service |
| `viewer1` | `View@EIM1001` | VIEWER | Management |
| `viewer2` | `View@EIM1002` | VIEWER | Management |

---

## EIM Raw Materials (28 EV Components)

| Category | Materials |
|----------|-----------|
| **Battery Cells** | LFP Cell 3.2V 100Ah Prismatic, NMC Cell 3.7V 50Ah Cylindrical |
| **Battery Electronics** | BMS 48V 400A, BMS 72V 600A |
| **Battery Enclosures** | Module Housing Aluminium, Pack Enclosure IP67 Steel |
| **Battery Components** | HV Connectors 500V, HV Cable 50sqmm, Cell Busbars, Thermal Pads |
| **Electric Motors** | PMSM Motor 150kW 3000RPM |
| **Power Electronics** | IGBT Controller 150kW, DC-DC Converter, OBC 22kW, VCU |
| **Chassis & Axles** | HCV Ladder Frame, Front Axle 40T, Rear Drive Axle 40T |
| **Braking & Electrical** | Air Brake System, Main Wiring Harness EV |
| **Swapping & Charging** | Swap Mechanism, 150kW Power Cabinet, CCS2 Connector |
| **Structural & Hardware** | MS Plate IS2062, Aluminium Profile 40x40, M10 Gr10.9 Fasteners |

---

## EIM Finished Products (8 Products)

| Product | Category | Price |
|---------|----------|-------|
| EIM Li-ion Battery Pack 400kWh HCV | Battery Packs | ₹28,00,000 |
| EIM Li-ion Battery Pack 200kWh Tractor | Battery Packs | ₹16,00,000 |
| EIM Battery Module 48V Assembly | Battery Modules | ₹1,85,000 |
| EIM Electric HCV Truck 40T | Electric Vehicles | ₹85,00,000 |
| EIM Electric Tractor-Trailer 25T | Electric Vehicles | ₹62,00,000 |
| EIM Battery Swap Station Unit | Infrastructure | ₹35,00,000 |
| EIM DC Fast Charging Station 150kW | Infrastructure | ₹12,00,000 |
| EIM EV Service Spare Parts Kit | Service & Spares | ₹85,000 |

---

## EIM Clients (15)

| Client | Sector |
|--------|--------|
| JNPA — Jawaharlal Nehru Port Authority | Port Logistics |
| Sorigin Green Mobility Pvt Ltd | EV Fleet Operator |
| Oil Field Warehouse & Services (OWS) | Logistics |
| Radiance Green Mobility Pvt Ltd | EV Mobility |
| Mahindra Logistics Ltd | Logistics |
| TCI Supply Chain Solutions Ltd | Supply Chain |
| Delhivery Ltd | Last Mile Delivery |
| CONCOR — Container Corporation of India | Rail Logistics |
| Tata Motors Fleet Solutions | Automotive |
| JSW Logistics Ltd | Industrial Logistics |
| Adani Logistics Ltd | Port & Logistics |
| NTPC Limited | Power Utility |
| Ravindra Energy Limited | Renewable Energy |
| MSRTC | Public Transport |
| BEST Undertaking Mumbai | Public Transport |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 17 (local) / Neon (production) |
| ORM | Prisma 5 |
| AI Assistant | Groq SDK — Civi AI (EIM-aware) |

---

## Quick Start

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run db:setup     # creates tables + seeds EIM data
npm run dev          # http://localhost:4000

# Frontend (new terminal)
cd frontend
cp .env.local.example .env.local
npm install
npm run dev          # http://localhost:3000
```

Open **http://localhost:3000** → login with `admin` / `Admin@EIM2025`

---

## Documentation

| File | Contents |
|------|----------|
| `DATABASE.md` | PostgreSQL setup, schema reference |
| `DEPLOYMENT.md` | Local + Railway + Vercel deployment |
| `FEATURES.md` | Complete feature reference |
| `backend/README.md` | API endpoints, scripts |
| `frontend/README.md` | Pages, components, auth flow |

---

*© 2026 Civitas Atlas Technologies Pvt. Ltd., Pune, India*
*Developed for Energy in Motion Limited, Talegaon, Pune*
