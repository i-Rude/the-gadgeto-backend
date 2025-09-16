import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    createReview(createReviewDto: CreateReviewDto, req: any): Promise<import("./review.entity").Review>;
    getAllReviews(): Promise<import("./review.entity").Review[]>;
    getReviewsByProduct(productId: number): Promise<import("./review.entity").Review[]>;
    getMyReviews(req: any): Promise<import("./review.entity").Review[]>;
    getProductRatingStats(productId: number): Promise<{
        averageRating: number;
        totalReviews: number;
    }>;
    getReviewById(id: number, req: any): Promise<import("./review.entity").Review>;
    updateReview(id: number, updateReviewDto: UpdateReviewDto, req: any): Promise<import("./review.entity").Review>;
    deleteReview(id: number, req: any): Promise<{
        message: string;
    }>;
}
