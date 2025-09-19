import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(private router: Router) {}

  onViewCourses(): void {
    this.router.navigate(['/courses']);
  }

  onCreateTeamSession(): void {
    this.router.navigate(['/team-sessions/new']);
  }

  onCreateWebinar(): void {
    this.router.navigate(['/webinars/new']);
  }
}


