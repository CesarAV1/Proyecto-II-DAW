import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
<<<<<<< HEAD
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
=======
import { App } from './app/app';

bootstrapApplication(App, appConfig)
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
  .catch((err) => console.error(err));
