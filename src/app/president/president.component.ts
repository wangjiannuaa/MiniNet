import { Component,inject,ElementRef,AfterContentInit,Renderer2,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'bw-president',
  standalone: false,
  styleUrl: './president.component.css',
  templateUrl: './president.component.html',
})
export class PresidentComponent {
    private host=inject(ElementRef<HTMLElement>);
    @Output() eventemitter = new EventEmitter<any>();
    originalfillcolor="blue";
    activefillcolor="red";
    prefillcolor="blue";
    manfillcolor="blue";
    role:any={};

    constructor(private renderer2:Renderer2){};
    ngAfterContentInit():void{

	console.log(this.host);}
    President(event:Event){
	this.prefillcolor=this.activefillcolor;
	this.manfillcolor=this.originalfillcolor;
		this.role={mininet:"manager",
		   mongo:"manager"
			  };
	this.eventemitter.emit(this.role);
    }
    Manager(event:Event){
		this.prefillcolor=this.originalfillcolor;
	this.manfillcolor=this.activefillcolor;
	this.role={mininet:"manager",
		   mongo:"normal"
		  };
	this.eventemitter.emit(this.role);
    }
    presidentbyebye(event:Event){

	this.eventemitter.emit(this.role);
	this.host.nativeElement.remove();
    }
}
