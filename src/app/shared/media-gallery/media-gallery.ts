import { Component, computed, input, signal } from '@angular/core';
import type { MediaItem } from '../../data/profile.data';
import { I18nService } from '../../services/i18n.service';

const BATCH_SIZE = 12;

@Component({
  selector: 'app-media-gallery',
  imports: [],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.css',
  host: { class: 'card media-card' }
})
export class MediaGallery {
  readonly items = input.required<MediaItem[]>();
  readonly label = input.required<string>();

  protected readonly visibleCount = signal(BATCH_SIZE);
  protected readonly visibleItems = computed(() => this.items().slice(0, this.visibleCount()));

  constructor(protected readonly i18n: I18nService) {}

  protected showMore(): void {
    this.visibleCount.update((count) => Math.min(count + BATCH_SIZE, this.items().length));
  }
}
