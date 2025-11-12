import { PrismaClient } from "@/generated/prisma";
const globalforPrisma = global as unknown as { prisma: PrismaClient }; // special type for global object

const prisma = globalforPrisma.prisma || new PrismaClient(); // create a new instance of prisma client

if (process.env.NODE_ENV !== "production") globalforPrisma.prisma = prisma; // in dev mode, attach the prisma client to the global object

export default prisma;

// when hot reloads happen, we will get multiple instances of prisma client
// to avoid that, we attach the prisma client to the global object