import { Component, signal } from '@angular/core';
import { profile } from '../../data/profile.data';
import { MediaGallery } from '../../shared/media-gallery/media-gallery';
import { SiteHeader } from '../../shared/site-header/site-header';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-cats',
  imports: [SiteHeader, MediaGallery],
  templateUrl: './cats-page.html',
  host: { class: 'page-host' }
})
export class CatsPage {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly i18n: I18nService;
  protected readonly theme: ThemeService;

  /** Cat photos when `profile.catMedia` is filled; otherwise the whole gallery. */
  protected readonly catItems = profile.catMedia.length > 0 ? profile.catMedia : profile.media;

  /** Ambient cat (first featured one) plus the rest as tiles (video or photo). */
  protected readonly ambientCat = profile.featuredCats[0];
  protected readonly catTiles = profile.featuredCats.slice(1);
  protected readonly activeVideo = signal<string | null>(null);

  constructor(i18n: I18nService, theme: ThemeService) {
    this.i18n = i18n;
    this.theme = theme;
  }

  protected playVideo(event: Event, id: string): void {
    const button = event.currentTarget as HTMLElement;
    const video = button.querySelector('video');
    try {
      if (video && typeof video.play === 'function') {
        const result = video.play();
        if (result && typeof result.catch === 'function') {
          result.catch(() => undefined);
        }
      }
    } catch {
      // Some environments (or blocked autoplay) throw synchronously; the controls stay available.
    }
    this.activeVideo.set(id);
  }
}
