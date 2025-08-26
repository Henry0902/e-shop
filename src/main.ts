// file: src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { App } from './app/app'; // AppComponent của bạn (standalone)
import { routes } from './app/app.routes';
import { authInterceptor } from './app/interceptors/auth.interceptor'; // viết dưới dạng function interceptor

bootstrapApplication(App, {
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
    provideRouter(routes),
    provideAnimations(),
  ],
}).catch((err) => console.error(err));
