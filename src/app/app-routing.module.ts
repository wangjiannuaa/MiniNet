import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component' ;
import { MediaPlayerComponent } from './Media/media-player/media-player.component' ;
import { SelfTestOnLaunchComponent } from './self-test-on-launch/self-test-on-launch.component';
import { RealityinfoComponent } from './realityinfo/realityinfo.component';
//import { App } from './app.component';

export const routes: Routes =[{path:'realalityinfo',component:RealityinfoComponent,pathMatch:'full'},
                              {path:'messagehub',component:LayoutstartpointComponent,pathMatch:'full'},
			      {path:'mediaplayer',component:MediaPlayerComponent,pathMatch:'full'},
			      {path:'selftestonlaunch' ,component:SelfTestOnLaunchComponent,pathMatch:'full'},
			      {path:'**' ,component:RealityinfoComponent,pathMatch:'full'},
			     
    ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
