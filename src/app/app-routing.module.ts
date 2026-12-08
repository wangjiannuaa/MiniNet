import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component';
/*const routes: Routes = [{path:'messagehub',component:LayoutstartpointComponent,pathMatch:'full'},
			{path:'**',redirectTo:''}];
*/
const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
