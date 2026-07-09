import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";


@Injectable()
export class PrismaService extends PrismaClient{
  
  constructor() {
  console.log("env", process.env.DATABASE_URL) 
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL as string,
    });
    super({ adapter });

  
   
  }

   async  OnModuleInit(){
     
      await this.$connect()
    }
    async OnModuleDestroy (){
      await this.$disconnect()
    }
}