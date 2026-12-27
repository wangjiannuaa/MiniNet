import { Component,inject,ElementRef,AfterContentInit,Renderer2,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { SportsEquation, ControlsEquation, innerKey,linecommand } from '../genericsofclient.inf';

class RECTSVG implements SportsEquation{
    command="rect";
    argument="10 20 20 40";
    argumentparsed:string[]=[];
    argumentparseInt:number[]=[];
    argumentunderstanding=/(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/;
    style="background-color:blue";
    example="<rect> </rect>";
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
    dragon(mousedir:{dir:number[]}):void{

	let r=this.argumentparseInt;
	this.argumentparsed=[(r[0]+mousedir.dir[0]).toString(),(r[1]+mousedir.dir[1]).toString()
			     ,r[2].toString(),r[3].toString()];
        this.argumentparseInt=[(r[0]+mousedir.dir[0]),(r[1]+mousedir.dir[1])
			     ,r[2],r[3]];
    }
    RectData():number[]{

	if(this.argumentunderstanding.test(this.argument)){
	    return [parseInt(RegExp.$1, 10),parseInt(RegExp.$2, 10),parseInt(RegExp.$3, 10),parseInt(RegExp.$4, 10)];
	}else return [];
    }
    RectStringData():string[]{
	let array;
	if(array = this.argumentunderstanding.exec(this.argument)){
	    return [`${array[1]}`,`${array[2]}`,`${array[3]}`,`${array[4]}`];
    }return [];
    }
}
class CIRCLESVG implements SportsEquation{
        command="circle";
    argument="0 0 20";
    argumentunderstanding=/(\d+)\s+(\d+)\s+(\d+)/;
    style="background-color:red";
    example="<circle> </circle>"
    constructor(){}
    plusplus(size:number):void{}
    minusminus(size:number):void{}
      CircleData():number[]{

	if(this.argumentunderstanding.test(this.argument)){
	    return [parseInt(RegExp.$1, 10),parseInt(RegExp.$2, 10),parseInt(RegExp.$3, 10)];
	}else return [];
      }
    CircleStringData():string[]{
	let array;
	if(array = this.argumentunderstanding.exec(this.argument)){
	return [`${array[1]}`,`${array[2]}`,`${array[3]}`];
    }return [];
    }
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
	this.presidentgraph.argumentparsed=this.presidentgraph.RectStringData();
	this.presidentgraph.argumentparseInt=this.presidentgraph.RectData();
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
