import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit, OnDestroy {
  private roles = ['Full-Stack Developer', 'React & Node.js Developer', 'Laravel Developer', 'Mobile Apps with Flutter'];
  text = signal('');
  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnInit() { this.tick(); }
  ngOnDestroy() { clearTimeout(this.timer); }

  private tick() {
    const current = this.roles[this.roleIndex];
    this.charIndex += this.deleting ? -1 : 1;
    this.text.set(current.slice(0, this.charIndex));

    let delay = this.deleting ? 40 : 80;
    if (!this.deleting && this.charIndex === current.length) {
      this.deleting = true;
      delay = 1500;
    } else if (this.deleting && this.charIndex === 0) {
      this.deleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      delay = 400;
    }
    this.timer = setTimeout(() => this.tick(), delay);
  }
}