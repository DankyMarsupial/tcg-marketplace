module.exports = {
  schema: './prisma/schema.prisma',
  datasource: {
    db: {
      provider: 'sqlite',
      url: 'file:./prisma/dev.db',
    },
  },
};
