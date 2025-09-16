import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { Product } from '../product/product.entity';
import { Customer } from '../customer/customer.entity';
import { Order } from '../order/order.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
export declare class ReviewService {
    private reviewRepository;
    private productRepository;
    private customerRepository;
    private orderRepository;
    constructor(reviewRepository: Repository<Review>, productRepository: Repository<Product>, customerRepository: Repository<Customer>, orderRepository: Repository<Order>);
    createReview(createReviewDto: CreateReviewDto, customerId: string): Promise<Review>;
    getReviewsByProduct(productId: number): Promise<Review[]>;
    getReviewsByCustomer(customerId: string): Promise<Review[]>;
    getAllReviews(): Promise<Review[]>;
    getReviewById(id: number): Promise<Review>;
    updateReview(id: number, updateReviewDto: UpdateReviewDto, customerId?: string): Promise<Review>;
    deleteReview(id: number, customerId?: string, isAdmin?: boolean): Promise<void>;
    getProductAverageRating(productId: number): Promise<{
        averageRating: number;
        totalReviews: number;
    }>;
}
