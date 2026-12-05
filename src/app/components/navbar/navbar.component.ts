import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];
  scrolled = signal(false);
  menuOpen = signal(false);
  active = signal('');

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
    let current = '';
    for (const l of this.links) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= 120) current = l.id;
    }
    this.active.set(current);
  }

  toggle() { this.menuOpen.update((v) => !v); }
  close() { this.menuOpen.set(false); }
}