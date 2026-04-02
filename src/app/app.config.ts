import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {provideAnimations} from '@angular/platform-browser/animations';
import { NgxSpinnerModule } from "ngx-spinner";
import { loadingInterceptor } from './core/interceptors/loading/loading-interceptor';
import { headersInterceptor } from './core/interceptors/header/headers-interceptor';
import { provideToastr } from 'ngx-toastr';
import { unauthorizedInterceptor } from './core/interceptors/unauthorized/unauthorized-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideToastr(),
    importProvidersFrom(NgxSpinnerModule ),
    provideHttpClient(withFetch() , withInterceptors([loadingInterceptor,headersInterceptor,unauthorizedInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
