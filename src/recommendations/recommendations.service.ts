import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MoviesService } from '../movies/movies.service';
import { RateMovieDto } from './dto/create-recommendation.dto';

@Injectable()
export class RecommendationsService {
  constructor(
    private prisma: PrismaService,
    private moviesService: MoviesService,
  ) {}

  // Permet à l'utilisateur de noter un film
  async rateMovie(dto: RateMovieDto) {
    return this.prisma.movieRating.upsert({
      where: {
        userId_movieId: { userId: dto.userId, movieId: dto.movieId },
      },
      update: { rating: dto.rating },
      create: {
        userId: dto.userId,
        movieId: dto.movieId,
        rating: dto.rating,
      },
    });
  }

  // L'ALGORITHME DE RECOMMANDATION
  async getRecommendations(userId: number) {
    // 1. Récupérer l'utilisateur et ses genres préférés
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Utilisateur non trouvé');

    // 2. Récupérer les films que l'utilisateur a déjà bien notés (>= 4)
    const topRatings = await this.prisma.movieRating.findMany({
      where: { userId, rating: { gte: 4 } },
    });

    // 3. Définir les genres sur lesquels baser la recherche
    // On prend ses genres préférés s'ils existent, sinon on utilise des genres par défaut
    const searchGenres = user.preferredGenres || 'Action,Aventure';

    // 4. Appeler le MoviesService (qui appelle TMDB) pour chercher des films
    // On simule une recommandation en cherchant des films basés sur ses genres
    const moviesFromTMDB = await this.moviesService.searchMovies(searchGenres.split(',')[0]);

    // 5. Filtrer pour ne pas proposer des films qu'il a déjà notés
    const alreadyRatedIds = topRatings.map((r) => r.movieId);
    const recommendedMovies = moviesFromTMDB.filter(
      (movie: any) => !alreadyRatedIds.includes(movie.id),
    );

    return {
      for_user: user.email,
      based_on_genres: searchGenres,
      recommendations: recommendedMovies.slice(0, 5), // On en garde 5
    };
  }
}