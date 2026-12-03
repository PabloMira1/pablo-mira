import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { HomePage } from './pages/home-page/home-page';
import { CatsPage } from './pages/cats-page/cats-page';
import { routes } from './app.routes';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('renders the profile in Spanish by default', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Pablo Mira Barrera');
    expect(compiled.querySelector('.stack-card h2')?.textContent).toContain('Stack tecnológico');
    expect(compiled.querySelectorAll('.nav-links a').length).toBe(4);
  });

  it('switches language immediately', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.language-switch button:last-child')?.click();
    fixture.detectChanges();
    expect(document.documentElement.lang).toBe('en');
    expect(compiled.querySelector('.stack-card h2')?.textContent).toContain('Tech stack');
  });

  it('loads the full anime list', async () => {
    const originalFetch = globalThis.fetch;
    const titles = Array.from({ length: 30 }, (_, i) => 'Anime ' + (i + 1));
    globalThis.fetch = (async () =>
      ({
        ok: true,
        json: async () => ({ titles })
      }) as unknown as Response) as typeof fetch;

    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    try {
      const waitFor = async (predicate: () => boolean) => {
        for (let i = 0; i < 80; i++) {
          fixture.detectChanges();
          if (predicate()) {
            return;
          }
          await new Promise((resolve) => setTimeout(resolve, 10));
        }
        throw new Error('Timed out waiting for the anime list to render');
      };
      await waitFor(() => compiled.querySelectorAll('.anime-list li').length === 30);
      expect(compiled.querySelectorAll('.anime-list li').length).toBe(30);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('loads the media gallery in batches', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.media-heading .muted')?.textContent).toBe('34');
    expect(compiled.querySelectorAll('.media-grid img, .media-grid video').length).toBe(12);

    compiled.querySelector<HTMLButtonElement>('.media-more')?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.media-grid img, .media-grid video').length).toBe(24);
  });
});

describe('CatsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatsPage],
      providers: [provideRouter(routes)]
    }).compileComponents();
    localStorage.clear();
  });

  it('shows the three named cats and links to their full-size photos', () => {
    const fixture = TestBed.createComponent(CatsPage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const names = Array.from(compiled.querySelectorAll('.cat-name')).map((el) => el.textContent?.trim());
    expect(names).toEqual(['Caps', 'Noah', 'Tammy']);

    const tiles = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('a.walk-video-tile'));
    expect(tiles.length).toBe(2);
    expect(tiles.every((tile) => tile.getAttribute('target') === '_blank' && tile.querySelector('img'))).toBe(true);
    expect(tiles[0].querySelector('img')?.getAttribute('src')).toBe('media/photo-103.webp');
  });
});