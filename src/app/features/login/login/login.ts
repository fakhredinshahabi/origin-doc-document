import { Component, inject, input } from '@angular/core';

import { TokenService } from '../../../core/services/tokens/token-service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private tokenService = inject(TokenService);
  private router = inject(Router);
  readonly returnUrl = input<string | undefined>();

  login() {
    this.tokenService.setAccessToken('faketoken');
    const targetUrl = this.returnUrl() ?? 'documents';
    const safeTaregetUrl =targetUrl.startsWith('/')&&!targetUrl.startsWith('//');
    this.router.navigateByUrl(safeTaregetUrl ? targetUrl : 'documents');
  }
}
