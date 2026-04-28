import { Controller, Get, Query, Param, ParseIntPipe } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  // Route 1 : GET /movies/search?query=nomdufilm
  // Attention : on doit la déclarer AVANT la route /:id pour éviter les conflits
  @Get('search')
  searchMovies(@Query('query') query: string) {
    if (!query) {
      return { message: "Veuillez fournir un paramètre de recherche (?query=nomdufilm)" };
    }
    return this.moviesService.searchMovies(query);
  }

  // Route 2 : GET /movies/:id
  @Get(':id')
  getMovieDetails(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.getMovieDetails(id);
  }
}