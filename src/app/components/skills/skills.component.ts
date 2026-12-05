import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  groups = [
  { title: 'Frontend', icon: '🎨', items: ['React.js', 'Next.js','Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5 & CSS', 'Flutter'] },
  { title: 'Backend', icon: '⚙️', items: ['Node.js', 'Express.js', 'Laravel', 'PHP', 'Python', 'C# / .NET'] },
  { title: 'Databases', icon: '🗄️', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server', 'Oracle (SQL)'] },
  { title: 'Tools & Practices', icon: '🛠️', items: ['Git / GitHub / GitLab', 'Docker', 'Azure', 'REST API', 'JWT', 'Swagger', 'Postman', 'Figma', 'Vercel', 'Jira / Trello'] },
];
}