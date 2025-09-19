import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

type Course = {
  id: number;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
};

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {
  constructor(private router: Router) {}
  courses: Course[] = [
    { id: 1, title: 'Cybersecurity Basics', description: 'Fundamentals of security concepts and practices.', level: 'Beginner' },
    { id: 2, title: 'Network Defense', description: 'Protect networks using IDS/IPS and firewalls.', level: 'Intermediate' },
    { id: 3, title: 'Ethical Hacking Pro', description: 'Advanced penetration testing methodologies.', level: 'Advanced' },
  ];

  onEdit(course: Course): void {
    this.router.navigate(['/courses', course.id, 'edit']);
  }

  onDelete(course: Course): void {
    const confirmDelete = confirm(`Delete course: ${course.title}?`);
    if (!confirmDelete) return;
    this.courses = this.courses.filter(c => c.id !== course.id);
  }
}


