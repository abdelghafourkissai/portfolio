import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly projects: Project[] = [
  {
    id: 1,
    title: 'Law Firm Management App (Web & Mobile)',
    description:
      'A solution for managing appointments, case files, clients, secretaries and payments. Built in an agile team with code reviews, from design and planning through development and testing.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Flutter'],  },
  {
    id: 2,
    title: 'Garment Production Tracking',
    description:
      'Freelance work on a production-tracking application for the clothing industry: new features, maintenance, and data management for operators, production ranges, operations and labels, plus client onboarding and support.',
    tech: ['Business application', 'Data management', 'Maintenance'],  },
  {
    id: 3,
    title: 'This Portfolio',
    description:
      'My personal site, built with Angular and Tailwind CSS. A NestJS + PostgreSQL backend with an admin panel is coming next.',
    tech: ['Angular', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/abdelghafourkissai/portfolio',
  },
];

  // Returns an Observable on purpose: in Step 4 we swap `of(...)`
  // for an HTTP call and nothing else in the app changes.
  getAll(): Observable<Project[]> {
    return of(this.projects);
  }
}