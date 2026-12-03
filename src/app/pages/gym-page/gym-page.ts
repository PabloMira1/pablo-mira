import { Component, signal } from '@angular/core';
import { profile } from '../../data/profile.data';
import { MediaGallery } from '../../shared/media-gallery/media-gallery';
import { SiteHeader } from '../../shared/site-header/site-header';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-gym',
  imports: [SiteHeader, MediaGallery],
  templateUrl: './gym-page.html',
  host: { class: 'page-host' }
})
export class GymPage {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly i18n: I18nService;
  protected readonly theme: ThemeService;

  /** Gym photos (the photo gallery under the videos). */
  protected readonly gymItems = profile.gymMedia.length > 0 ? profile.gymMedia : profile.media;

  /** Gym videos as tap-to-play tiles next to the cover. */
  protected readonly gymVideos = profile.gymVideos;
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
