
import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  category: string;
  duration: string;
  fee: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private courses: Course[] = [
    {
      id: 101,
      name: 'Angular Fundamentals',
      category: 'Development',
      duration: '40 hours',
      fee: 5000,
      description: 'Learn Angular components, directives, pipes and routing.'
    },
    {
      id: 102,
      name: 'Azure Fundamentals',
      category: 'Cloud',
      duration: '24 hours',
      fee: 4000,
      description: 'Learn the fundamentals of Microsoft Azure cloud services.'
    },
    {
      id: 103,
      name: 'Python Programming',
      category: 'Development',
      duration: '30 hours',
      fee: 3500,
      description: 'Learn Python programming from fundamentals to advanced.'
    },
    {
      id: 104,
      name: 'AWS Fundamentals',
      category: 'Cloud',
      duration: '25 hours',
      fee: 4500,
      description: 'Understand AWS services and cloud computing.'
    },
    {
      id: 105,
      name: 'SQL Fundamentals',
      category: 'Database',
      duration: '20 hours',
      fee: 3000,
      description: 'Learn SQL queries, joins, grouping and databases.'
    },
    {
      id: 106,
      name: 'MongoDB',
      category: 'Database',
      duration: '15 hours',
      fee: 2500,
      description: 'Learn NoSQL concepts and MongoDB operations.'
    }
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

}
