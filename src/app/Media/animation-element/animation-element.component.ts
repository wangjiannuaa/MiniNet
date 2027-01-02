import { Component,Input,Output,EventEmitter } from '@angular/core';
import {Boxinlife} from '../../boxinlife.com';
@Component({
  selector: 'bw-animation-element',
  standalone: true,
  styleUrl: './animation-element.component.scss',
    templateUrl: './animation-element.component.html',
    imports:[],
})
export class AnimationElementComponent extends Boxinlife {
    @Input() properties!:any;
    @Input() plots!:any;
    @Output() pause:EventEmitter<any>;
    @Output() play:EventEmitter<any>;
    @Output() open:EventEmitter<any>;
    @Output() close:EventEmitter<any>;

    constructor(){
	super("AnimationElement");
	this.pause=new EventEmitter<any>();
	this.play=new EventEmitter<any>();
	this.open=new EventEmitter<any>();
	this.close=new EventEmitter<any>();
	
    }
    
}
