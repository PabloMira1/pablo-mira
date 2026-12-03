import { Injectable, signal } from '@angular/core';
import en from '../../assets/i18n/en.json';
import es from '../../assets/i18n/es.json';

export type Language = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<Language>('es');
  private readonly translations = signal<Record<string, string>>(es);

  setLanguage(language: Language): void {
    this.language.set(language);
    this.translations.set(language === 'es' ? es : en);
    document.documentElement.lang = language;
  }

  text(key: string): string {
    return this.translations()[key] ?? key;
  }
}
