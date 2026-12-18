
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CourseService, Course } from '../course';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css'
})
export class CourseDetails {

  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);

  course = signal<Course | undefined>(undefined);

  constructor() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.course.set(this.courseService.getCourseById(id));
    });
  }
}
