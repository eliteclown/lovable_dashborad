import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export type CourseDetail = {
  id: number;
  instructorName: string;
  courseName: string;
  photos: string[];
  description: string;
  skills: string[];
  curriculum: string[];
  trainingDetails: string;
  price: string | number; // keep as string if BigDecimal is serialized as string
  startDate: string;
  createdAt: string;
  category: string;
};

export type TeamSession = {
  id?: number;
  courseId: number;
  title: string;
  description: string;
  startDate: string;
  duration: string;
  teamsId: string;
  joinUrl: string;
  recordingUrl: string;
};

export type Webinar = {
  id?: number;
  title: string;
  speaker: string;
  teamChatLink: string;
  image: string;
  description: string;
  webinarDate: string;
};

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly apiBase = '/api'; // update if your backend base differs
  private readonly USE_MOCK = true; // temporary mock toggle

  constructor(private http: HttpClient) {}

  getCourseById(id: number): Observable<CourseDetail> {
    if (this.USE_MOCK) {
      const mock: CourseDetail = {
        id,
        instructorName: 'Jane Doe',
        courseName: 'Advanced Cyber Defense',
        photos: [
          'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&auto=format&fit=crop&q=60'
        ],
        description: 'Harden systems, respond to incidents, and build resilient defenses.',
        skills: ['Network Security', 'Threat Hunting', 'SIEM', 'Incident Response'],
        curriculum: [
          'Defense-in-depth principles',
          'Log aggregation and analysis',
          'Threat intel and detection engineering',
          'Blue-team tabletop exercise'
        ],
        trainingDetails: 'Weekly live sessions + labs. Includes capstone defense project.',
        price: '499.00',
        startDate: '2025-10-01',
        createdAt: '2025-09-01T10:00:00',
        category: 'Cybersecurity'
      };
      return of(mock).pipe(delay(300));
    }
    return this.http.get<CourseDetail>(`${this.apiBase}/courses/${id}`);
  }

  updateCourse(id: number, payload: Partial<CourseDetail>): Observable<CourseDetail> {
    if (this.USE_MOCK) {
      const updated: CourseDetail = {
        id,
        instructorName: payload.instructorName ?? 'Jane Doe',
        courseName: payload.courseName ?? 'Advanced Cyber Defense',
        photos: payload.photos ?? [],
        description: payload.description ?? '',
        skills: payload.skills ?? [],
        curriculum: payload.curriculum ?? [],
        trainingDetails: payload.trainingDetails ?? '',
        price: payload.price ?? '0',
        startDate: payload.startDate ?? '2025-10-01',
        createdAt: payload.createdAt ?? '2025-09-01T10:00:00',
        category: payload.category ?? 'Cybersecurity'
      };
      return of(updated).pipe(delay(300));
    }
    return this.http.put<CourseDetail>(`${this.apiBase}/courses/${id}`, payload);
  }

  createCourse(payload: Partial<CourseDetail>): Observable<CourseDetail> {
    if (this.USE_MOCK) {
      const created: CourseDetail = {
        id: Math.floor(Math.random() * 100000),
        instructorName: payload.instructorName ?? '',
        courseName: payload.courseName ?? '',
        photos: payload.photos ?? [],
        description: payload.description ?? '',
        skills: payload.skills ?? [],
        curriculum: payload.curriculum ?? [],
        trainingDetails: payload.trainingDetails ?? '',
        price: payload.price ?? '0',
        startDate: payload.startDate ?? new Date().toISOString().slice(0,10),
        createdAt: payload.createdAt ?? new Date().toISOString(),
        category: payload.category ?? ''
      };
      return of(created).pipe(delay(300));
    }
    return this.http.post<CourseDetail>(`${this.apiBase}/courses`, payload);
  }

  createTeamSession(payload: Partial<TeamSession>): Observable<TeamSession> {
    if (this.USE_MOCK) {
      const created: TeamSession = {
        id: Math.floor(Math.random() * 100000),
        courseId: payload.courseId ?? 0,
        title: payload.title ?? '',
        description: payload.description ?? '',
        startDate: payload.startDate ?? '',
        duration: payload.duration ?? '',
        teamsId: payload.teamsId ?? '',
        joinUrl: payload.joinUrl ?? '',
        recordingUrl: payload.recordingUrl ?? ''
      };
      return of(created).pipe(delay(300));
    }
    return this.http.post<TeamSession>(`${this.apiBase}/team-sessions`, payload);
  }

  createWebinar(payload: Partial<Webinar>): Observable<Webinar> {
    if (this.USE_MOCK) {
      const created: Webinar = {
        id: Math.floor(Math.random() * 100000),
        title: payload.title ?? '',
        speaker: payload.speaker ?? '',
        teamChatLink: payload.teamChatLink ?? '',
        image: payload.image ?? '',
        description: payload.description ?? '',
        webinarDate: payload.webinarDate ?? ''
      };
      return of(created).pipe(delay(300));
    }
    return this.http.post<Webinar>(`${this.apiBase}/webinars`, payload);
  }
}


