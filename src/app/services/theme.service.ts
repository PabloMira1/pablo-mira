import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(true);
  private readonly storageKey = 'pablo-link-bio-theme';

  constructor() {
    const savedTheme = localStorage.getItem(this.storageKey);
    this.isDark.set(savedTheme !== 'light');
    this.applyTheme();
  }

  toggle(): void {
    this.isDark.update((isDark) => !isDark);
    localStorage.setItem(this.storageKey, this.isDark() ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark', this.isDark());
  }
}
