import { PrismaClient } from '@prisma/client';
import mongoose from 'mongoose';
import { env } from './env';

export const prisma = new PrismaClient();

export const connectMongo = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log('[MongoDB] Connected successfully to telemetry cluster.');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};
