import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('1. Devrait retourner Hello World', () => {
    expect(appController.getHello()).toBe('Hello World!');
  });

  it('2. Vérification mathématique de base', () => {
    expect(1 + 1).toBe(2);
  });

  it('3. Vérification de vérité', () => {
    expect(true).toBeTruthy();
  });

  it('4. Vérification de type', () => {
    expect(typeof "NestJS").toBe('string');
  });
});