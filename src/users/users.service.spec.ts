import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              create: jest.fn().mockResolvedValue({ id: 1 }),
              findMany: jest.fn().mockResolvedValue([]),
              findUnique: jest.fn().mockResolvedValue({ id: 1 }),
              update: jest.fn().mockResolvedValue({ id: 1 }),
              delete: jest.fn().mockResolvedValue({ id: 1 }),
            },
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('1. Devrait être défini', () => expect(service).toBeDefined());
  it('2. Devrait créer un utilisateur', async () => {
    const res = await service.create({ email: 't@t.com', password: '123', preferredGenres: 'Action' });
    expect(res.id).toBe(1);
  });
  it('3. Devrait lister les utilisateurs', async () => {
    const res = await service.findAll();
    expect(Array.isArray(res)).toBe(true);
  });
  it('4. Devrait modifier un utilisateur', async () => {
    const res = await service.update(1, { email: 'new@t.com' });
    expect(res.id).toBe(1);
  });
  it('5. Devrait supprimer un utilisateur', async () => {
    const res = await service.remove(1);
    expect(res.id).toBe(1);
  });
});