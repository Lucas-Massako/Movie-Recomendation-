import { Module } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { RecommendationsController } from './recommendations.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { MoviesModule } from '../movies/movies.module';

@Module({
  imports: [PrismaModule, MoviesModule], // On injecte Prisma et Movies
  controllers: [RecommendationsController],
  providers: [RecommendationsService],
})
export class RecommendationsModule {}