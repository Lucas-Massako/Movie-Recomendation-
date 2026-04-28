import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MoviesService } from './movies.service';
import { MoviesController } from './movies.controller';

@Module({
  imports: [HttpModule], // <-- Ajout du module HTTP de NestJS
  controllers: [MoviesController],
  providers: [MoviesService],
  exports: [MoviesService], // On l'exporte car le module Recommandation en aura besoin plus tard !
})
export class MoviesModule {}