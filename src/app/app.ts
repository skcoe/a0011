import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { PROFILE } from './profile.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly isDark = signal(true);
  protected readonly copiedId = signal<string | null>(null);

  protected toggleTheme(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
  }

  protected async copyContact(event: Event, id: string, value: string): Promise<void> {
    event.preventDefault();
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(value);
      this.copiedId.set(id);
      setTimeout(() => {
        if (this.copiedId() === id) {
          this.copiedId.set(null);
        }
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }
}
