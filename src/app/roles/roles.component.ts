import { Component,inject,ElementRef,AfterContentInit,Renderer2,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { SportsEquation, ControlsEquation, innerKeys,linecommand } from '../genericsofclient.inf';

class RECTSVG implements SportsEquation{
    command="rect";
    augument="0 0 20 20";
    style="background-color:blue";
    example="<rect> </rect>"
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
}
class CIRCLESVG implements SportsEquation{
        command="circle";
    augument="0 0 20 20";
    style="background-color:blue";
    example="<circle> </circle>"
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
}


class RolesComponentSVG implements ControlsEquation{
        command=linecommand.curve;
    augument=[];
    style="color:green";
    example="";
    constructor(){}
    dragon(dist:number):void{}
}





@Component({
  selector: 'bw-roles',
  standalone: false,
  styleUrl: './roles.component.scss',
  templateUrl: './roles.component.html',
})


export class RolesComponent {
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
    rolesbyebye(event:Event){

	this.eventemitter.emit(this.role);
	this.host.nativeElement.remove();
    }


}
