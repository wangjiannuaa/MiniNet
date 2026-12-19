import { Component } from '@angular/core';
import { Boxinlife } from '../boxinlife.com';
import { Aspectofanimation }from '../aspectofanimation.llm';




@Component({
  selector: 'bw-neuron',
  standalone: true,
  styleUrl: './neuron.component.scss',
    templateUrl: './neuron.component.html',
    imports:[],
})
export class NeuronComponent extends Boxinlife{
    infocusing:boolean=false;
    constructor(){super("Neuron");}

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }

}////embeded fragment code片段，由事件驱动repository
