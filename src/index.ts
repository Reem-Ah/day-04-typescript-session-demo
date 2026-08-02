import type { Course } from './models/course.types.js';
import type { User } from './models/user.types.js';
import { createEnrollment } from './services/enrollment.service.js';
import { getCourseAvailability } from './course-availability.js';

/**
 * This course object is checked against the Course interface. TypeScript will
 * report a compile-time error if a required property is missing or a literal
 * union value such as `status` is invalid.
 */
const course: Course = {
  id: 'course-angular',
  title: 'Angular Basics',
  capacity: 30,
  approvedEnrollments: 18,
  status: 'published',
};

/**
 * This user is intentionally a student so the enrollment can pass the first
 * business rule in the service.
 */
const student: User = {
  id: 'user-student',
  name: 'Mona Ali',
  email: 'mona@example.com',
  role: 'student',
};

/** Call the domain operation with two strongly typed values. */
const result = createEnrollment(course, student);

/**
 * `success` narrows ApiResult<Enrollment>. Inside this branch `data` is safe;
 * inside the other branch only `error` is available.
 */
if (result.success) {
  console.log('Enrollment created:');
  console.log(result.data);
} else {
  console.error(result.error);
}

// Check the availability of the course using the getCourseAvailability function
const availableResult = getCourseAvailability(course);

if (availableResult.success) {
  console.log('Available Course:');
  console.log(availableResult.data);
} else {
  console.error(availableResult.error);
}

const fullCourse: Course = {
  id: 'course-full',
  title: 'Node.js',
  capacity: 20,
  approvedEnrollments: 20,
  status: 'published',
};

const fullResult = getCourseAvailability(fullCourse);

if (fullResult.success) {
  console.log(fullResult.data);
} else {
  console.error(fullResult.error);
}

const draftCourse: Course = {
  id: 'course-draft',
  title: 'React',
  capacity: 25,
  approvedEnrollments: 10,
  status: 'draft',
};

const draftResult = getCourseAvailability(draftCourse);

if (draftResult.success) {
  console.log(draftResult.data);
} else {
  console.error(draftResult.error);
}