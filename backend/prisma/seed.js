// prisma/seed.js — Run with: npm run db:seed
// ─────────────────────────────────────────────────────────────
// Safe to run multiple times — all upserts are keyed by name/email/username.
// Never wipes existing inventory transactions or activity logs.
// ─────────────────────────────────────────────────────────────
"use strict";

const { PrismaClient } = require("@prisma/client");
const bcrypt           = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding NHEC IMS database …\n");

  // ════════════════════════════════════════════════════════════
  // 1. USERS
  //    Upsert by username — safe to re-run, passwords re-hashed.
  // ════════════════════════════════════════════════════════════
  const users = [
    { username: "sandeep", password: "Admin@NHEC2025", role: "ADMIN"  },
    { username: "rohan",   password: "Admin@NHEC2026", role: "ADMIN"  },
    { username: "akshay",  password: "Admin@NHEC2027", role: "ADMIN"  },
    { username: "emp1",    password: "Nhec@Emp1001",   role: "EDITOR" },
    { username: "emp2",    password: "Nhec@Emp1002",   role: "EDITOR" },
    { username: "emp3",    password: "Nhec@Emp1003",   role: "EDITOR" },
    { username: "emp4",    password: "Nhec@Emp1004",   role: "EDITOR" },
    { username: "emp5",    password: "Nhec@Emp1005",   role: "EDITOR" },
    { username: "emp6",    password: "Nhec@Emp1006",   role: "EDITOR" },
    { username: "emp7",    password: "Nhec@Emp1007",   role: "EDITOR" },
    { username: "emp8",    password: "Nhec@Emp1008",   role: "EDITOR" },
    { username: "emp9",    password: "Nhec@Emp1009",   role: "EDITOR" },
    { username: "emp10",   password: "Nhec@Emp1010",   role: "EDITOR" },
  ];

  for (const u of users) {
    const hash = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where:  { username: u.username },
      update: { password: hash, role: u.role },
      create: { username: u.username, password: hash, role: u.role },
    });
    console.log(`  ✓ user: ${u.username.padEnd(10)} (${u.role})`);
  }

  // ════════════════════════════════════════════════════════════
  // 2. CORE RAW MATERIALS — NHEC heavy engineering materials
  //    Upsert by name — quantities only set on create.
  // ════════════════════════════════════════════════════════════
  const coreMaterials = [
    { name: "MS Plate IS 2062 E250 10mm",  category: "Structural Steel",       description: "IS 2062 Grade E250, 10mm thick mild steel plate",        quantity: 5000, unit: "KG",  supplier: "SAIL",                location: "Raw Material Store",   minStock: 500,  price: 62    },
    { name: "SS Sheet SS304 2mm",          category: "Stainless Steel",         description: "SS304, 2mm thick, food grade stainless steel sheet",     quantity: 800,  unit: "KG",  supplier: "JSW Steel",           location: "Raw Material Store",   minStock: 100,  price: 285   },
    { name: "MS Round Bar 40mm",           category: "Structural Steel",       description: "40mm diameter mild steel round bar",                     quantity: 1200, unit: "KG",  supplier: "SAIL",                location: "Raw Material Store",   minStock: 200,  price: 68    },
    { name: "Welding Electrode E7018 3.15mm", category: "Welding Consumables", description: "E7018 low hydrogen electrode 3.15mm",                   quantity: 500,  unit: "KG",  supplier: "D&H Welding",         location: "Consumables Store",    minStock: 50,   price: 220   },
    { name: "Bearing 6205-2RS",            category: "Mechanical Components",  description: "Deep groove ball bearing 6205-2RS",                      quantity: 48,   unit: "PCS", supplier: "SKF India",           location: "Mechanical Store",     minStock: 10,   price: 380   },
    { name: "Industrial Motor 5HP 3Phase", category: "Electrical",             description: "5HP 3-phase induction motor 1440RPM",                    quantity: 6,    unit: "PCS", supplier: "Kirloskar Electric",  location: "Electrical Store",     minStock: 2,    price: 18500 },
  ];

  for (const rm of coreMaterials) {
    const { quantity, ...meta } = rm;
    await prisma.rawMaterial.upsert({
      where:  { name: rm.name },
      update: { ...meta },
      create: { ...meta, quantity },
    });
  }
  console.log(`\n  ✓ ${coreMaterials.length} core raw materials`);

  // ════════════════════════════════════════════════════════════
  // 3. BOM RAW MATERIALS — specific materials for NHEC BOMs
  //    Same upsert strategy — quantity only set on first create.
  // ════════════════════════════════════════════════════════════
  const bomMaterials = [
    { name: "MS Structural Channel ISMC150", category: "Structural Steel",     description: "ISMC 150 mild steel channel",                             quantity: 2000, unit: "KG",  supplier: "SAIL",                location: "Raw Material Store",   minStock: 300, price: 65   },
    { name: "MS Angle ISA 65x65x6",         category: "Structural Steel",     description: "ISA 65x65x6mm equal angle mild steel",                   quantity: 1500, unit: "KG",  supplier: "SAIL",                location: "Raw Material Store",   minStock: 200, price: 63   },
    { name: "Conveyor Belt 500mm",           category: "Mechanical Components",description: "500mm wide rubber conveyor belt",                         quantity: 60,   unit: "MTR", supplier: "Fenner India",         location: "Mechanical Store",     minStock: 10,  price: 1200 },
    { name: "Gear Motor 1.5kW",             category: "Electrical",           description: "1.5kW helical gear motor 25RPM",                          quantity: 8,    unit: "PCS", supplier: "Elecon Engineering",  location: "Electrical Store",     minStock: 2,   price: 22000},
    { name: "MIG Welding Wire 1.2mm",        category: "Welding Consumables",  description: "ER70S-6 MIG wire 1.2mm 15kg spool",                      quantity: 120,  unit: "KG",  supplier: "D&H Welding",         location: "Consumables Store",    minStock: 20,  price: 195  },
    { name: "Argon Gas Cylinder",            category: "Welding Consumables",  description: "99.99% pure argon 47L cylinder",                          quantity: 15,   unit: "CYL", supplier: "Linde India",          location: "Consumables Store",    minStock: 3,   price: 1800 },
    { name: "Industrial Paint Epoxy",        category: "Surface Finishing",    description: "2-component epoxy paint industrial grey",                 quantity: 200,  unit: "LTR", supplier: "Berger Paints",       location: "Consumables Store",    minStock: 30,  price: 420  },
    { name: "Fastener Set M16x50",           category: "Hardware",             description: "M16x50mm hex bolt nut washer set",                        quantity: 2000, unit: "SET", supplier: "Sundram Fasteners",   location: "Hardware Store",       minStock: 200, price: 35   },
    { name: "Drive Pulley 500mm",            category: "Mechanical Components",description: "500mm dia lagged drive pulley for conveyor",              quantity: 6,    unit: "PCS", supplier: "Rexnord India",       location: "Mechanical Store",     minStock: 2,   price: 8500 },
    { name: "SS316L Plate 3mm",              category: "Stainless Steel",      description: "SS316L corrosion resistant plate 3mm",                    quantity: 400,  unit: "KG",  supplier: "JSW Steel",           location: "Raw Material Store",   minStock: 50,  price: 320  },
    { name: "Temperature Sensor PT100",      category: "Instrumentation",      description: "PT100 RTD temperature sensor 0-200C",                     quantity: 20,   unit: "PCS", supplier: "Endress+Hauser",      location: "Instrument Store",     minStock: 4,   price: 2800 },
    { name: "Sanitary Valve 2inch",          category: "Dairy Components",     description: "SS316 2-inch sanitary butterfly valve",                   quantity: 24,   unit: "PCS", supplier: "Alfa Laval India",    location: "Mechanical Store",     minStock: 4,   price: 4200 },
  ];

  for (const rm of bomMaterials) {
    const { quantity, ...meta } = rm;
    await prisma.rawMaterial.upsert({
      where:  { name: rm.name },
      update: { ...meta },
      create: { ...meta, quantity },
    });
  }
  console.log(`  ✓ ${bomMaterials.length} BOM raw materials`);

  // ════════════════════════════════════════════════════════════
  // 4. FINISHED PRODUCTS — NHEC heavy engineering machinery
  // ════════════════════════════════════════════════════════════
  const finishedProducts = [
    { name: "Sugar Storage Silo 50MT",       qty: 0, unit: "UNIT", category: "Sugar Machinery",  minStock: 1, price: 850000, status: "ACTIVE" },
    { name: "Belt Conveyor Assembly 10m",    qty: 0, unit: "UNIT", category: "Sugar Machinery",  minStock: 1, price: 320000, status: "ACTIVE" },
    { name: "Milk Storage Tank 5000L",       qty: 0, unit: "UNIT", category: "Dairy Machinery",  minStock: 1, price: 480000, status: "ACTIVE" },
    { name: "Sugar Elevator Assembly",       qty: 0, unit: "UNIT", category: "Sugar Machinery",  minStock: 1, price: 280000, status: "ACTIVE" },
    { name: "Industrial Structural Frame",   qty: 2, unit: "UNIT", category: "Fabrication",      minStock: 1, price: 95000,  status: "ACTIVE" },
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

  // ════════════════════════════════════════════════════════════
  // 5. CLIENTS — NHEC sugar/dairy/heavy engineering clients
  // ════════════════════════════════════════════════════════════
  const clients = [
    { clientName: "KCP Sugar & Industries",                                companyName: "KCP Sugar & Industries Ltd",                           email: "kcp.talegaon@kcpsugar.com",        phone: "9850112233", address: "Talegaon Dabhade, Pune" },
    { clientName: "Bajaj Hindusthan Sugar",                               companyName: "Bajaj Hindusthan Sugar Ltd",                           email: "inventory@bajajhindusthan.com",    phone: "9823445566", address: "Loni, Ahmednagar" },
    { clientName: "Maharashtra State Cooperative Sugar Factories Federation", companyName: "MSCSFF",                                          email: "procurement@mscsfed.com",          phone: "9890123456", address: "Pune, Maharashtra" },
    { clientName: "IDMC Limited",                                         companyName: "IDMC Limited",                                        email: "stores@idmclimited.com",           phone: "9712345678", address: "Anand, Gujarat" },
    { clientName: "Dalmia Bharat Sugar",                                  companyName: "Dalmia Bharat Sugar Industries Ltd",                   email: "spares.pune@dalmiabharat.com",     phone: "9881122334", address: "Pune, Maharashtra" },
    { clientName: "Triveni Engineering",                                  companyName: "Triveni Engineering & Industries Ltd",                 email: "purchase@triveniengineering.com",  phone: "9456789012", address: "Muzaffarnagar, UP" },
    { clientName: "Walchandnagar Industries",                             companyName: "Walchandnagar Industries Ltd",                        email: "procurement@walchandnagar.com",    phone: "9823567890", address: "Walchandnagar, Pune" },
    { clientName: "Praj Industries",                                      companyName: "Praj Industries Ltd",                                 email: "materials@praj.net",               phone: "9922334455", address: "Hadapsar, Pune" },
    { clientName: "Vasantdada Sugar Institute",                           companyName: "Vasantdada Sugar Institute",                          email: "vsi.stores@vsisugar.com",          phone: "9988776655", address: "Manjari, Pune" },
  ];

  for (const c of clients) {
    await prisma.client.upsert({
      where:  { email: c.email },
      update: { clientName: c.clientName, companyName: c.companyName, phone: c.phone, address: c.address },
      create: { ...c, status: "ACTIVE" },
    });
  }
  console.log(`  ✓ ${clients.length} clients`);

  // ════════════════════════════════════════════════════════════
  // 6. BILL OF MATERIALS — realistic NHEC manufacturing BOMs
  // ════════════════════════════════════════════════════════════
  // Helper: look up IDs
  async function getRMId(name) {
    const rm = await prisma.rawMaterial.findUnique({ where: { name } });
    if (!rm) throw new Error(`Raw material not found: ${name}`);
    return rm.id;
  }
  async function getFPId(name) {
    const fp = await prisma.finishedProduct.findUnique({ where: { name } });
    if (!fp) throw new Error(`Finished product not found: ${name}`);
    return fp.id;
  }

  const bomDefs = [
    {
      product: "Sugar Storage Silo 50MT",
      items: [
        { rm: "MS Plate IS 2062 E250 10mm",     qty: 3000 },
        { rm: "MS Structural Channel ISMC150",  qty: 500  },
        { rm: "MS Angle ISA 65x65x6",           qty: 300  },
        { rm: "Welding Electrode E7018 3.15mm", qty: 80   },
        { rm: "Industrial Paint Epoxy",         qty: 60   },
        { rm: "Fastener Set M16x50",            qty: 500  },
      ],
    },
    {
      product: "Belt Conveyor Assembly 10m",
      items: [
        { rm: "MS Structural Channel ISMC150",  qty: 200 },
        { rm: "Conveyor Belt 500mm",            qty: 20  },
        { rm: "Drive Pulley 500mm",             qty: 2   },
        { rm: "Gear Motor 1.5kW",              qty: 1   },
        { rm: "Bearing 6205-2RS",              qty: 8   },
        { rm: "Fastener Set M16x50",           qty: 100 },
      ],
    },
    {
      product: "Milk Storage Tank 5000L",
      items: [
        { rm: "SS Sheet SS304 2mm",            qty: 400 },
        { rm: "SS316L Plate 3mm",              qty: 100 },
        { rm: "Sanitary Valve 2inch",          qty: 4   },
        { rm: "Temperature Sensor PT100",      qty: 2   },
        { rm: "MIG Welding Wire 1.2mm",        qty: 20  },
        { rm: "Argon Gas Cylinder",            qty: 3   },
      ],
    },
    {
      product: "Sugar Elevator Assembly",
      items: [
        { rm: "MS Plate IS 2062 E250 10mm",     qty: 800 },
        { rm: "MS Structural Channel ISMC150",  qty: 300 },
        { rm: "Industrial Motor 5HP 3Phase",    qty: 1   },
        { rm: "Bearing 6205-2RS",              qty: 6   },
        { rm: "Welding Electrode E7018 3.15mm", qty: 30  },
        { rm: "Fastener Set M16x50",           qty: 200 },
      ],
    },
    {
      product: "Industrial Structural Frame",
      items: [
        { rm: "MS Plate IS 2062 E250 10mm",     qty: 500 },
        { rm: "MS Angle ISA 65x65x6",           qty: 200 },
        { rm: "MS Round Bar 40mm",             qty: 100 },
        { rm: "Welding Electrode E7018 3.15mm", qty: 20  },
        { rm: "Industrial Paint Epoxy",         qty: 20  },
      ],
    },
  ];

  let bomCount = 0;
  for (const def of bomDefs) {
    const fpId = await getFPId(def.product);
    for (const item of def.items) {
      const rmId = await getRMId(item.rm);
      await prisma.billOfMaterials.upsert({
        where:  { finishedProductId_rawMaterialId: { finishedProductId: fpId, rawMaterialId: rmId } },
        update: { quantityRequired: item.qty },
        create: { finishedProductId: fpId, rawMaterialId: rmId, quantityRequired: item.qty },
      });
      bomCount++;
    }
  }
  console.log(`  ✓ ${bomCount} BOM entries across ${bomDefs.length} products`);

  // ════════════════════════════════════════════════════════════
  // DONE
  // ════════════════════════════════════════════════════════════
  console.log("\n✅ Seed complete.\n");
  console.log("┌─────────────────────────────────────────────────────┐");
  console.log("│                 LOGIN CREDENTIALS                   │");
  console.log("├──────────────┬────────────────┬────────────────────┤");
  console.log("│ Username     │ Password       │ Role               │");
  console.log("├──────────────┼────────────────┼────────────────────┤");
  for (const u of users) {
    console.log(`│ ${u.username.padEnd(12)} │ ${u.password.padEnd(14)} │ ${u.role.padEnd(18)} │`);
  }
  console.log("└──────────────┴────────────────┴────────────────────┘");
}

main()
  .catch(e => { console.error("❌ Seed failed:", e.message); process.exit(1); })
  .finally(() => prisma.$disconnect());
