import { Component,ComponentRef,ViewContainerRef,ViewChild} from '@angular/core';
import { MatMenuModule} from '@angular/material/menu';
import { MatButtonModule} from '@angular/material/button';
import { PresidentComponent } from '../president/president.component';
 
@Component({
  selector: 'bw-chief-executive-officer',
  standalone: false,
  styleUrl: './chief-executive-officer.component.scss',
  templateUrl: './chief-executive-officer.component.html',
})
export class ChiefExecutiveOfficerComponent {
    @ViewChild('container1',{read:ViewContainerRef}) containerref!:ViewContainerRef;
    presidentComponentref!:ComponentRef<PresidentComponent>;
    askPresident(event:Event):void{
	this.presidentComponentref=this.containerref.createComponent(PresidentComponent);
    }

    

}
/*
alid tokens are: divider-bottom-spacing, divider-top-spacing, item-icon-size, item-spacing, item-leading-spacing, item-trailing-spacing, item-with-icon-leading-spacing, item-with-icon-trailing-spacing, container-shape, divider-color, item-label-text-color, item-icon-color, item-hover-state-layer-color, item-focus-state-layer-color, container-color, container-elevation-shadow, item-label-text-font, item-label-text-line-height, item-label-text-size, item-label-text-tracking, item-label-text-weight



 */
