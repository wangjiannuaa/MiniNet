import { Component , Input,inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { LauncherService } from './launcher-service.service';
import { Componentlife }from '../componentlife.com';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MatButtonModule} from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';
import { PeriodicElement } from '../genericsofclient.inf';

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
    imports:[MatTableModule,MatButtonModule],
    providers:[LauncherService],
})
export class SelfTestOnLaunchComponent extends Boxinlife {
  displayedColumns: string[] = ['position', 'name', 'status'];
   // as PeriodicElement[];
    datasourcepromise!:Promise<PeriodicElement>;
    datasource!:any;
    urlstring:string="/api/selftest/syntax";
    //  observabledatasource$:Observable<any>;
    //$ is hot observable
    constructor(private launcherservice:LauncherService<PeriodicElement>){
      super("SelfTest");
    
  };
   override  ngOnInit():void{
       this.datasourcepromise = this.launcherservice.observeLauncher(this.urlstring);
    }
   hurry(event:Event):void{//cold observable
  /*    this.datasourcepromise.subscribe((response:{selftest:[{
  name: string;
  position: number;
  status: string;
  }]})=>{this.datasource=response.selftest});*/

  this.datasourcepromise.then(data => {this.datasource = data ;}).catch(error =>{console.error(error);});
       //     console.log("response.selftest:",this.datasource);
       
   }

 
	
}
