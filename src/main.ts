import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import {  customeInterceptor } from './InterceptorService/custome.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';
bootstrapApplication(AppComponent,

  
  appConfig)
  .catch((err) => console.error(err));
