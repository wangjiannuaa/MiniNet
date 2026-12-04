import { Component,Input } from '@angular/core';
interface Proximitystate{
    infocusing:boolean;
}


@Component({
  selector: 'bw-proximityinfo',
  standalone: false,
  styleUrl: './proximityinfo.component.scss',
  templateUrl: './proximityinfo.component.html',
})

export class ProximityinfoComponent {
    @Input()     infocusing!:boolean;
   // @Input() proximitstate!: Proximitystate;
    notfocusingword:string="";
    focusingword:string="focus";
    constructor(){
    }
}
