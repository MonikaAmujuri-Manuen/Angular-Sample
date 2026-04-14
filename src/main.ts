import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Home, List, LucideAngularModule, Pencil, PlusCircle, Trash2, User } from 'lucide-angular';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(LucideAngularModule.pick({ Home, List, Pencil, PlusCircle, Trash2, User })),
    provideHttpClient()
  ]
});
