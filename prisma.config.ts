module.exports = {
  // Path to the Prisma schema
  schema: './prisma/schema.prisma',

  // Datasource config used by Migrate/Generate locally.
  datasource: {
    db: {
      provider: 'sqlite',
      // Local sqlite file inside prisma folder
      url: 'file:./prisma/dev.db',
    },
  },
};
