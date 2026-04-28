import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({
        data: {
          email: createUserDto.email,
          password: createUserDto.password, // Note: En production, il faut hasher ce mot de passe (ex: bcrypt)
          preferredGenres: createUserDto.preferredGenres,
        },
      });
      return user;
    } catch (error) {
      // Gestion de l'erreur si l'email existe déjà (règle @unique dans Prisma)
      throw new ConflictException('Cet email est déjà utilisé');
    }
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { ratings: true } // On inclut les notes données par l'utilisateur
    });

    if (!user) {
      throw new NotFoundException(`Utilisateur #${id} introuvable`);
    }
    return user;
  }
  async update(id: number, data: any) {
  return this.prisma.user.update({ where: { id }, data });
}

async remove(id: number) {
  return this.prisma.user.delete({ where: { id } });
}
}