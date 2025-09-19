import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CoursesService, CourseDetail } from '../../services/courses.service';

@Component({
  selector: 'app-course-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './course-create.component.html',
  styleUrl: './course-create.component.css'
})
export class CourseCreateComponent {
  isSubmitting = false;
  errorMessage = '';
  form: FormGroup<{
    instructorName: FormControl<string | null>;
    courseName: FormControl<string | null>;
    photos: FormControl<string | null>;
    description: FormControl<string | null>;
    trainingDetails: FormControl<string | null>;
    price: FormControl<string | null>;
    startDate: FormControl<string | null>;
    createdAt: FormControl<string | null>;
    category: FormControl<string | null>;
  }>;

  constructor(private fb: FormBuilder, private router: Router, private coursesService: CoursesService) {
    this.form = this.fb.nonNullable.group({
      instructorName: this.fb.control('', { validators: [Validators.required] }),
      courseName: this.fb.control('', { validators: [Validators.required] }),
      photos: this.fb.control(''),
      description: this.fb.control('', { validators: [Validators.required] }),
      trainingDetails: this.fb.control(''),
      price: this.fb.control(''),
      startDate: this.fb.control(''),
      createdAt: this.fb.control(new Date().toISOString()),
      category: this.fb.control('')
    });
  }

  get photosPreview(): string[] {
    const value = this.form.get('photos')?.value || '';
    return value.split(',').map(s => (s ?? '').trim()).filter((s): s is string => !!s);
  }

  onSave(): void {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const payload: Partial<CourseDetail> = {
      instructorName: v.instructorName ?? '',
      courseName: v.courseName ?? '',
      photos: (v.photos || '').split(',').map(s => s.trim()).filter(Boolean),
      description: v.description ?? '',
      trainingDetails: v.trainingDetails ?? '',
      price: v.price ?? '',
      startDate: v.startDate ?? '',
      createdAt: v.createdAt ?? '',
      category: v.category ?? ''
    };
    this.isSubmitting = true;
    this.coursesService.createCourse(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/courses']);
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to create course';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/courses']);
  }
}


