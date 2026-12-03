import { Component } from '@angular/core';

@Component({
  selector: 'bw-neuron',
  standalone: false,
  styleUrl: './neuron.component.scss',
  templateUrl: './neuron.component.html',
})
export class NeuronComponent {
    infocusing:boolean=false;

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }

}////embeded fragment片段，事件驱动 repository
