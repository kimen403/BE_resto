const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting to seed database...");

  // 1. Clear existing data (optional - hati-hati di production!)
  console.log("🗑️  Clearing existing data...");
  await prisma.orderItemStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.diningSession.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.menuCategory.deleteMany();
  await prisma.restaurantTable.deleteMany();
  await prisma.user.deleteMany();

  // 2. Insert Restaurant Tables
  console.log("🍽️  Creating restaurant tables...");
  await prisma.restaurantTable.createMany({
    data: [
      { code: "T01", capacity: 4, isActive: true },
      { code: "T02", capacity: 4, isActive: true },
      { code: "T03", capacity: 6, isActive: true },
      { code: "T04", capacity: 2, isActive: true },
      { code: "T05", capacity: 8, isActive: true },
      { code: "T06", capacity: 4, isActive: true },
      { code: "T07", capacity: 4, isActive: true },
      { code: "T08", capacity: 6, isActive: true },
    ],
  });

  // 3. Insert Menu Categories
  console.log("📂 Creating menu categories...");
  const categories = await prisma.menuCategory.createMany({
    data: [
      { name: "Appetizers", sortOrder: 1 },
      { name: "Main Course", sortOrder: 2 },
      { name: "Desserts", sortOrder: 3 },
      { name: "Beverages", sortOrder: 4 },
    ],
  });

  // Get category IDs for menu items
  const appetizerCategory = await prisma.menuCategory.findFirst({
    where: { name: "Appetizers" },
  });
  const mainCourseCategory = await prisma.menuCategory.findFirst({
    where: { name: "Main Course" },
  });
  const dessertCategory = await prisma.menuCategory.findFirst({
    where: { name: "Desserts" },
  });
  const beverageCategory = await prisma.menuCategory.findFirst({
    where: { name: "Beverages" },
  });

  // 4. Insert Menu Items
  console.log("🍕 Creating menu items...");
  await prisma.menuItem.createMany({
    data: [
      // Appetizers
      {
        categoryId: appetizerCategory.id,
        name: "Spring Rolls",
        description: "Fresh spring rolls with vegetables",
        price: 25000.0,
        isActive: true,
      },
      {
        categoryId: appetizerCategory.id,
        name: "Chicken Wings",
        description: "Crispy chicken wings with special sauce",
        price: 35000.0,
        isActive: true,
      },
      // Main Course
      {
        categoryId: mainCourseCategory.id,
        name: "Nasi Goreng",
        description: "Indonesian fried rice with chicken",
        price: 45000.0,
        isActive: true,
      },
      {
        categoryId: mainCourseCategory.id,
        name: "Mie Ayam",
        description: "Chicken noodle soup",
        price: 40000.0,
        isActive: true,
      },
      {
        categoryId: mainCourseCategory.id,
        name: "Gado-Gado",
        description: "Indonesian salad with peanut sauce",
        price: 35000.0,
        isActive: true,
      },
      // Desserts
      {
        categoryId: dessertCategory.id,
        name: "Ice Cream",
        description: "Vanilla ice cream with chocolate sauce",
        price: 20000.0,
        isActive: true,
      },
      {
        categoryId: dessertCategory.id,
        name: "Fruit Salad",
        description: "Fresh mixed fruit salad",
        price: 25000.0,
        isActive: true,
      },
      // Beverages
      {
        categoryId: beverageCategory.id,
        name: "Teh Manis",
        description: "Sweet iced tea",
        price: 8000.0,
        isActive: true,
      },
      {
        categoryId: beverageCategory.id,
        name: "Kopi Hitam",
        description: "Black coffee",
        price: 12000.0,
        isActive: true,
      },
      {
        categoryId: beverageCategory.id,
        name: "Jus Jeruk",
        description: "Fresh orange juice",
        price: 15000.0,
        isActive: true,
      },
    ],
  });

  // 5. Insert Sample Users
  console.log("👥 Creating users...");
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.createMany({
    data: [
      {
        id: "user-admin-001",
        email: "admin@wlmenu.com",
        name: "Admin User",
        password: hashedPassword,
        role: "ADMIN",
      },
      {
        id: "user-chef-001",
        email: "chef@wlmenu.com",
        name: "Chef John",
        password: hashedPassword,
        role: "user",
      },
      {
        id: "user-waiter-001",
        email: "waiter@wlmenu.com",
        name: "Waiter Anna",
        password: hashedPassword,
        role: "user",
      },
      {
        id: "user-manager-001",
        email: "manager@wlmenu.com",
        name: "Restaurant Manager",
        password: hashedPassword,
        role: "MANAGER",
      },
    ],
  });

  console.log("✅ Database seeding completed successfully!");

  // Display summary
  const tableCount = await prisma.restaurantTable.count();
  const categoryCount = await prisma.menuCategory.count();
  const menuItemCount = await prisma.menuItem.count();
  const userCount = await prisma.user.count();

  console.log("\n📊 Seeding Summary:");
  console.log(`   🍽️  Restaurant Tables: ${tableCount}`);
  console.log(`   📂 Menu Categories: ${categoryCount}`);
  console.log(`   🍕 Menu Items: ${menuItemCount}`);
  console.log(`   👥 Users: ${userCount}`);
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
