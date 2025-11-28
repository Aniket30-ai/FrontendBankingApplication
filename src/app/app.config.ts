import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
// import { provideClientHydration } from '@angular/platform-browser';
// import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { AuthInterceptor } from './AuthService/auth.interceptor';
// import { AuthInterceptor } from './InterceptorService/auth.interceptor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideAnimations } from '@angular/platform-browser/animations';
export const appConfig: ApplicationConfig = {
	providers: [

		provideHttpClient(),
		provideAnimations(),

		// {
		//   provide: HTTP_INTERCEPTORS,
		//   useClass: AuthInterceptor,
		//   multi: true,
		// },

		provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)
		// provideClientHydration(),
		// provideAnimationsAsync()
	]
};

//I keep the new line
