import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <-- IMPORTANT : Permet aux autres modules d'utiliser Prisma
})
export class PrismaModule {}