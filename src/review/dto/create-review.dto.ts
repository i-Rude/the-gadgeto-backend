import { IsNotEmpty, IsInt, Min, Max, IsString, MaxLength, IsOptional } from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  comment: string;

  @IsInt()
  productId: number;

  @IsOptional()
  @IsInt()
  orderId?: number;
}
