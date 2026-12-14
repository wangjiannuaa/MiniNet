import { Component,inject,Input,ElementRef,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'bw-president',
  standalone: false,
  styleUrl: './president.component.css',
  templateUrl: './president.component.html',
})
export class PresidentComponent {
    private host=inject(ElementRef<HTMLElement>);
    @Input() measure!:any;
    
    @Output() eventemitter = new EventEmitter<any>();
    presidentbyebye(event:Event){
	this.eventemitter.emit('out');
	this.host.nativeElement.remove();}
}
