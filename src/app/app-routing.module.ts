import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component' ;
import { MediaPlayerComponent } from './Media/media-player/media-player.component' ;
import { SelfTestOnLaunchComponent } from './self-test-on-launch/self-test-on-launch.component';
import { RealityinfoComponent } from './realityinfo/realityinfo.component';
import { App } from './app.component';

 /*const routes: Routes =[{path:'realityinfo',component:RealityinfoComponent,pathMatch:'full'},
                              {path:'messagehub',component:LayoutstartpointComponent,pathMatch:'full'},
			      {path:'mediaplayer',component:MediaPlayerComponent,pathMatch:'full'},
			      {path:'selftestonlaunch' ,component:SelfTestOnLaunchComponent,pathMatch:'full'},
			{path:'' ,component:RealityinfoComponent,pathMatch:'full'},
 */const routes: Routes =[
     {path:'' ,component:App,pathMatch:'full'},
     {path:'',children:[
	 {path:'realityinfo',component:RealityinfoComponent,pathMatch:'full'},
                              {path:'messagehub',component:LayoutstartpointComponent,pathMatch:'full'},
			      {path:'mediaplayer',component:MediaPlayerComponent,pathMatch:'full'},
	 {path:'selftestonlaunch' ,component:SelfTestOnLaunchComponent,pathMatch:'full'},]
     },
 ];
/*const routes: Routes =[
     {path:'' ,component:App,
     children:[
	 {path:'realityinfo',component:RealityinfoComponent},
                              {path:'messagehub',component:LayoutstartpointComponent},
			      {path:'mediaplayer',component:MediaPlayerComponent},
	 {path:'selftestonlaunch' ,component:SelfTestOnLaunchComponent},]
     },
    ];	*/




/*appmodule is background desktop,and startup component is taskbar
                          or, route is a customElementRegistry.define record
			  autonomous custom elements (standalone) or customized built-in elements
			  (extending existing HTML elements)
			 *//*In angular use '' as root path not '/'*/

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
