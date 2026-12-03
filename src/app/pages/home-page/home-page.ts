import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile.data';
import { MediaGallery } from '../../shared/media-gallery/media-gallery';
import { SiteHeader } from '../../shared/site-header/site-header';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SiteHeader, MediaGallery],
  templateUrl: './home-page.html',
  host: { class: 'page-host' }
})
export class HomePage {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly i18n: I18nService;
  protected readonly theme: ThemeService;
  protected readonly toast = signal<string | null>(null);
  protected readonly animeList = signal<string[]>([]);
  protected readonly animeLoaded = signal(false);
  protected readonly photoIndex = signal(0);
  private toastTimeout: ReturnType<typeof setTimeout> | undefined;
  private animePromise: Promise<void> | undefined;

  constructor(i18n: I18nService, theme: ThemeService) {
    this.i18n = i18n;
    this.theme = theme;
  }

  protected nextPhoto(): void {
    this.movePhoto(1);
  }

  protected prevPhoto(): void {
    this.movePhoto(-1);
  }

  private movePhoto(dir: number): void {
    const max = this.profile.interestsPhotos.length - 1;
    this.photoIndex.update((index) => Math.min(max, Math.max(0, index + dir)));
  }

  ngOnInit(): void {
    this.animePromise ??= fetch('assets/anime/list.json')
      .then((response) => (response.ok ? (response.json() as Promise<{ titles: string[] }>) : null))
      .then((data) => {
        if (data) {
          this.animeList.set(data.titles);
        }
        this.animeLoaded.set(true);
      })
      .catch(() => this.animeLoaded.set(true));
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.showToast('toast.copied');
    } catch (error) {
      console.error('Unable to copy the email address to the clipboard.', error);
      this.showToast('toast.copyError');
    }
  }

  private showToast(message: string): void {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toast.set(message);
    this.toastTimeout = setTimeout(() => this.toast.set(null), 2600);
  }
}
