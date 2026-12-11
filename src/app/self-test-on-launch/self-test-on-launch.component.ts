import { Component , Input,inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { LauncherService } from './launcher-service.service';
import { Componentlife }from '../componentlife';
import { Observable } from 'rxjs';
export interface PeriodicElement {
  name: string;
  position: number;
  status: string;
}

/*const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', status: 'H'},
  {position: 2, name: 'Helium', status: 'He'},
  {position: 3, name: 'Lithium', status: 'Li'}
];
*/



@Component({
  selector: 'bw-self-test-on-launch',
  standalone:true,
  styleUrl: './self-test-on-launch.component.scss',
    templateUrl: './self-test-on-launch.component.html',
    imports:[MatTableModule],
    providers:[LauncherService],
})
export class SelfTestOnLaunchComponent extends Componentlife {
  displayedColumns: string[] = ['position', 'name', 'status'];
   // as PeriodicElement[];
    datasource!:any;
    //  observabledatasource$:Observable<any>;
    //$ is hot observable
    constructor(private launcherservice:LauncherService){
      super();
    
  };
   override  ngOnInit():void{
       this.launcherservice.observeLauncherTest().subscribe((response:{selftest:[{
  name: string;
  position: number;
  status: string;
       }]})=>{this.datasource=response.selftest});

       console.log("response.selftest:",this.datasource);
   }

    displaycontent(event:Event):void{
	
    }
}
