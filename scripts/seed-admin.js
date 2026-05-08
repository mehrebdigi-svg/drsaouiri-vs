const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@drsaouiri.com" },
    update: { password: hashedPassword },
    create: {
      email: "admin@drsaouiri.com",
      name: "Dr. Saouiri",
      password: hashedPassword,
      role: "ADMIN",
    },
  });
  console.log("Admin user created successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
