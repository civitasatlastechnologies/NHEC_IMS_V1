// prisma/seed.js — EIM IMS Seed Data
// Energy in Motion Limited — Smart Inventory & Manufacturing System
// Run with: npm run db:seed
"use strict";

const { PrismaClient } = require("@prisma/client");
const bcrypt           = require("bcryptjs");
const prisma           = new PrismaClient();

async function main() {
  console.log("🌱 Seeding EIM IMS database …\n");

  // ══════════════════════════════════════════════════════
  // 1. USERS
  // ══════════════════════════════════════════════════════
  const users = [
    { username: "admin",    password: "Admin@EIM2025",   role: "ADMIN"  },
    { username: "manager",  password: "Manager@EIM2025", role: "ADMIN"  },
    { username: "store1",   password: "Store@EIM1001",   role: "EDITOR" },
    { username: "store2",   password: "Store@EIM1002",   role: "EDITOR" },
    { username: "prod1",    password: "Prod@EIM1001",    role: "EDITOR" },
    { username: "prod2",    password: "Prod@EIM1002",    role: "EDITOR" },
    { username: "quality1", password: "QC@EIM1001",      role: "EDITOR" },
    { username: "quality2", password: "QC@EIM1002",      role: "EDITOR" },
    { username: "procure1", password: "PO@EIM1001",      role: "EDITOR" },
    { username: "procure2", password: "PO@EIM1002",      role: "EDITOR" },
    { username: "viewer1",  password: "View@EIM1001",    role: "VIEWER" },
    { username: "viewer2",  password: "View@EIM1002",    role: "VIEWER" },
    { username: "service1", password: "Svc@EIM1001",     role: "EDITOR" },
  ];

  for (const u of users) {
    const hash = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where:  { username: u.username },
      update: { password: hash, role: u.role },
      create: { username: u.username, password: hash, role: u.role },
    });
  }
  console.log(`  ✓ ${users.length} users`);

  // ══════════════════════════════════════════════════════
  // 2. RAW MATERIALS — EV Components & Battery Materials
  // ══════════════════════════════════════════════════════
  const rawMaterials = [
    // ── Battery Components ────────────────────────────
    { name: "Lithium Iron Phosphate Cell (LFP) 3.2V 100Ah", category: "Battery Cells",          description: "LFP prismatic cell, 3.2V 100Ah for heavy-duty battery packs",         quantity: 2400, unit: "PCS", supplier: "CATL India",             location: "Battery Store",        minStock: 400,  price: 4200  },
    { name: "NMC Lithium Cell 3.7V 50Ah",                  category: "Battery Cells",          description: "NMC cylindrical cell 3.7V 50Ah for high-performance applications",    quantity: 1200, unit: "PCS", supplier: "BYD India",              location: "Battery Store",        minStock: 200,  price: 3800  },
    { name: "Battery Management System (BMS) 48V",         category: "Battery Electronics",    description: "Active BMS 48V 500A for Li-ion battery pack management",               quantity: 80,   unit: "PCS", supplier: "Elcon Technologies",     location: "Electronics Store",    minStock: 15,   price: 28500 },
    { name: "Battery Management System (BMS) 72V",         category: "Battery Electronics",    description: "Active BMS 72V 600A for heavy-duty battery packs",                     quantity: 60,   unit: "PCS", supplier: "Elcon Technologies",     location: "Electronics Store",    minStock: 10,   price: 35000 },
    { name: "Battery Module Housing Aluminium",            category: "Battery Enclosures",     description: "Extruded aluminium module housing for Li-ion cell assembly",            quantity: 200,  unit: "PCS", supplier: "Minda Industries",       location: "Battery Store",        minStock: 40,   price: 8500  },
    { name: "Battery Pack Enclosure Steel",                category: "Battery Enclosures",     description: "IP67 steel battery pack enclosure for HCV applications",                quantity: 50,   unit: "PCS", supplier: "Mahindra CIE",          location: "Battery Store",        minStock: 10,   price: 42000 },
    { name: "High Voltage Connector 500V",                 category: "Battery Connectors",     description: "HV connector 500V 200A orange for battery pack connections",            quantity: 300,  unit: "PCS", supplier: "TE Connectivity India",  location: "Electronics Store",    minStock: 50,   price: 1850  },
    { name: "Battery Cable 50sqmm High Voltage",           category: "Battery Cables",         description: "50sqmm silicon insulated HV cable orange for battery connections",      quantity: 800,  unit: "MTR", supplier: "Polycab India",          location: "Electronics Store",    minStock: 100,  price: 580   },
    { name: "Cell Interconnect Busbar Copper",             category: "Battery Components",     description: "Nickel-plated copper busbar for cell-to-cell interconnection",          quantity: 1500, unit: "PCS", supplier: "Advance Metaliks",       location: "Battery Store",        minStock: 300,  price: 320   },
    { name: "Thermal Management Pad",                      category: "Battery Components",     description: "Phase change thermal interface pad for battery cell cooling",            quantity: 2000, unit: "PCS", supplier: "Henkel India",           location: "Battery Store",        minStock: 400,  price: 185   },
    // ── Electric Drivetrain ───────────────────────────
    { name: "PMSM Electric Motor 150kW",                   category: "Electric Motors",        description: "Permanent magnet synchronous motor 150kW 3000RPM for HCV drive",        quantity: 20,   unit: "PCS", supplier: "BHEL",                   location: "Drivetrain Store",     minStock: 4,    price: 285000},
    { name: "Motor Controller 150kW IGBT",                 category: "Power Electronics",      description: "IGBT motor controller 150kW 650V for PMSM drive system",                quantity: 20,   unit: "PCS", supplier: "Continental India",      location: "Drivetrain Store",     minStock: 4,    price: 125000},
    { name: "DC-DC Converter 600V to 24V",                 category: "Power Electronics",      description: "Bidirectional DC-DC converter 600V to 24V 5kW for auxiliary systems",   quantity: 30,   unit: "PCS", supplier: "Elcon Technologies",     location: "Electronics Store",    minStock: 6,    price: 48000 },
    { name: "On-Board Charger (OBC) 22kW",                 category: "Charging Components",    description: "On-board charger 22kW AC for depot overnight charging",                  quantity: 25,   unit: "PCS", supplier: "Delta Electronics India",location: "Electronics Store",    minStock: 5,    price: 95000 },
    { name: "Vehicle Control Unit (VCU)",                  category: "Vehicle Electronics",    description: "Central vehicle control unit for EV system management",                  quantity: 30,   unit: "PCS", supplier: "Bosch India",            location: "Electronics Store",    minStock: 6,    price: 65000 },
    // ── Vehicle Structural ────────────────────────────
    { name: "Chassis Frame Assembly HCV",                  category: "Chassis Components",     description: "Ladder frame chassis for heavy commercial electric vehicle",             quantity: 15,   unit: "PCS", supplier: "Tata AutoComp",          location: "Assembly Store",       minStock: 3,    price: 185000},
    { name: "Front Axle Assembly",                         category: "Axle & Suspension",      description: "Front steering axle assembly for 40T GVW electric truck",                quantity: 20,   unit: "PCS", supplier: "Meritor India",          location: "Assembly Store",       minStock: 4,    price: 95000 },
    { name: "Rear Axle Assembly",                          category: "Axle & Suspension",      description: "Drive rear axle for electric HCV 40T GVW",                               quantity: 20,   unit: "PCS", supplier: "Meritor India",          location: "Assembly Store",       minStock: 4,    price: 125000},
    { name: "Air Brake System Assembly",                   category: "Braking System",         description: "Full air brake system assembly for heavy commercial vehicle",             quantity: 20,   unit: "SET", supplier: "Knorr-Bremse India",     location: "Assembly Store",       minStock: 4,    price: 68000 },
    { name: "Wiring Harness Main Vehicle",                 category: "Electrical",             description: "Main vehicle wiring harness for electric HCV",                           quantity: 25,   unit: "PCS", supplier: "Motherson Group",        location: "Electronics Store",    minStock: 5,    price: 42000 },
    // ── Swapping Station Components ───────────────────
    { name: "Battery Swap Mechanism Assembly",             category: "Swapping Equipment",     description: "Automated battery swap mechanism for HCV swap stations",                 quantity: 8,    unit: "PCS", supplier: "EIM Internal",           location: "Station Store",        minStock: 2,    price: 450000},
    { name: "Swap Station Power Cabinet 150kW",            category: "Swapping Equipment",     description: "150kW fast charging power cabinet for battery swap stations",            quantity: 6,    unit: "PCS", supplier: "ABB India",              location: "Station Store",        minStock: 1,    price: 285000},
    { name: "CCS2 Charging Connector",                     category: "Charging Components",    description: "Combined charging system CCS2 connector for DC fast charging",           quantity: 50,   unit: "PCS", supplier: "Phoenix Contact India",  location: "Electronics Store",    minStock: 10,   price: 8500  },
    // ── Consumables & Hardware ────────────────────────
    { name: "Structural Steel Plate IS 2062 6mm",          category: "Structural Steel",       description: "IS 2062 Grade E250 6mm mild steel plate for mounting brackets",         quantity: 2000, unit: "KG",  supplier: "SAIL",                   location: "Raw Material Store",   minStock: 300,  price: 68   },
    { name: "Aluminium Profile 40x40mm",                   category: "Structural Components",  description: "T-slot aluminium extrusion 40x40mm for battery module frames",           quantity: 500,  unit: "MTR", supplier: "Jindal Aluminium",       location: "Raw Material Store",   minStock: 100,  price: 285   },
    { name: "Fastener Set M10 Grade 10.9",                 category: "Hardware",               description: "M10 high-strength bolt nut washer set Grade 10.9",                       quantity: 5000, unit: "SET", supplier: "Sundram Fasteners",      location: "Hardware Store",       minStock: 500,  price: 28   },
    { name: "Thermal Adhesive Sealant",                    category: "Assembly Materials",     description: "High-temperature thermal adhesive for battery cell bonding",             quantity: 100,  unit: "KG",  supplier: "Henkel India",           location: "Battery Store",        minStock: 20,   price: 2800  },
    { name: "Compressed Air Desiccant Filter",             category: "Safety Components",      description: "Desiccant breather filter for battery pack moisture protection",          quantity: 200,  unit: "PCS", supplier: "Parker Hannifin India",  location: "Battery Store",        minStock: 40,   price: 420   },
  ];

  for (const rm of rawMaterials) {
    const { quantity, ...meta } = rm;
    await prisma.rawMaterial.upsert({
      where:  { name: rm.name },
      update: { ...meta },
      create: { ...meta, quantity },
    });
  }
  console.log(`  ✓ ${rawMaterials.length} raw materials`);

  // ══════════════════════════════════════════════════════
  // 3. FINISHED PRODUCTS — EIM EV Products
  // ══════════════════════════════════════════════════════
  const finishedProducts = [
    { name: "Li-ion Battery Pack 400kWh HCV",         qty: 5,  unit: "UNIT", category: "Battery Packs",         location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 2, price: 2800000, status: "ACTIVE" },
    { name: "Li-ion Battery Pack 200kWh Tractor",     qty: 3,  unit: "UNIT", category: "Battery Packs",         location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 2, price: 1600000, status: "ACTIVE" },
    { name: "Electric Heavy Commercial Vehicle 40T",  qty: 2,  unit: "UNIT", category: "Electric Vehicles",     location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 1, price: 8500000, status: "ACTIVE" },
    { name: "Electric Tractor-Trailer 25T",           qty: 1,  unit: "UNIT", category: "Electric Vehicles",     location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 1, price: 6200000, status: "ACTIVE" },
    { name: "Battery Swap Station Unit",              qty: 2,  unit: "UNIT", category: "Infrastructure",        location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 1, price: 3500000, status: "ACTIVE" },
    { name: "EV DC Fast Charging Station 150kW",      qty: 3,  unit: "UNIT", category: "Infrastructure",        location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 1, price: 1200000, status: "ACTIVE" },
    { name: "Battery Module Assembly 48V",            qty: 10, unit: "UNIT", category: "Battery Modules",       location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 3, price: 185000,  status: "ACTIVE" },
    { name: "EV Service Spare Parts Kit",             qty: 20, unit: "KIT",  category: "Service & Spares",      location: "Finished Goods Store", supplier: "EIM Manufacturing", minStock: 5, price: 85000,   status: "ACTIVE" },
  ];

  for (const fp of finishedProducts) {
    const { qty, ...meta } = fp;
    await prisma.finishedProduct.upsert({
      where:  { name: fp.name },
      update: { ...meta },
      create: { ...meta, qty },
    });
  }
  console.log(`  ✓ ${finishedProducts.length} finished products`);

  // ══════════════════════════════════════════════════════
  // 4. CLIENTS — EIM fleet operators & partners
  // ══════════════════════════════════════════════════════
  const clients = [
    { clientName: "JNPA (Jawaharlal Nehru Port Authority)",   companyName: "JNPA",                                  email: "fleet@jnport.gov.in",             phone: "9022334455", address: "Nhava Sheva, Navi Mumbai, Maharashtra" },
    { clientName: "Sorigin Green Mobility Pvt Ltd",           companyName: "Sorigin Green Mobility Pvt Ltd",        email: "procurement@soriginmobility.com", phone: "9867112233", address: "Mumbai, Maharashtra" },
    { clientName: "Oil Field Warehouse & Services (OWS)",     companyName: "OWS",                                   email: "fleet@owsindia.com",              phone: "9820445566", address: "Mumbai, Maharashtra" },
    { clientName: "Radiance Green Mobility",                  companyName: "Radiance Green Mobility Pvt Ltd",       email: "operations@radiancemobility.in",  phone: "9833778899", address: "Pune, Maharashtra" },
    { clientName: "Mahindra Logistics Ltd",                   companyName: "Mahindra Logistics Ltd",                email: "fleet.ev@mahindralogistics.com",  phone: "9820001234", address: "Worli, Mumbai, Maharashtra" },
    { clientName: "TCI Supply Chain Solutions",               companyName: "TCI Supply Chain Solutions Ltd",        email: "ev.fleet@tciscs.com",             phone: "9810556677", address: "Gurugram, Haryana" },
    { clientName: "Delhivery Ltd",                            companyName: "Delhivery Ltd",                         email: "sustainability@delhivery.com",    phone: "9654332211", address: "Gurugram, Haryana" },
    { clientName: "CONCOR (Container Corporation of India)",  companyName: "CONCOR",                                email: "ev.projects@concorindia.com",     phone: "9711445566", address: "New Delhi" },
    { clientName: "Tata Motors Fleet Solutions",              companyName: "Tata Motors Ltd",                       email: "fleet.ev@tatamotors.com",         phone: "9820667788", address: "Pimpri-Chinchwad, Pune" },
    { clientName: "JSW Logistics",                            companyName: "JSW Logistics Ltd",                     email: "fleet@jswlogistics.in",           phone: "9833990011", address: "Navi Mumbai, Maharashtra" },
    { clientName: "Adani Logistics Ltd",                      companyName: "Adani Logistics Ltd",                   email: "ev.fleet@adanilogistics.com",     phone: "9879556677", address: "Ahmedabad, Gujarat" },
    { clientName: "NTPC Limited",                             companyName: "NTPC Limited",                          email: "ev.procurement@ntpc.co.in",       phone: "9711223344", address: "New Delhi" },
    { clientName: "Ravindra Energy Limited",                  companyName: "Ravindra Energy Limited",               email: "operations@ravindraenergy.com",   phone: "9823445566", address: "Belgaum, Karnataka" },
    { clientName: "MSRTC (Maharashtra State Road Transport)",  companyName: "MSRTC",                                email: "ev.fleet@msrtc.gov.in",           phone: "9890112233", address: "Mumbai, Maharashtra" },
    { clientName: "BEST (Brihanmumbai Electric Supply)",       companyName: "BEST Mumbai",                          email: "evbus@bestundertaking.com",       phone: "9820334455", address: "Mumbai, Maharashtra" },
  ];

  for (const c of clients) {
    await prisma.client.upsert({
      where:  { email: c.email },
      update: { clientName: c.clientName, companyName: c.companyName, phone: c.phone, address: c.address },
      create: { ...c, status: "ACTIVE" },
    });
  }
  console.log(`  ✓ ${clients.length} clients`);

  // ══════════════════════════════════════════════════════
  // 5. BILL OF MATERIALS — EIM products
  // ══════════════════════════════════════════════════════
  const getRMId = async (name) => { const r = await prisma.rawMaterial.findUnique({ where: { name } }); return r?.id || null; };
  const getFPId = async (name) => { const f = await prisma.finishedProduct.findUnique({ where: { name } }); return f?.id || null; };

  const boms = [
    {
      product: "Li-ion Battery Pack 400kWh HCV",
      items: [
        ["Lithium Iron Phosphate Cell (LFP) 3.2V 100Ah",   1250],
        ["Battery Management System (BMS) 72V",              2],
        ["Battery Module Housing Aluminium",                 50],
        ["Battery Pack Enclosure Steel",                      1],
        ["High Voltage Connector 500V",                      12],
        ["Battery Cable 50sqmm High Voltage",                80],
        ["Cell Interconnect Busbar Copper",                 625],
        ["Thermal Management Pad",                          1250],
        ["Thermal Adhesive Sealant",                         15],
        ["Fastener Set M10 Grade 10.9",                    200],
        ["Compressed Air Desiccant Filter",                   4],
      ],
    },
    {
      product: "Li-ion Battery Pack 200kWh Tractor",
      items: [
        ["Lithium Iron Phosphate Cell (LFP) 3.2V 100Ah",   625],
        ["Battery Management System (BMS) 48V",               1],
        ["Battery Module Housing Aluminium",                  25],
        ["Battery Pack Enclosure Steel",                       1],
        ["High Voltage Connector 500V",                        8],
        ["Battery Cable 50sqmm High Voltage",                 50],
        ["Cell Interconnect Busbar Copper",                  312],
        ["Thermal Management Pad",                            625],
        ["Thermal Adhesive Sealant",                            8],
        ["Fastener Set M10 Grade 10.9",                      120],
      ],
    },
    {
      product: "Electric Heavy Commercial Vehicle 40T",
      items: [
        ["Li-ion Battery Pack 400kWh HCV",                    1],
        ["PMSM Electric Motor 150kW",                          1],
        ["Motor Controller 150kW IGBT",                        1],
        ["DC-DC Converter 600V to 24V",                        1],
        ["On-Board Charger (OBC) 22kW",                        1],
        ["Vehicle Control Unit (VCU)",                         1],
        ["Chassis Frame Assembly HCV",                         1],
        ["Front Axle Assembly",                                1],
        ["Rear Axle Assembly",                                 2],
        ["Air Brake System Assembly",                          1],
        ["Wiring Harness Main Vehicle",                        1],
        ["Fastener Set M10 Grade 10.9",                      500],
      ],
    },
    {
      product: "Battery Module Assembly 48V",
      items: [
        ["Lithium Iron Phosphate Cell (LFP) 3.2V 100Ah",    30],
        ["Battery Management System (BMS) 48V",               1],
        ["Battery Module Housing Aluminium",                   1],
        ["Cell Interconnect Busbar Copper",                   30],
        ["Thermal Management Pad",                            30],
        ["High Voltage Connector 500V",                        4],
        ["Fastener Set M10 Grade 10.9",                       20],
      ],
    },
    {
      product: "Battery Swap Station Unit",
      items: [
        ["Battery Swap Mechanism Assembly",                    1],
        ["Swap Station Power Cabinet 150kW",                   1],
        ["Structural Steel Plate IS 2062 6mm",               800],
        ["Aluminium Profile 40x40mm",                         50],
        ["High Voltage Connector 500V",                        8],
        ["Battery Cable 50sqmm High Voltage",                 30],
        ["Fastener Set M10 Grade 10.9",                      200],
      ],
    },
    {
      product: "EV DC Fast Charging Station 150kW",
      items: [
        ["Swap Station Power Cabinet 150kW",                   1],
        ["CCS2 Charging Connector",                            4],
        ["Battery Cable 50sqmm High Voltage",                 20],
        ["Structural Steel Plate IS 2062 6mm",               300],
        ["Aluminium Profile 40x40mm",                         20],
        ["Fastener Set M10 Grade 10.9",                      100],
      ],
    },
  ];

  let bomCount = 0;
  for (const def of boms) {
    const fpId = await getFPId(def.product);
    if (!fpId) { console.warn(`  ⚠ FP not found: ${def.product}`); continue; }
    for (const [rmName, qty] of def.items) {
      const rmId = await getRMId(rmName);
      if (!rmId) { console.warn(`  ⚠ RM not found: ${rmName}`); continue; }
      await prisma.billOfMaterials.upsert({
        where:  { finishedProductId_rawMaterialId: { finishedProductId: fpId, rawMaterialId: rmId } },
        update: { quantityRequired: qty },
        create: { finishedProductId: fpId, rawMaterialId: rmId, quantityRequired: qty },
      });
      bomCount++;
    }
    console.log(`  ✓ BOM: ${def.product}`);
  }
  console.log(`  ✓ ${bomCount} BOM entries total`);

  console.log("\n✅ EIM IMS seed complete.\n");
  console.log("┌──────────────┬──────────────────┬────────────┐");
  console.log("│ Username     │ Password         │ Role       │");
  console.log("├──────────────┼──────────────────┼────────────┤");
  users.forEach(u => console.log(`│ ${u.username.padEnd(12)} │ ${u.password.padEnd(16)} │ ${u.role.padEnd(10)} │`));
  console.log("└──────────────┴──────────────────┴────────────┘");
}

main()
  .catch(e => { console.error("❌ Seed failed:", e.message); process.exit(1); })
  .finally(() => prisma.$disconnect());
