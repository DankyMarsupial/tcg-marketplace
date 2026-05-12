const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Running Prisma smoke test...');

  const userCount = await prisma.user.count();
  const cardCount = await prisma.card.count();
  const invCount = await prisma.inventoryItem.count();

  console.log(`counts -> users: ${userCount}, cards: ${cardCount}, inventory items: ${invCount}`);

  const sampleUser = await prisma.user.findFirst({
    where: { email: 'dev@local' },
    include: { inventory: { include: { card: true } } }
  });

  console.log('sample user with inventory (if present):');
  console.dir(sampleUser, { depth: 4 });
}

main()
  .catch((e) => {
    console.error('Test error', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
