import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from '../prisma/prisma.module'; // <-- Import de PrismaModule

@Module({
  imports: [PrismaModule], // <-- Ajout ici
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}