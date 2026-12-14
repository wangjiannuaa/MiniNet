import { Component,inject,Input,ElementRef,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';
@Component({
  selector: 'bw-president',
  standalone: false,
  styleUrl: './president.component.css',
  templateUrl: './president.component.html',
})
export class PresidentComponent extends Boxinlife{
    private host=inject(ElementRef<HTMLElement>);
    @Input() measure!:any;
    
    @Output() eventemitter = new EventEmitter<any>();
        constructor(){
	super("President");
	}
    
    presidentbyebye(event:Event){
	this.eventemitter.emit('out');
	this.host.nativeElement.remove();}
}
