import { PartialType } from '@nestjs/mapped-types';
import { RateMovieDto } from './create-recommendation.dto';

export class UpdateRecommendationDto extends PartialType(RateMovieDto) {}