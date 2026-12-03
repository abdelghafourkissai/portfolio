import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly projects: Project[] = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'My personal portfolio, built with Angular and Tailwind CSS.',
      tech: ['Angular', 'TypeScript', 'Tailwind'],
      github: 'https://github.com/abdelghafourkissai/portfolio',
    },
    {
      id: 2,
      title: 'Next project (coming soon)',
      description: 'A real-time app with NestJS and WebSockets.',
      tech: ['NestJS', 'PostgreSQL', 'Socket.io'],
      github: 'https://github.com/abdelghafourkissai',
    },
  ];

  // Returns an Observable on purpose: in Step 4 we swap `of(...)`
  // for an HTTP call and nothing else in the app changes.
  getAll(): Observable<Project[]> {
    return of(this.projects);
  }
}