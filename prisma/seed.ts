import { prisma } from "../lib/prisma";

const products = [
  { sku: "DK-1001", name: "Composite Restorative Syringe (A2 Shade)", category: "Restoratives", price: 1250, stock: 15 },
  { sku: "DK-1002", name: "Dental Amalgam Capsules (50 pc)", category: "Restoratives", price: 2400, stock: 8 },
  { sku: "DK-1003", name: "Glass Ionomer Cement Kit", category: "Restoratives", price: 1800, stock: 0 },
  { sku: "DK-1004", name: "Light Cure Bonding Agent (5 ml)", category: "Restoratives", price: 950, stock: 23 },
  { sku: "DK-1005", name: "Endodontic Rotary Files (Assorted)", category: "Endodontics", price: 1650, stock: 5 },
  { sku: "DK-1006", name: "Gutta Percha Points (120 pc)", category: "Endodontics", price: 480, stock: 40 },
  { sku: "DK-1007", name: "Digital Apex Locator", category: "Equipment", price: 18500, stock: 2 },
  { sku: "DK-1008", name: "Orthodontic Metal Brackets (20 pc)", category: "Orthodontics", price: 1350, stock: 12 },
  { sku: "DK-1009", name: "Ortho Elastic Bands (1000 pc)", category: "Orthodontics", price: 320, stock: 60 },
  { sku: "DK-1010", name: "NiTi Archwire (Pack of 10)", category: "Orthodontics", price: 890, stock: 0 },
  { sku: "DK-1011", name: "Dental Explorer Probe (Stainless Steel)", category: "Instruments", price: 210, stock: 75 },
  { sku: "DK-1012", name: "Extraction Forceps (Upper Molar)", category: "Instruments", price: 1450, stock: 9 },
  { sku: "DK-1013", name: "Autoclave Sterilization Pouches (200 pc)", category: "Disposables", price: 650, stock: 30 },
  { sku: "DK-1014", name: "Nitrile Examination Gloves (Box of 100)", category: "Disposables", price: 540, stock: 1 },
  { sku: "DK-1015", name: "Surgical Face Masks (50 pc)", category: "Disposables", price: 180, stock: 0 },
  { sku: "DK-1016", name: "Dental LED Curing Light", category: "Equipment", price: 7200, stock: 4 },
  { sku: "DK-1017", name: "Ultrasonic Scaler Tips (Set of 5)", category: "Equipment", price: 2100, stock: 11 },
  { sku: "DK-1018", name: "Alginate Impression Material (450 g)", category: "Restoratives", price: 420, stock: 18 },
  { sku: "DK-1019", name: "Disposable Saliva Ejectors (100 pc)", category: "Disposables", price: 250, stock: 50 },
  { sku: "DK-1020", name: "Prophylaxis Paste - Mint (200 g)", category: "Disposables", price: 390, stock: 7 },
];

async function main() {
  console.log("Seeding database...");

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: product,
      create: product,
    });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
