import type { Course } from './models/course.types.js';
import type { ApiResult } from './utils/api-result.types.js';

type Availability = 'open' | 'full' | 'unavailable';

interface CourseAvailability {
  courseId: string;
  remainingSeats: number;
  availability: Availability;
}

function calculateRemainingSeats(course: Course): number {
  return Math.max(course.capacity - course.approvedEnrollments, 0);
}

export function getCourseAvailability(
  course: Course,
): ApiResult<CourseAvailability> {
  if (course.status !== 'published') {
    return {
      success: false,
      error: 'Course is unavailable',
    };
  }

  const remainingSeats = calculateRemainingSeats(course);

  if (remainingSeats === 0) {
    return {
      success: false,
      error: 'Course is full',
    };
  }

  return {
    success: true,
    data: {
      courseId: course.id,
      remainingSeats,
      availability: 'open',
    },
  };
}