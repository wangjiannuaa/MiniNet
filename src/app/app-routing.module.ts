import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component' ;
import { MediaPlayerComponent } from './Media/media-player/media-player.component' ;

/*const routes: Routes = [{path:'messagehub',component:LayoutstartpointComponent,pathMatch:'full'},
			{path:'**' ,redirectTo:'/'}];*/

export const routes: Routes =[{path:'',component:LayoutstartpointComponent,pathMatch:'full'},
			      {path:'mediaplayer',component:MediaPlayerComponent,pathMatch:'full'},
    ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
