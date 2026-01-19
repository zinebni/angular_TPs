import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Point d'entrée de l'application
 * Bootstrap l'application Angular avec la configuration
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

