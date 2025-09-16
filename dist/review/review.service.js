"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./review.entity");
const product_entity_1 = require("../product/product.entity");
const customer_entity_1 = require("../customer/customer.entity");
const order_entity_1 = require("../order/order.entity");
let ReviewService = class ReviewService {
    reviewRepository;
    productRepository;
    customerRepository;
    orderRepository;
    constructor(reviewRepository, productRepository, customerRepository, orderRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
    }
    async createReview(createReviewDto, customerId) {
        const { productId, orderId, rating, comment } = createReviewDto;
        const product = await this.productRepository.findOne({ where: { id: productId } });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        const customer = await this.customerRepository.findOne({ where: { id: customerId } });
        if (!customer) {
            throw new common_1.NotFoundException('Customer not found');
        }
        if (orderId) {
            const order = await this.orderRepository.findOne({
                where: {
                    id: orderId,
                    customer: { id: customerId }
                },
                relations: ['orderItems', 'orderItems.product']
            });
            if (!order) {
                throw new common_1.NotFoundException('Order not found');
            }
            if (order.status.toLowerCase() !== 'delivered') {
                throw new common_1.BadRequestException('You can only review delivered orders');
            }
            const hasProduct = order.orderItems.some(item => item.product.id === productId);
            if (!hasProduct) {
                throw new common_1.BadRequestException('Product not found in this order');
            }
        }
        const existingReview = await this.reviewRepository.findOne({
            where: {
                product: { id: productId },
                customer: { id: customerId }
            }
        });
        if (existingReview) {
            throw new common_1.BadRequestException('You have already reviewed this product');
        }
        const review = this.reviewRepository.create({
            rating,
            comment,
            product,
            customer
        });
        return await this.reviewRepository.save(review);
    }
    async getReviewsByProduct(productId) {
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
    async getReviewsByCustomer(customerId) {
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
    async getAllReviews() {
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
    async getReviewById(id) {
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
            throw new common_1.NotFoundException('Review not found');
        }
        return review;
    }
    async updateReview(id, updateReviewDto, customerId) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ['customer']
        });
        if (!review) {
            throw new common_1.NotFoundException('Review not found');
        }
        if (customerId && review.customer.id !== customerId) {
            throw new common_1.ForbiddenException('You can only update your own reviews');
        }
        Object.assign(review, updateReviewDto);
        return await this.reviewRepository.save(review);
    }
    async deleteReview(id, customerId, isAdmin = false) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ['customer']
        });
        if (!review) {
            throw new common_1.NotFoundException('Review not found');
        }
        if (!isAdmin && customerId && review.customer.id !== customerId) {
            throw new common_1.ForbiddenException('You can only delete your own reviews');
        }
        await this.reviewRepository.remove(review);
    }
    async getProductAverageRating(productId) {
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
};
exports.ReviewService = ReviewService;
exports.ReviewService = ReviewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(2, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(3, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ReviewService);
//# sourceMappingURL=review.service.js.map