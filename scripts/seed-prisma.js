const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Running Prisma seed...');

  // Upsert three sample cards
  const mtg = await prisma.card.upsert({
    where: { scryfallId: 'mtg-sample-1' },
    update: {},
    create: {
      scryfallId: 'mtg-sample-1',
      name: 'Sample MTG Card',
      setName: 'Sample Set',
      rarity: 'R',
      imageUrl: '/mtg-alien-7qaav99u6m1xd6gt.jpg',
      oracleText: 'This is a seeded MTG sample card.'
    }
  });

  const yugioh = await prisma.card.upsert({
    where: { scryfallId: 'ygo-sample-1' },
    update: {},
    create: {
      scryfallId: 'ygo-sample-1',
      name: 'Sample Yu-Gi-Oh Card',
      setName: 'Starter Deck',
      rarity: 'Common',
      imageUrl: '/yu-gi-oh-best-cards-feature.avif',
      oracleText: 'Seeded YGO sample.'
    }
  });

  const poke = await prisma.card.upsert({
    where: { scryfallId: 'poke-sample-1' },
    update: {},
    create: {
      scryfallId: 'poke-sample-1',
      name: 'Sample Pokemon Card',
      setName: 'Base Set',
      rarity: 'H',
      imageUrl: '/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg',
      oracleText: 'Seeded Pokemon sample.'
    }
  });

  // Upsert demo user
  const user = await prisma.user.upsert({
    where: { email: 'dev@local' },
    update: { name: 'Dev User' },
    create: { email: 'dev@local', name: 'Dev User' }
  });

  // Upsert inventory item linking the user and a card
  const inv = await prisma.inventoryItem.upsert({
    where: {
      // composite unique isn't directly usable in upsert `where` for prisma v4; use a unique id approach by attempting findFirst and create if missing
      id: 'dev-inv-1'
    },
    update: {},
    create: {
      id: 'dev-inv-1',
      userId: user.id,
      cardId: mtg.id,
      quantity: 2,
      condition: 'NM',
      foil: false,
      language: 'EN',
      purchasePrice: 3.5
    }
  });

  console.log('Seed results:');
  console.log({ mtg: mtg.id, yugioh: yugioh.id, pokemon: poke.id, user: user.id, inventory: inv.id });
}

main()
  .catch((e) => {
    console.error('Seed error', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
