import { Component } from '@angular/core';
import { Boxinlife } from '../boxinlife.com';
@Component({
  imports: [],
  selector: 'bw-realityinfo',
  styleUrl: './realityinfo.component.scss',
  templateUrl: './realityinfo.component.html',
})
export class RealityinfoComponent extends Boxinlife{
    constructor(){
	super("RealityInfo");
    }
}
