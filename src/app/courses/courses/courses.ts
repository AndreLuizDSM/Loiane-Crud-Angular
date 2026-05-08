import { Component, OnInit } from '@angular/core';
import { Course } from '../model/course';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-courses',
  imports: [MatTableModule],
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
  standalone: true
})
export class Courses implements OnInit {
  courses: Course[] = [
    { _id: 1, name: 'Angular', category: 'Front-end' },
    { _id: 2, name: 'Spring Boot', category: 'Back-end' },
  ];
  displayedColumns = ['name', 'category'];
  dataSource = this.courses;

  constructor() {
    // this.courses = [];
  }

  ngOnInit(): void {}
}
