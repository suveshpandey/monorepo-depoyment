import { PrismaClient } from "./generated/prisma";
import { config } from "dotenv";
config();

const prismaClient = new PrismaClient();
export default prismaClient;