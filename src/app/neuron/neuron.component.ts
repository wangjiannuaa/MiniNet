import { Component } from '@angular/core';

@Component({
  selector: 'bw-neuron',
  standalone: true,
  styleUrl: './neuron.component.scss',
    templateUrl: './neuron.component.html',
    imports:[],
})
export class NeuronComponent {
    infocusing:boolean=false;

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }

}////embeded fragment片段，事件驱动 repository
