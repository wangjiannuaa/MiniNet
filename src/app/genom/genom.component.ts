import { Component,Input,inject,ComponentRef,ViewContainerRef,ViewChild,ElementRef,Renderer2,RendererStyleFlags2 } from '@angular/core';
import { Aspectofview } from '../aspectofview.llm';
import { SVGComponent } from '../svg/svg.component';
//import { HttpClient,HttpHeaders } from '@angular/common/http';
import { MessageHub } from '../MessageHub/message-hub.service';

@Component({
  selector: 'bw-genom',
    standalone: false,
    host:{'[style.--genomheight]':'genomht','[style.--genomwidth]':'genomwh'},
    styles:[`.genom{display: flex;align-items:center;
height:var(--genomheight);
width:var(--genomwidth)} .genom::before{content:"🧬"}`],
  styleUrl: './genom.component.scss',
  templateUrl: './genom.component.html',
})


export class GenomComponent {//embeded genom 规律驱动的repository
    public aview = inject(Aspectofview);
    private host=inject(ElementRef<HTMLElement>);
   @Input() message!:any;
    genomheight:number;
    genomwidth:number;

    @ViewChild('pcChild6',{read:ViewContainerRef}) containerref!:ViewContainerRef;
    svgcomponentref!:ComponentRef<SVGComponent>;
    private notplaying:boolean=true;
    private notopen:boolean=true;
    private svgNS:string="http://www.w3.org/2000/svg";
    constructor(private messagehub:MessageHub,private renderer: Renderer2){
	this.genomheight=Math.floor(this.aview.LAYOUTPAGEHEIGHT/this.aview.LAYOUTPAGECAPACITY);
        this.genomwidth=this.aview.LAYOUTPAGEWIDTH;
    }
 
    get genomht(){return this.genomheight.toString()+"px"; }
    get genomwh(){return this.genomwidth.toString()+"px";}
    OnGenom(){//runtime container invokepoint in mininet role
	//vs microsoft dipatcher net macro, here is concise
	if(this.notopen){//可以通过一个类似redux的允许directive机，因为手动不是directive机加工，会歪歪扭扭。
	this.svgcomponentref=this.containerref.createComponent(SVGComponent);
	const messageleveltext=this.renderer.createText(this.message.messagelevel);
	const messagelevelnode=this.renderer.createElement('h2');
	this.renderer.appendChild(messagelevelnode,messageleveltext);
	this.renderer.appendChild(this.svgcomponentref.location.nativeElement,messagelevelnode);
	let svgNS="http://www.w3.org/2000/svg";
	const messageabouthtmlnode=this.renderer.createElement(this.message.about.html.element,this.svgNS);
	let thisrenderer = this.renderer;
	this.message.about.html.attributes.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion
	   thisrenderer.setAttribute(messageabouthtmlnode,item[0],item[1]);

	});
	this.message.about.styles?.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion	    
	    thisrenderer.setStyle(messageabouthtmlnode,item[0]?item[0]:"fill",item[1]?item[1]:"blue",RendererStyleFlags2.DashCase);
	});
	    this.renderer.appendChild(this.svgcomponentref.location.nativeElement.firstChild,messageabouthtmlnode);
	    this.notopen=false;
	    this.notplaying=true;
	}
    }
    OffGenom(){//runtime container invokepoint in mininet role
	//vs microsoft dipatcher net macro, here is concise
	if(!this.notopen){
	    this.svgcomponentref?.destroy();
	//	this.svgcomponentref.setInput('innerHTML',);
	    this.notopen=true;
	    this.notplaying=true;//ghost问题也是必须：它没在却还在活动
	}

    }
    PlaySmilGenom(){


	
	if(!this.notopen && this.notplaying && this.message.about.html.smilcontent){
	    let thisrenderer=this.renderer;
	    const animationnode=this.renderer.createElement(this.message.about.html.smilcontent.html.element,this.svgNS);
	this.message.about.html.smilcontent.html.attributes.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion
	   thisrenderer.setAttribute(animationnode,item[0],item[1]);

	});
	    this.renderer.appendChild(this.svgcomponentref.location.nativeElement.firstChild.firstChild,animationnode);
	    this.renderer.setAttribute(this.svgcomponentref.location.nativeElement.firstChild,"class","smilsvg");

	    this.notplaying =false;
	}

	
//	this.host.nativeElement.querySelector('.smilsvg').unpauseAnimations();
	//this.svgcomponentref.location.nativeElement.querySelector('svg').unpauseAnimations();
	// this.svgcomponentref.location.nativeElement.querySelector('svg').forceRedraw();
    }
    PauseSmilGenom(){

	if(!this.notopen && !this.notplaying)
	{this.renderer.removeChild(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				  this.svgcomponentref.location.nativeElement.querySelector('svg').querySelector('animate')
				   ,true,true);
	 this.notplaying=true;
	}
    }
    
    PlayGenom(){
	if(!this.notopen && this.notplaying && this.message.about.cssacontent){
	    const animationtextnode=this.renderer.createText(this.message.about.cssacontent);
	    const animationnode=this.renderer.createElement('style',this.svgNS);
	    this.renderer.appendChild(animationnode, animationtextnode);
	    
	    this.renderer.insertBefore(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				       animationnode,
				       this.svgcomponentref.location.nativeElement.querySelector('svg').firstChild);
	   	 this.notplaying=false;
	}
    }
    PauseGenom(){
	if(!this.notopen && !this.notplaying)
	{this.renderer.removeChild(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				  this.svgcomponentref.location.nativeElement.querySelector('svg').querySelector('style')
				   ,true,true);
	 	 this.notplaying=true;
	}
    }
    submitcomments():void{

	let comments ={star:5};
//	const httpHeaders = new HttpHeaders({'Content-Type':'application/json'});

        this.messagehub.postMessage(`/abi/message/${this.message.message}`,comments).subscribe((response:any)=>{console.log("Response:",response)});
	
	    }
}
