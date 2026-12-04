import { Component,Input } from '@angular/core';
interface ProximityState{
    infocusing:boolean;
}


@Component({
  selector: 'bw-proximityinfo',
  standalone: false,
  styleUrl: './proximityinfo.component.scss',
  templateUrl: './proximityinfo.component.html',
})

export class ProximityinfoComponent {
    @Input()     proximitystate!:ProximityState;
  
    notfocusingword:string="";
    focusingword:string="focus";
    constructor(){
    }
}
