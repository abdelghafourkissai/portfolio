import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  work = [
    {
      role: 'Full-Stack Web Developer',
      org: 'BOLTSYSTEME',
      period: 'Apr 2025 – Sep 2025',
      points: [
        'Worked in an agile team across the full cycle: requirements, design, development, testing and deployment.',
        'Built features with React.js, Laravel, PHP, JavaScript and MySQL.',
        'Collaborated with senior developers and the project manager to improve quality and performance.',
      ],
    },
    {
      role: 'Freelance Developer',
      org: 'Business application for garment production',
      period: 'Dec 2025 – Jan 2026',
      points: [
        'Analysed needs and implemented changes on an existing production-tracking application.',
        'Developed new features and maintained existing ones.',
        'Helped clients get started with the application and explained how it works.',
      ],
    },
  ];

  education = [
    { title: 'Licence professionnelle, Computer Engineering', org: 'École High-Tech', period: '2025 – 2026' },
    { title: 'Specialized Technician, Digital Development (Full-Stack Web)', org: 'OFPPT, Casablanca', period: '2023 – 2025' },
  ];
}