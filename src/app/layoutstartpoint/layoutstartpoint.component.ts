import { Component,OnInit,ViewChild,viewChild,ViewContainerRef,ComponentRef,AfterContentInit} from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LayoutpagecubeComponent } from '../layoutpagecube/layoutpagecube.component';
import {NgIf } from '@angular/common';
@Component({
  selector: 'bw-layoutstartpoint',
  standalone: true,
  styleUrl: './layoutstartpoint.component.scss',
    templateUrl: './layoutstartpoint.component.html',
    imports:[MatFormFieldModule,MatInputModule,FormsModule,LayoutpagecubeComponent,NgIf],
})

export class LayoutstartpointComponent implements OnInit {

    layoutpagecubecomponent=viewChild(LayoutpagecubeComponent);
    messagehistory!:any;
    messagesearchresult!:any;
    messages:any=[];
    focusmessagerecord:string="Ex. It makes me feel...";
    ngOnInit() {
	this.http.get<any>(`/api/manager/messagehistory`).subscribe((res)=> {this.messagehistory=res.messagehistory;});
	this.http2.get<any>(`/abi/message/genom`).subscribe((res)=> {this.messages=res.resmessages;});
	
    }
    constructor(private http:HttpClient,private http2:HttpClient){}
    ngAfterContentInit(){
    }
    showmessage(event: Event):void{
	let intstructiontext= (event.target as HTMLInputElement).value;


	let layoutpagecubetestdata1=  [[[{message:1},{message:2}],
					[{message:3},{message:4}]],[[{message:5},{message:6}],[{message:7}]]];

/*	let layoutpagecubetestdata2=  [{message:1,level:"freshman",about:{html:{element:'rect',attributes:[['x',"10"],['height',"180"],['y',"10"],['width',"180"],['id',"MyRect"]]},styles:[['stroke', "black"],['fill',"blue"],['paint-order',"stroke"]]}},{message:2},{message:3},{message:4},{message:5},{message:6},{message:7},{message:8},{message:9},{message:10},{message:11},{message:12},{message:13},{message:14},{message:15},{message:16},{message:17},{message:18},{message:19},{message:20},{message:21},{message:22},{message:23},{message:24},{message:25},{message:26},{message:27},{message:28},{message:29},{message:30},{message:31},{message:32},{message:33},{message:34},{message:35},{message:36},{message:37},{message:38}];*/
//	this.pagecubecomponentref.setInput('layoutpagecube',
	//					   layoutpagecubetestdata1);

	/*	let layoutpagecubetestdata2=  [{message:1,level:"freshman",about:{html:{element:'rect',attributes:[['x',"10"],['height',"180"],['y',"10"],['width',"180"],['id',"MyRect"]]},styles:[['stroke', "black"],['fill',"blue"],['paint-order',"stroke"]]}}];*/
	let that=this;
	this.messagesearchresult=[];
	this.messages.forEach(function(item:any,index:number){
            let messageresult:any={message:item._id,name:item.name,messagelevel:item.messagelevel,about:JSON.parse(item.about)};
	    that.messagesearchresult.splice(index,0,messageresult);
	    console.log(messageresult);
	}); }
    focus(event:Event):void{
	if(((event.target) as Element).tagName == "text"){
	    this.focusmessagerecord= ((((event.target as Node).parentNode as Node).parentNode as Node).parentNode as HTMLElement).id;
	}
    }
    
    
    submitcomments(event:Event):void{
	alert((event.target as HTMLTextAreaElement).value);
	this.layoutpagecubecomponent()!.transfocus((event.target as HTMLTextAreaElement).value);
    }
	
}
//-字号在render.createElement的flags中有说明
