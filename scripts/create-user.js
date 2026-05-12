const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2];
  const password = process.argv[3];
  const name = process.argv[4] || email?.split('@')[0] || 'user';
  const username = process.argv[5] || undefined;
  // optional args: accountType, ownsStore, storeName, storeLocation
  const accountType = process.argv[6] || 'BUYER';
  const ownsStore = process.argv[7] === 'true';
  const storeName = process.argv[8] || undefined;
  const storeLocation = process.argv[9] || undefined;

  if (!email || !password) {
    console.error('Usage: node scripts/create-user.js <email> <password> [name]');
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: { username, name, passwordHash: hash, accountType, ownsStore, storeName, storeLocation },
    create: { email, username, name, passwordHash: hash, accountType, ownsStore, storeName, storeLocation }
  });

  console.log('Created user', user.id);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
