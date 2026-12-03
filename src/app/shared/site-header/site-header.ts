import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html'
})
export class SiteHeader {
  constructor(
    protected readonly i18n: I18nService,
    protected readonly theme: ThemeService
  ) {}
}
