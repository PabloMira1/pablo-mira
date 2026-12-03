import { Component, signal } from '@angular/core';
import { profile } from '../../data/profile.data';
import { MediaGallery } from '../../shared/media-gallery/media-gallery';
import { SiteHeader } from '../../shared/site-header/site-header';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-walks',
  imports: [SiteHeader, MediaGallery],
  templateUrl: './walks-page.html',
  host: { class: 'page-host' }
})
export class WalksPage {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly i18n: I18nService;
  protected readonly theme: ThemeService;

  /** Walking photos when `profile.walkMedia` is filled; otherwise the whole gallery. */
  protected readonly walkItems = profile.walkMedia.length > 0 ? profile.walkMedia : profile.media;

  /** Extra walk videos shown under the ambient one; tap to play in place. */
  protected readonly walkVideos = [
    { id: 'video-002', src: 'media/video-002.mp4', poster: 'media/poster-video-002.jpg' },
    { id: 'video-004', src: 'media/video-004.mp4', poster: 'media/poster-video-004.jpg' }
  ];
  protected readonly activeVideo = signal<string | null>(null);

  /** Ambient video: starts paused; the first click plays it and reveals the controls. */
  protected readonly ambientActive = signal(false);
  protected readonly ambientPlaying = signal(false);

  constructor(i18n: I18nService, theme: ThemeService) {
    this.i18n = i18n;
    this.theme = theme;
  }

  protected toggleAmbient(event: Event): void {
    if (this.ambientActive()) {
      // Controls are visible; the native click on the video already pauses/resumes it.
      return;
    }
    this.ambientActive.set(true);
    const video = (event.currentTarget as HTMLElement).querySelector('video');
    if (video) {
      try {
        void video.play();
      } catch {
        // Autoplay restrictions surface here; the native controls stay usable.
      }
    }
  }

  protected onAmbientPlay(): void {
    this.ambientPlaying.set(true);
  }

  protected onAmbientPause(): void {
    this.ambientPlaying.set(false);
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
