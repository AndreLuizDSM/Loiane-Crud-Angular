import { CoursesService } from './../services/courses-service';
import { Component, DestroyRef, effect, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Course } from '../model/courseModel';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-courses',
  imports: [MatTableModule, MatCardModule, MatIconModule, MatButtonModule, MatToolbarModule, MatProgressSpinnerModule],
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
  standalone: true,
})
export class Courses implements OnInit {
  private destroyRef = inject(DestroyRef);


  // courses$: Observable<Course[]>; 1. forma de fazer
  courses = signal<Course[] | null>(null);

  displayedColumns = ['name', 'category'];

  constructor(private courseService: CoursesService) {
    // this.courses = this.courseService.list(); 1. forma de fazer
  }

  ngOnInit(): void {
    this.courseService.list()
    .pipe(takeUntilDestroyed(this.destroyRef)) //Limpar memoryLeak e fechar component sem uso do ngOnDestroy
    .subscribe((response) => {this.courses.set(response), console.log(response)});
  }
}
