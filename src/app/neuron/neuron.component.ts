import { Component,inject,Host,ElementRef } from '@angular/core';
import { Widgetinline } from '../widgetinline.com';
import { Aspectofanimation }from '../aspectofanimation.llm';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { SimpleChanges} from '@angular/core';


@Component({
  selector: 'bw-neuron',
  standalone: true,
  styleUrl: './neuron.component.scss',
    templateUrl: './neuron.component.html',
    imports:[MatIconModule,MatButtonModule],
})
export class NeuronComponent extends Widgetinline{
    private host=inject(ElementRef<HTMLDivElement>);
    infocusing:boolean=false;
    buffercontent:string="code here";
    constructor(){super("Neuron");}

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }
    override ngOnChanges(changes: SimpleChanges){
	console.log("changes:",this.buffercontent);

    }
    KeydownHandler(event:Event){
	console.log(this.buffercontent);
	console.log((event.target as any).innerText+(event as any).key);
    }
}////embeded fragment code片段，由事件驱动repository
