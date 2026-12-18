import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
    {path:'mediaplayer',
     renderMode: RenderMode.Client
    },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }

];
