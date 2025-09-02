import { provideHttpClient, withInterceptors } from "@angular/common/http";
import {
  bootstrapApplication,
  provideClientHydration,
} from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideRouter } from "@angular/router";

import { AppComponent } from "./app/app.component";
import { routes } from "./app/app.routes";
import { authInterceptor } from "./app/core/interceptors/auth.interceptor";
import { errorInterceptor } from "./app/core/interceptors/error.interceptor";
import { loadingInterceptor } from "./app/core/interceptors/loading.interceptor";

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor, loadingInterceptor])
    ),
    provideClientHydration(),
  ],
}).catch((err) => console.error("Erro ao inicializar aplicação:", err));
