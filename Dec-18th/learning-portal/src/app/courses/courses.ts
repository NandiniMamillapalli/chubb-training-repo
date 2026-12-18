
import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CourseService } from '../course';

@Component({
  selector: 'app-courses',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses {

  private courseService = inject(CourseService);
  private route = inject(ActivatedRoute);

  selectedCategory = signal('All');

  categories = ['Development', 'Cloud', 'Database'];

  allCourses = this.courseService.getCourses();

  filteredCourses = computed(() => {
    const category = this.selectedCategory();

    if (category === 'All') {
      return this.allCourses;
    }

    return this.allCourses.filter(
      course => course.category === category
    );
  });

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      const category = params.get('category');

      if (category && this.categories.includes(category)) {
        this.selectedCategory.set(category);
      } else {
        this.selectedCategory.set('All');
      }
    });
  }
}
