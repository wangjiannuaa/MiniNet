import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component';

//const routes: Routes = [{path:'messagehub',component:LayoutstartpointComponent},
		//	{path:'',component:AppComponent}];

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
