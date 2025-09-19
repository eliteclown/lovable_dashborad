import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CoursesComponent } from './components/courses/courses.component';
import { CourseEditComponent } from './components/course-edit/course-edit.component';
import { CourseCreateComponent } from './components/course-create/course-create.component';
import { TeamSessionCreateComponent } from './components/team-session-create/team-session-create.component';
import { WebinarCreateComponent } from './components/webinar-create/webinar-create.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'courses/:id/edit', component: CourseEditComponent },
  { path: 'courses/new', component: CourseCreateComponent },
  { path: 'team-sessions/new', component: TeamSessionCreateComponent },
  { path: 'webinars/new', component: WebinarCreateComponent },
];
