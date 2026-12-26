import { Component,inject,ElementRef,AfterContentInit,Renderer2,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { SportsEquation, ControlsEquation, innerKey,linecommand } from '../genericsofclient.inf';

class RECTSVG implements SportsEquation{
    command="rect";
    argument="0 0 20 20";
    style="background-color:blue";
    example="<rect> </rect>"
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
    dragon(mousedir:{dir:number[]}):void{}
}
class CIRCLESVG implements SportsEquation{
        command="circle";
    argument="0 0 20";
    style="background-color:red";
    example="<circle> </circle>"
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
}


class RolesComponentSVG implements ControlsEquation{
        command:linecommand=linecommand.curve;
    argument0:innerKey={ centeru:0,centerv:0,edgesize:0};
    argument1:innerKey={ centeru:0,centerv:0,edgesize:0};
    style:string="color:green";
    example:string="";

        constructor(start: SportsEquation,end: SportsEquation){
	

    }
    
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
    presidentgraph=new RECTSVG();
    managergraph=new CIRCLESVG();
    controlcurve=new RolesComponentSVG(this.presidentgraph,this.managergraph);

    constructor(private renderer2:Renderer2){};

    rectdragon(event:Event){
	if(((event as MouseEvent).buttons & 1) != 0){
	(event.target as SVGElement).style.fill="yellow";
	this.presidentgraph.dragon({dir:[(event as MouseEvent).movementX,(event as MouseEvent).movementY]});
    }
    }
    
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
