import { Component,inject,ElementRef,AfterContentInit,Renderer2 } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'bw-president',
  standalone: false,
  styleUrl: './president.component.css',
  templateUrl: './president.component.html',
})
export class PresidentComponent {
    private host=inject(ElementRef<HTMLElement>);
    originalfillcolor="blue";
    activefillcolor="red";
    prefillcolor="blue";
    manfillcolor="blue";

    constructor(private renderer2:Renderer2){};
    ngAfterContentInit():void{

	console.log(this.host);}
    President(event:Event){
	this.prefillcolor=this.activefillcolor;
	this.manfillcolor=this.originalfillcolor;
    }
    Manager(event:Event){
		this.prefillcolor=this.originalfillcolor;
	this.manfillcolor=this.activefillcolor;
    }
    presidentbyebye(event:Event){

	this.host.nativeElement.remove();
    }
}
