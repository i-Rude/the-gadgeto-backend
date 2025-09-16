import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { Product } from '../product/product.entity';
import { Customer } from '../customer/customer.entity';
import { Order } from '../order/order.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async createReview(createReviewDto: CreateReviewDto, customerId: string): Promise<Review> {
    const { productId, orderId, rating, comment } = createReviewDto;

    // Check if product exists
    const product = await this.productRepository.findOne({ where: { id: productId } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // Check if customer exists
    const customer = await this.customerRepository.findOne({ where: { id: customerId } });
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    // If orderId is provided, verify the customer purchased this product
    if (orderId) {
      const order = await this.orderRepository.findOne({
        where: { 
          id: orderId, 
          customer: { id: customerId }
        },
        relations: ['orderItems', 'orderItems.product']
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      if (order.status.toLowerCase() !== 'delivered') {
        throw new BadRequestException('You can only review delivered orders');
      }

      const hasProduct = order.orderItems.some(item => item.product.id === productId);
      if (!hasProduct) {
        throw new BadRequestException('Product not found in this order');
      }
    }

    // Check if customer has already reviewed this product
    const existingReview = await this.reviewRepository.findOne({
      where: { 
        product: { id: productId },
        customer: { id: customerId }
      }
    });

    if (existingReview) {
      throw new BadRequestException('You have already reviewed this product');
    }

    // Create the review
    const review = this.reviewRepository.create({
      rating,
      comment,
      product,
      customer
    });

    return await this.reviewRepository.save(review);
  }

  async getReviewsByProduct(productId: number): Promise<Review[]> {
    return await this.reviewRepository.find({
      where: { 
        product: { id: productId },
        isVisible: true
      },
      relations: ['customer'],
      select: {
        customer: {
          id: true,
          fullName: true,
          username: true
        }
      },
      order: { createdAt: 'DESC' }
    });
  }

  async getReviewsByCustomer(customerId: string): Promise<Review[]> {
    return await this.reviewRepository.find({
      where: { customer: { id: customerId } },
      relations: ['product'],
      select: {
        product: {
          id: true,
          name: true,
          fileName: true
        }
      },
      order: { createdAt: 'DESC' }
    });
  }

  async getAllReviews(): Promise<Review[]> {
    return await this.reviewRepository.find({
      relations: ['product', 'customer'],
      select: {
        customer: {
          id: true,
          fullName: true,
          username: true
        },
        product: {
          id: true,
          name: true
        }
      },
      order: { createdAt: 'DESC' }
    });
  }

  async getReviewById(id: number): Promise<Review> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['product', 'customer'],
      select: {
        customer: {
          id: true,
          fullName: true,
          username: true
        },
        product: {
          id: true,
          name: true
        }
      }
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    return review;
  }

  async updateReview(id: number, updateReviewDto: UpdateReviewDto, customerId?: string): Promise<Review> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['customer']
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    // Only the review author or admin can update
    if (customerId && review.customer.id !== customerId) {
      throw new ForbiddenException('You can only update your own reviews');
    }

    Object.assign(review, updateReviewDto);
    return await this.reviewRepository.save(review);
  }

  async deleteReview(id: number, customerId?: string, isAdmin = false): Promise<void> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['customer']
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    // Only the review author or admin can delete
    if (!isAdmin && customerId && review.customer.id !== customerId) {
      throw new ForbiddenException('You can only delete your own reviews');
    }

    await this.reviewRepository.remove(review);
  }

  async getProductAverageRating(productId: number): Promise<{ averageRating: number; totalReviews: number }> {
    const result = await this.reviewRepository
      .createQueryBuilder('review')
      .where('review.productId = :productId AND review.isVisible = :isVisible', { productId, isVisible: true })
      .select('AVG(review.rating)', 'averageRating')
      .addSelect('COUNT(review.id)', 'totalReviews')
      .getRawOne();

    return {
      averageRating: parseFloat(result.averageRating) || 0,
      totalReviews: parseInt(result.totalReviews) || 0
    };
  }
}
