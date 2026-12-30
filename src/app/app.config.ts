import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { BASE_API_URL } from './core/base-api-url.token';
import { headerInterceptors } from './core/interceptors/header.interceptors';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([headerInterceptors,errorInterceptor])),
    {provide:BASE_API_URL,useValue:"http://localhost:3000"},
  ]
};
