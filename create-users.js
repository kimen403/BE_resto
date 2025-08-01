const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const { nanoid } = require("nanoid");

const prisma = new PrismaClient();

async function createUser() {
  try {
    // Hash password
    const password = "admin123";
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate ID
    const id = `user-${nanoid()}`;

    // Create user
    const user = await prisma.user.create({
      data: {
        id,
        username: "admin",
        fullname: "Administrator",
        password: hashedPassword,
        role: "ADMIN",
      },
    });

    console.log("User created successfully:", {
      id: user.id,
      username: user.username,
      fullname: user.fullname,
      role: user.role,
    });

    // Create another user for testing
    const managerId = `user-${nanoid()}`;
    const managerHashedPassword = await bcrypt.hash("manager123", 10);

    const manager = await prisma.user.create({
      data: {
        id: managerId,
        username: "manager",
        fullname: "Manager User",
        password: managerHashedPassword,
        role: "MANAGER",
      },
    });

    console.log("Manager user created successfully:", {
      id: manager.id,
      username: manager.username,
      fullname: manager.fullname,
      role: manager.role,
    });
  } catch (error) {
    console.error("Error creating user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createUser();
