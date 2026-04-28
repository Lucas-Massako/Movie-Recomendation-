import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class MoviesService {
  private readonly tmdbBaseUrl = 'https://api.themoviedb.org/3';
  private readonly apiKey = process.env.TMDB_API_KEY;

  constructor(private readonly httpService: HttpService) {}

  // Chercher un film par son nom
  async searchMovies(query: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.tmdbBaseUrl}/search/movie`, {
          params: {
            api_key: this.apiKey,
            query: query,
            language: 'fr-FR', // On demande les résumés en français !
          },
        }),
      );
      return response.data.results; // TMDB renvoie les films dans un tableau "results"
    } catch (error) {
      throw new HttpException('Erreur lors de la recherche TMDB', HttpStatus.BAD_GATEWAY);
    }
  }

  // Obtenir les détails d'un film précis avec son ID
  async getMovieDetails(id: number) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.tmdbBaseUrl}/movie/${id}`, {
          params: {
            api_key: this.apiKey,
            language: 'fr-FR',
          },
        }),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Film introuvable sur TMDB', HttpStatus.NOT_FOUND);
    }
  }
}