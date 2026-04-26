/** @format */

import pkg from '../generated/prisma/index.js';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';

// Export a live binding; we'll assign it when connectDB() runs.
let prisma;

function createPrismaClient(connectionString) {
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });
}

const connectDB = async () => {
  try {
    const connectionString = process.env.DATABASE_URL;

    if (typeof connectionString !== 'string' || connectionString.trim() === '') {
      console.error('Missing or invalid DATABASE_URL environment variable.');
      console.error('Expected a Postgres connection string like:');
      console.error('postgres://user:password@host:5432/dbname?schema=public');
      process.exit(1);
    }

    // Optional: quick check to surface common problem (password not string / undefined)
    try {
      const url = new URL(connectionString);
      if (url.password === '') {
        // empty password is allowed by some setups, but warn
        console.warn('DATABASE_URL contains an empty password. Ensure this is intended.');
      }
    } catch (e) {
      // ignore URL parse errors, we'll still attempt to connect and Prisma will show details
    }

    // Create the Prisma client lazily, after dotenv.config() has run in the caller.
    prisma = createPrismaClient(connectionString);

    await prisma.$connect();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    if (prisma) {
      await prisma.$disconnect();
      console.log('Database disconnected successfully');
    }
  } catch (error) {
    console.error('Database disconnection failed:', error);
    process.exit(1);
  }
};

export { prisma, connectDB, disconnectDB };
