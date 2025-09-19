import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService, CourseDetail } from '../../services/courses.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-course-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './course-edit.component.html',
  styleUrl: './course-edit.component.css'
})
export class CourseEditComponent implements OnInit {
  isLoading = true;
  errorMessage = '';
  course?: CourseDetail;
  form!: FormGroup<{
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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private coursesService: CoursesService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.form = this.fb.nonNullable.group({
      instructorName: this.fb.control('', { validators: [Validators.required] }),
      courseName: this.fb.control('', { validators: [Validators.required] }),
      photos: this.fb.control(''),
      description: this.fb.control('', { validators: [Validators.required] }),
      trainingDetails: this.fb.control(''),
      price: this.fb.control(''),
      startDate: this.fb.control(''),
      createdAt: this.fb.control(''),
      category: this.fb.control('')
    });
    this.coursesService.getCourseById(id).subscribe({
      next: (data) => {
        this.course = data;
        this.isLoading = false;
        this.form.patchValue({
          instructorName: data.instructorName,
          courseName: data.courseName,
          photos: (data.photos || []).join(', '),
          description: data.description,
          trainingDetails: data.trainingDetails,
          price: String(data.price ?? ''),
          startDate: data.startDate,
          createdAt: data.createdAt,
          category: data.category
        });
      },
      error: () => {
        this.errorMessage = 'Failed to load course';
        this.isLoading = false;
      }
    });
  }

  get photosPreview(): string[] {
    const value = this.form?.get('photos')?.value || '';
    return value
      .split(',')
      .map(s => (s ?? '').trim())
      .filter((s): s is string => !!s);
  }

  hasError(controlName: string, errorCode: string): boolean {
    const control = this.form?.get(controlName);
    return !!control && control.touched && control.hasError(errorCode);
  }

  onSave(): void {
    if (!this.course) return;
    const id = this.course.id;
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
    this.isLoading = true;
    this.coursesService.updateCourse(id, payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/courses']);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to save course';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/courses']);
  }
}


