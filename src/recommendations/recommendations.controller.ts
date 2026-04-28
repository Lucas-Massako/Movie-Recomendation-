import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { RateMovieDto } from './dto/create-recommendation.dto';

@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  // Route pour noter : POST /recommendations/rate
  @Post('rate')
  rateMovie(@Body() rateMovieDto: RateMovieDto) {
    return this.recommendationsService.rateMovie(rateMovieDto);
  }

  // Route pour voir les suggestions : GET /recommendations/user/:userId
  @Get('user/:userId')
  getRecommendations(@Param('userId', ParseIntPipe) userId: number) {
    return this.recommendationsService.getRecommendations(userId);
  }
}