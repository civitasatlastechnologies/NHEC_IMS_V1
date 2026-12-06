// prisma/seed.js — Run with: npm run db:seed
// ─────────────────────────────────────────────────────────────
// NHEC IMS — Full seed for National Heavy Engineering Cooperative Limited
// Safe to re-run — all upserts keyed by name/email/username.
// Live stock quantities never overwritten on re-run.
// ─────────────────────────────────────────────────────────────
"use strict";

const { PrismaClient } = require("@prisma/client");
const bcrypt           = require("bcryptjs");
const prisma           = new PrismaClient();

async function main() {
  console.log("🌱 Seeding NHEC IMS database …\n");

  // ══════════════════════════════════════════════════════
  // 1. USERS
  // ══════════════════════════════════════════════════════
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
  }
  console.log(`  ✓ ${users.length} users`);

  // ══════════════════════════════════════════════════════
  // 2. RAW MATERIALS — 38 NHEC heavy engineering materials
  // ══════════════════════════════════════════════════════
  const rawMaterials = [
    // Structural Steel
    { name: "MS Plate IS 2062 E250 10mm",        category: "Structural Steel",      description: "IS 2062 Grade E250 10mm thick mild steel plate",        quantity: 5000,  unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 500,  price: 62    },
    { name: "MS Structural Channel ISMC150",      category: "Structural Steel",      description: "ISMC 150 mild steel channel for frames and conveyors",   quantity: 2000,  unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 300,  price: 65    },
    { name: "MS Angle ISA 65x65x6",               category: "Structural Steel",      description: "ISA 65x65x6mm equal angle mild steel",                   quantity: 1500,  unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 200,  price: 63    },
    { name: "MS Round Bar 40mm",                  category: "Structural Steel",      description: "40mm diameter mild steel round bar",                     quantity: 1200,  unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 200,  price: 68    },
    { name: "MS I-Beam ISMB 200",                 category: "Structural Steel",      description: "ISMB 200 mild steel I-beam for heavy structures",         quantity: 1000,  unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 150,  price: 68    },
    { name: "MS Flat Bar 50x6mm",                 category: "Structural Steel",      description: "50x6mm mild steel flat bar IS 2062",                     quantity: 800,   unit: "KG",  supplier: "SAIL",                  location: "Raw Material Store",  minStock: 100,  price: 65    },
    { name: "MS Pipe 4 inch Sch 40",              category: "Structural Steel",      description: "4-inch medium duty MS pipe schedule 40",                 quantity: 500,   unit: "MTR", supplier: "Jindal Steel",           location: "Raw Material Store",  minStock: 50,   price: 850   },
    // Stainless Steel
    { name: "SS Sheet SS304 2mm",                 category: "Stainless Steel",       description: "SS304 2mm thick food-grade stainless steel sheet",        quantity: 800,   unit: "KG",  supplier: "JSW Steel",              location: "Raw Material Store",  minStock: 100,  price: 285   },
    { name: "SS316L Plate 3mm",                   category: "Stainless Steel",       description: "SS316L corrosion-resistant plate 3mm",                   quantity: 400,   unit: "KG",  supplier: "JSW Steel",              location: "Raw Material Store",  minStock: 50,   price: 320   },
    { name: "SS304 Round Bar 50mm",               category: "Stainless Steel",       description: "SS304 stainless round bar 50mm diameter",                quantity: 200,   unit: "KG",  supplier: "Bhansali Steel",         location: "Raw Material Store",  minStock: 30,   price: 380   },
    { name: "GI Sheet 1.6mm",                     category: "Sheet Metal",           description: "Galvanised iron sheet 1.6mm thick",                      quantity: 300,   unit: "KG",  supplier: "JSW Steel",              location: "Raw Material Store",  minStock: 50,   price: 95    },
    // Mechanical
    { name: "Bearing 6205-2RS",                   category: "Mechanical Components", description: "Deep groove ball bearing 6205-2RS 25mm bore",            quantity: 48,    unit: "PCS", supplier: "SKF India",              location: "Mechanical Store",    minStock: 10,   price: 380   },
    { name: "Bearing 6305-2RS",                   category: "Mechanical Components", description: "Deep groove ball bearing 6305-2RS for heavier shafts",   quantity: 30,    unit: "PCS", supplier: "SKF India",              location: "Mechanical Store",    minStock: 6,    price: 520   },
    { name: "Conveyor Belt 500mm",                category: "Mechanical Components", description: "500mm wide rubber conveyor belt",                        quantity: 60,    unit: "MTR", supplier: "Fenner India",           location: "Mechanical Store",    minStock: 10,   price: 1200  },
    { name: "Drive Pulley 500mm",                 category: "Mechanical Components", description: "500mm dia lagged drive pulley for belt conveyor",         quantity: 6,     unit: "PCS", supplier: "Rexnord India",          location: "Mechanical Store",    minStock: 2,    price: 8500  },
    { name: "Shaft Coupling Flexible",            category: "Mechanical Components", description: "Flexible jaw coupling for motor-gearbox",                quantity: 12,    unit: "PCS", supplier: "Rexnord India",          location: "Mechanical Store",    minStock: 3,    price: 2200  },
    { name: "V-Belt A-Section",                   category: "Mechanical Components", description: "V-belt A-section power transmission",                    quantity: 50,    unit: "PCS", supplier: "Gates India",             location: "Mechanical Store",    minStock: 10,   price: 180   },
    { name: "Hydraulic Cylinder 50mm",            category: "Mechanical Components", description: "50mm bore hydraulic cylinder 300mm stroke",              quantity: 4,     unit: "PCS", supplier: "Parker Hannifin",        location: "Mechanical Store",    minStock: 1,    price: 12500 },
    { name: "Mechanical Seal 25mm",               category: "Mechanical Components", description: "Single mechanical seal 25mm shaft for pumps",            quantity: 20,    unit: "PCS", supplier: "EagleBurgmann India",    location: "Mechanical Store",    minStock: 4,    price: 1800  },
    // Electrical
    { name: "Industrial Motor 5HP 3Phase",        category: "Electrical",            description: "5HP 3-phase induction motor 1440RPM",                   quantity: 6,     unit: "PCS", supplier: "Kirloskar Electric",     location: "Electrical Store",    minStock: 2,    price: 18500 },
    { name: "Gear Motor 1.5kW",                   category: "Electrical",            description: "1.5kW helical gear motor 25RPM output",                  quantity: 8,     unit: "PCS", supplier: "Elecon Engineering",     location: "Electrical Store",    minStock: 2,    price: 22000 },
    { name: "Copper Cable 4sqmm",                 category: "Electrical",            description: "3-core copper flexible cable 4 sq mm",                  quantity: 500,   unit: "MTR", supplier: "Polycab India",          location: "Electrical Store",    minStock: 50,   price: 125   },
    { name: "MCB 32A Single Pole",                category: "Electrical",            description: "32A single pole MCB Type C 10kA",                        quantity: 20,    unit: "PCS", supplier: "Legrand India",          location: "Electrical Store",    minStock: 4,    price: 420   },
    { name: "VFD 5HP 3Phase",                     category: "Electrical",            description: "5HP variable frequency drive 3-phase 415V",              quantity: 4,     unit: "PCS", supplier: "ABB India",              location: "Electrical Store",    minStock: 1,    price: 22000 },
    { name: "Contactor 25A",                      category: "Electrical",            description: "25A electromagnetic contactor 240V coil",                quantity: 15,    unit: "PCS", supplier: "Siemens India",          location: "Electrical Store",    minStock: 3,    price: 850   },
    // Welding Consumables
    { name: "Welding Electrode E7018 3.15mm",     category: "Welding Consumables",   description: "E7018 low hydrogen electrode 3.15mm",                    quantity: 500,   unit: "KG",  supplier: "D&H Welding",            location: "Consumables Store",   minStock: 50,   price: 220   },
    { name: "Welding Electrode E6013 3.15mm",     category: "Welding Consumables",   description: "E6013 general purpose electrode 3.15mm",                 quantity: 300,   unit: "KG",  supplier: "D&H Welding",            location: "Consumables Store",   minStock: 30,   price: 180   },
    { name: "MIG Welding Wire 1.2mm",             category: "Welding Consumables",   description: "ER70S-6 MIG wire 1.2mm 15kg spool",                      quantity: 120,   unit: "KG",  supplier: "D&H Welding",            location: "Consumables Store",   minStock: 20,   price: 195   },
    { name: "Argon Gas Cylinder",                 category: "Welding Consumables",   description: "99.99% pure argon 47L cylinder for TIG welding",         quantity: 15,    unit: "CYL", supplier: "Linde India",            location: "Consumables Store",   minStock: 3,    price: 1800  },
    { name: "CO2 Gas Cylinder",                   category: "Welding Consumables",   description: "CO2 gas 47L cylinder for MIG welding",                   quantity: 10,    unit: "CYL", supplier: "Linde India",            location: "Consumables Store",   minStock: 2,    price: 1200  },
    // Surface Finishing
    { name: "Industrial Paint Epoxy",             category: "Surface Finishing",     description: "2-component epoxy paint industrial grey",                quantity: 200,   unit: "LTR", supplier: "Berger Paints",          location: "Consumables Store",   minStock: 30,   price: 420   },
    { name: "Industrial Primer Red Oxide",        category: "Surface Finishing",     description: "Red oxide primer for steel anti-corrosion",              quantity: 100,   unit: "LTR", supplier: "Berger Paints",          location: "Consumables Store",   minStock: 20,   price: 185   },
    // Hardware
    { name: "Fastener Set M16x50",               category: "Hardware",              description: "M16x50mm hex bolt nut washer set Grade 8.8",             quantity: 2000,  unit: "SET", supplier: "Sundram Fasteners",      location: "Hardware Store",      minStock: 200,  price: 35    },
    { name: "PTFE Thread Seal Tape",             category: "Hardware",              description: "12mm PTFE thread seal tape for pipe fittings",           quantity: 200,   unit: "PCS", supplier: "Pidilite Industries",    location: "Hardware Store",      minStock: 30,   price: 18    },
    // Consumables
    { name: "Grinding Wheel 230mm",              category: "Consumables",           description: "Depressed centre grinding wheel 230x6mm",                quantity: 100,   unit: "PCS", supplier: "Saint-Gobain Abrasives", location: "Consumables Store",   minStock: 20,   price: 85    },
    { name: "Cutting Disc 230mm",                category: "Consumables",           description: "Thin cutting disc 230x2mm inox",                         quantity: 150,   unit: "PCS", supplier: "Saint-Gobain Abrasives", location: "Consumables Store",   minStock: 30,   price: 55    },
    // Dairy / Instrumentation
    { name: "Sanitary Valve 2inch",              category: "Dairy Components",      description: "SS316 2-inch sanitary butterfly valve for milk tanks",   quantity: 24,    unit: "PCS", supplier: "Alfa Laval India",       location: "Mechanical Store",    minStock: 4,    price: 4200  },
    { name: "Temperature Sensor PT100",          category: "Instrumentation",       description: "PT100 RTD temperature sensor 0-200C for dairy tanks",   quantity: 20,    unit: "PCS", supplier: "Endress+Hauser",         location: "Instrument Store",    minStock: 4,    price: 2800  },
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
  // 3. FINISHED PRODUCTS — 10 NHEC machinery products
  // ══════════════════════════════════════════════════════
  const finishedProducts = [
    { name: "Sugar Storage Silo 50MT",          qty: 0, unit: "UNIT", category: "Sugar Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 850000,  status: "ACTIVE" },
    { name: "Belt Conveyor Assembly 10m",        qty: 0, unit: "UNIT", category: "Sugar Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 320000,  status: "ACTIVE" },
    { name: "Sugar Elevator Assembly",           qty: 0, unit: "UNIT", category: "Sugar Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 280000,  status: "ACTIVE" },
    { name: "Sugar Cane Crusher Assembly",       qty: 0, unit: "UNIT", category: "Sugar Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 650000,  status: "ACTIVE" },
    { name: "Chain Conveyor Assembly 15m",       qty: 0, unit: "UNIT", category: "Sugar Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 285000,  status: "ACTIVE" },
    { name: "Milk Storage Tank 5000L",           qty: 0, unit: "UNIT", category: "Dairy Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 480000,  status: "ACTIVE" },
    { name: "Dairy Milk Chilling Unit 2000L",    qty: 0, unit: "UNIT", category: "Dairy Machinery",  location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 380000,  status: "ACTIVE" },
    { name: "Industrial Fire Tube Boiler 3TPH",  qty: 0, unit: "UNIT", category: "Boilers",          location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 2200000, status: "ACTIVE" },
    { name: "Industrial Structural Frame",       qty: 2, unit: "UNIT", category: "Fabrication",      location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 95000,   status: "ACTIVE" },
    { name: "MS Fabricated Bin 10MT",            qty: 1, unit: "UNIT", category: "Fabrication",      location: "Finished Goods Store", supplier: "NHEC Manufacturing", minStock: 1, price: 145000,  status: "ACTIVE" },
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
  // 4. CLIENTS — 21 NHEC industry clients
  // ══════════════════════════════════════════════════════
  const clients = [
    { clientName: "KCP Sugar & Industries Ltd",             companyName: "KCP Sugar & Industries Ltd",             email: "kcp.talegaon@kcpsugar.com",           phone: "9850112233", address: "Talegaon Dabhade, Pune" },
    { clientName: "Bajaj Hindusthan Sugar Ltd",              companyName: "Bajaj Hindusthan Sugar Ltd",             email: "inventory@bajajhindusthan.com",        phone: "9823445566", address: "Loni, Ahmednagar" },
    { clientName: "MSCSFF",                                  companyName: "Maharashtra State Cooperative Sugar Factories Federation", email: "procurement@mscsfed.com", phone: "9890123456", address: "Pune, Maharashtra" },
    { clientName: "IDMC Limited",                            companyName: "IDMC Limited",                           email: "stores@idmclimited.com",               phone: "9712345678", address: "Anand, Gujarat" },
    { clientName: "Dalmia Bharat Sugar Industries",          companyName: "Dalmia Bharat Sugar Industries Ltd",     email: "spares.pune@dalmiabharat.com",         phone: "9881122334", address: "Pune, Maharashtra" },
    { clientName: "Triveni Engineering & Industries",        companyName: "Triveni Engineering & Industries Ltd",   email: "purchase@triveniengineering.com",      phone: "9456789012", address: "Muzaffarnagar, UP" },
    { clientName: "Walchandnagar Industries Ltd",            companyName: "Walchandnagar Industries Ltd",           email: "procurement@walchandnagar.com",        phone: "9823567890", address: "Walchandnagar, Pune" },
    { clientName: "Praj Industries Ltd",                     companyName: "Praj Industries Ltd",                    email: "materials@praj.net",                   phone: "9922334455", address: "Hadapsar, Pune" },
    { clientName: "Vasantdada Sugar Institute",              companyName: "Vasantdada Sugar Institute",             email: "vsi.stores@vsisugar.com",              phone: "9988776655", address: "Manjari, Pune" },
    { clientName: "Shree Renuka Sugars Ltd",                 companyName: "Shree Renuka Sugars Ltd",                email: "purchase@shreerenuka.com",             phone: "9823001122", address: "Belgaum, Karnataka" },
    { clientName: "Godavari Biorefineries Ltd",              companyName: "Godavari Biorefineries Ltd",             email: "stores@godavaribio.com",               phone: "9890223344", address: "Sameerwadi, Bagalkot" },
    { clientName: "Nira Bhima SSK",                          companyName: "Nira Bhima Sahakari Sakhar Karkhana",   email: "procurement@nirabima.com",             phone: "9823445677", address: "Nira, Purandar, Pune" },
    { clientName: "Daund Sugar Ltd",                         companyName: "Daund Sugar Ltd",                        email: "materials@daundsugar.com",             phone: "9881556677", address: "Daund, Pune" },
    { clientName: "Nandi Co-op Sugar Factory Ltd",           companyName: "Nandi Co-op Sugar Factory Ltd",          email: "stores@nandisugar.com",                phone: "9456112233", address: "Kopargaon, Ahmednagar" },
    { clientName: "Chitale Dairy",                           companyName: "Chitale Bandhu Mithaiwale Pvt Ltd",      email: "engineering@chitaledairy.com",         phone: "9822334455", address: "Bhilawadi, Sangli" },
    { clientName: "Dynamix Dairy Industries Ltd",            companyName: "Dynamix Dairy Industries Ltd",           email: "purchase@dynamixdairy.com",            phone: "9765443322", address: "Baramati, Pune" },
    { clientName: "MRSSM",                                   companyName: "Maharashtra Rajya Sahakari Sakhar Mahasangh", email: "procurement@mrssm.com",          phone: "9890667788", address: "Pune, Maharashtra" },
    { clientName: "Cement Corporation of India Ltd",         companyName: "Cement Corporation of India Ltd",        email: "purchase@cciindia.com",                phone: "9711223344", address: "New Delhi" },
    { clientName: "Wind World India Ltd",                    companyName: "Wind World India Ltd",                   email: "spares@windworld.in",                  phone: "9823112233", address: "Pune, Maharashtra" },
    { clientName: "MAHADISCOM",                              companyName: "Maharashtra State Electricity Distribution Co.", email: "materials@mahadiscom.in",       phone: "9820001122", address: "Mumbai, Maharashtra" },
    { clientName: "Pune District Central Co-op Bank",        companyName: "PDCCB",                                  email: "admin@pdccb.com",                      phone: "9823778899", address: "Shivajinagar, Pune" },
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
  // 5. BILL OF MATERIALS — 101 entries across 10 products
  // ══════════════════════════════════════════════════════
  const getRMId = async (name) => { const r = await prisma.rawMaterial.findUnique({ where: { name } }); return r?.id || null; };
  const getFPId = async (name) => { const f = await prisma.finishedProduct.findUnique({ where: { name } }); return f?.id || null; };

  const boms = [
    { product: "Sugar Storage Silo 50MT",        items: [["MS Plate IS 2062 E250 10mm",3000],["MS Structural Channel ISMC150",500],["MS Angle ISA 65x65x6",300],["MS Flat Bar 50x6mm",150],["Welding Electrode E7018 3.15mm",80],["MIG Welding Wire 1.2mm",20],["Industrial Paint Epoxy",60],["Industrial Primer Red Oxide",30],["Fastener Set M16x50",500],["Grinding Wheel 230mm",20]] },
    { product: "Belt Conveyor Assembly 10m",      items: [["MS Structural Channel ISMC150",200],["MS Plate IS 2062 E250 10mm",150],["Conveyor Belt 500mm",20],["Drive Pulley 500mm",2],["Gear Motor 1.5kW",1],["Bearing 6205-2RS",8],["Welding Electrode E7018 3.15mm",30],["Fastener Set M16x50",100],["Industrial Paint Epoxy",20],["Copper Cable 4sqmm",20]] },
    { product: "Sugar Elevator Assembly",         items: [["MS Plate IS 2062 E250 10mm",800],["MS Structural Channel ISMC150",300],["MS Round Bar 40mm",100],["Industrial Motor 5HP 3Phase",1],["Bearing 6205-2RS",6],["Welding Electrode E7018 3.15mm",30],["Fastener Set M16x50",200],["Industrial Paint Epoxy",25],["V-Belt A-Section",4]] },
    { product: "Sugar Cane Crusher Assembly",     items: [["MS Plate IS 2062 E250 10mm",1200],["MS Round Bar 40mm",400],["MS I-Beam ISMB 200",500],["Bearing 6205-2RS",12],["Bearing 6305-2RS",8],["Gear Motor 1.5kW",2],["Industrial Motor 5HP 3Phase",1],["Welding Electrode E7018 3.15mm",60],["Fastener Set M16x50",400],["V-Belt A-Section",6],["Shaft Coupling Flexible",2],["Industrial Paint Epoxy",40]] },
    { product: "Chain Conveyor Assembly 15m",     items: [["MS Structural Channel ISMC150",350],["MS Plate IS 2062 E250 10mm",300],["MS Angle ISA 65x65x6",150],["Bearing 6205-2RS",10],["Gear Motor 1.5kW",1],["Drive Pulley 500mm",2],["Welding Electrode E7018 3.15mm",40],["Fastener Set M16x50",150],["Industrial Paint Epoxy",30],["Copper Cable 4sqmm",20],["Contactor 25A",2]] },
    { product: "Milk Storage Tank 5000L",         items: [["SS Sheet SS304 2mm",400],["SS316L Plate 3mm",100],["SS304 Round Bar 50mm",50],["Sanitary Valve 2inch",4],["Temperature Sensor PT100",2],["MIG Welding Wire 1.2mm",20],["Argon Gas Cylinder",3],["PTFE Thread Seal Tape",20],["Fastener Set M16x50",100]] },
    { product: "Dairy Milk Chilling Unit 2000L",  items: [["SS Sheet SS304 2mm",300],["SS316L Plate 3mm",80],["SS304 Round Bar 50mm",50],["Sanitary Valve 2inch",6],["Temperature Sensor PT100",4],["MIG Welding Wire 1.2mm",15],["Argon Gas Cylinder",4],["Industrial Motor 5HP 3Phase",1],["Mechanical Seal 25mm",2],["Copper Cable 4sqmm",30],["PTFE Thread Seal Tape",20],["Fastener Set M16x50",100]] },
    { product: "Industrial Fire Tube Boiler 3TPH",items: [["MS Plate IS 2062 E250 10mm",2500],["MS Pipe 4 inch Sch 40",150],["MS Round Bar 40mm",200],["MS Structural Channel ISMC150",400],["Welding Electrode E7018 3.15mm",120],["MIG Welding Wire 1.2mm",40],["Argon Gas Cylinder",5],["Industrial Paint Epoxy",80],["Industrial Primer Red Oxide",40],["Fastener Set M16x50",300],["Industrial Motor 5HP 3Phase",1],["Copper Cable 4sqmm",50],["MCB 32A Single Pole",4]] },
    { product: "Industrial Structural Frame",     items: [["MS Plate IS 2062 E250 10mm",500],["MS Angle ISA 65x65x6",200],["MS Round Bar 40mm",100],["MS Flat Bar 50x6mm",100],["Welding Electrode E6013 3.15mm",20],["Industrial Primer Red Oxide",20],["Industrial Paint Epoxy",25],["Fastener Set M16x50",100]] },
    { product: "MS Fabricated Bin 10MT",          items: [["MS Plate IS 2062 E250 10mm",800],["MS Structural Channel ISMC150",200],["MS Angle ISA 65x65x6",100],["Welding Electrode E6013 3.15mm",30],["Industrial Primer Red Oxide",20],["Industrial Paint Epoxy",25],["Fastener Set M16x50",100]] },
  ];

  let bomCount = 0;
  for (const def of boms) {
    const fpId = await getFPId(def.product);
    if (!fpId) continue;
    for (const [rmName, qty] of def.items) {
      const rmId = await getRMId(rmName);
      if (!rmId) continue;
      await prisma.billOfMaterials.upsert({
        where:  { finishedProductId_rawMaterialId: { finishedProductId: fpId, rawMaterialId: rmId } },
        update: { quantityRequired: qty },
        create: { finishedProductId: fpId, rawMaterialId: rmId, quantityRequired: qty },
      });
      bomCount++;
    }
  }
  console.log(`  ✓ ${bomCount} BOM entries`);

  // ══════════════════════════════════════════════════════
  // DONE
  // ══════════════════════════════════════════════════════
  console.log("\n✅ NHEC IMS seed complete.\n");
  console.log("┌──────────────┬──────────────────┬────────────┐");
  console.log("│ Username     │ Password         │ Role       │");
  console.log("├──────────────┼──────────────────┼────────────┤");
  users.forEach(u => console.log(`│ ${u.username.padEnd(12)} │ ${u.password.padEnd(16)} │ ${u.role.padEnd(10)} │`));
  console.log("└──────────────┴──────────────────┴────────────┘");
}

main()
  .catch(e => { console.error("❌ Seed failed:", e.message); process.exit(1); })
  .finally(() => prisma.$disconnect());
