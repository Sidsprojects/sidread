import { Controller, Post, Body, UsePipes, Injectable } from "@nestjs/common";


/**
 * DTO representing feedback payload
 */
export interface CreateFeedbackDto {
  message: string;
  rating: number;
}

/**
 * A simple utility function
 */
export function calculateAverageRating(ratings: number[]): number {
  const sum = ratings.reduce((a, b) => a + b, 0);
  return sum / ratings.length;
}

/**
 * Service responsible for feedback business logic
 */
@Injectable()
export class FeedbackService {

  saveFeedback(data: CreateFeedbackDto): { success: boolean } {
    // pretend DB save
    return { success: true };
  }

  getRatingMessage(rating: number): string {
    if (rating >= 4) return "Great feedback!";
    if (rating >= 2) return "Average feedback";
    return "Poor feedback";
  }
}

/**
 * Controller handling feedback APIs
 */
@Controller("feedback")
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post()
  @UsePipes()
  create(@Body() data: CreateFeedbackDto) {
    const result = this.feedbackService.saveFeedback(data);

    return {
      message: "Feedback received",
      success: result.success,
      ratingMessage: this.feedbackService.getRatingMessage(data.rating)
    };
  }
}