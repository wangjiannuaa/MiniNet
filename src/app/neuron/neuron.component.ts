import { Component,Input,inject,Host,ElementRef } from '@angular/core';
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
    @Input() buffercontent!:string;/*由更新事件负责更新 */
    key!:string;
    lines:number=0;
    chars:number=0;
    constructor(){super("Neuron");}
    override ngOnInit():void{
	this.buffercontent="code here";
    }

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }
    override ngOnChanges(changes: SimpleChanges){
	console.log("changes:",this.buffercontent);

    }
    KeydownHandler(event:Event){
	this.key=(event as any).key;
    }

    KeydownEnterHandler(event:Event){
//	this.buffercontent=(event.target as any).innerText+"\n";
    }
    KeydownShiftEnterHandler(event:Event){
	event.preventDefault();
    }
    
}////embeded fragment code片段，由事件驱动repository
