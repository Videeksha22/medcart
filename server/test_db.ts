import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  try {
    const user = await prisma.user.findFirst();
    console.log("Success:", user);
  } catch (e: any) {
    console.error("Prisma Error Message:", e.message);
  } finally {
    await prisma.$disconnect();
  }
}
main();
