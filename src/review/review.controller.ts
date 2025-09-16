import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
  ForbiddenException,
} from '@nestjs/common';
import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../auth/role.enum';
import { Public } from '../auth/public.decorator';

@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Roles(Role.CUSTOMER)
  async createReview(@Body() createReviewDto: CreateReviewDto, @Request() req) {
    return await this.reviewService.createReview(createReviewDto, req.user.sub);
  }

  @Get()
  @UseGuards(AuthGuard)
  @Roles(Role.ADMIN)
  async getAllReviews() {
    return await this.reviewService.getAllReviews();
  }

  @Get('product/:productId')
  @Public()
  async getReviewsByProduct(@Param('productId', ParseIntPipe) productId: number) {
    return await this.reviewService.getReviewsByProduct(productId);
  }

  @Get('customer/my-reviews')
  @UseGuards(AuthGuard)
  @Roles(Role.CUSTOMER)
  async getMyReviews(@Request() req) {
    return await this.reviewService.getReviewsByCustomer(req.user.sub);
  }

  @Get('product/:productId/stats')
  @Public()
  async getProductRatingStats(@Param('productId', ParseIntPipe) productId: number) {
    return await this.reviewService.getProductAverageRating(productId);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async getReviewById(@Param('id', ParseIntPipe) id: number, @Request() req) {
    const review = await this.reviewService.getReviewById(id);
    const { role, sub } = req.user;

    // Admin can access all reviews, customers can only access their own
    if (role !== 'admin' && review.customer.id !== sub) {
      throw new ForbiddenException('You can only access your own reviews');
    }

    return review;
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async updateReview(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReviewDto: UpdateReviewDto,
    @Request() req
  ) {
    const { role, sub } = req.user;
    
    if (role === 'admin') {
      return await this.reviewService.updateReview(id, updateReviewDto);
    } else {
      return await this.reviewService.updateReview(id, updateReviewDto, sub);
    }
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async deleteReview(@Param('id', ParseIntPipe) id: number, @Request() req) {
    const { role, sub } = req.user;
    const isAdmin = role === 'admin';
    
    await this.reviewService.deleteReview(id, sub, isAdmin);
    return { message: 'Review deleted successfully' };
  }
}
