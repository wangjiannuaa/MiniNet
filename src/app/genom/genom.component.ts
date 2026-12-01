import { Component,Input,inject,ComponentRef,ViewContainerRef,ViewChild,ElementRef,Renderer2,RendererStyleFlags2 } from '@angular/core';
import { Aspectofview } from '../aspectofview.llm';
import { SVGComponent } from '../svg/svg.component';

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

    
    constructor(private renderer: Renderer2){
	this.genomheight=Math.floor(this.aview.LAYOUTPAGEHEIGHT/this.aview.LAYOUTPAGECAPACITY);
        this.genomwidth=this.aview.LAYOUTPAGEWIDTH;
    }
 
    get genomht(){return this.genomheight.toString()+"px"; }
    get genomwh(){return this.genomwidth.toString()+"px";}

    OnGenom(){//runtime container invokepoint in mininet role
	//vs microsoft dipatcher net macro, here is concise
	this.svgcomponentref=this.containerref.createComponent(SVGComponent);
	const messageleveltext=this.renderer.createText(this.message.messagelevel);
	const messagelevelnode=this.renderer.createElement('h2');
	this.renderer.appendChild(messagelevelnode,messageleveltext);
	
	this.renderer.appendChild(this.svgcomponentref.location.nativeElement,messagelevelnode);
	let svgNS="http://www.w3.org/2000/svg";
	const messageabouthtmlnode=this.renderer.createElement(this.message.about.html.element,svgNS);
	

	let thisrenderer = this.renderer;
	this.message.about.html.attributes.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion
	   thisrenderer.setAttribute(messageabouthtmlnode,item[0],item[1]);

	});
	this.message.about.styles?.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion
	    
	    thisrenderer.setStyle(messageabouthtmlnode,item[0]?item[0]:"fill",item[1]?item[1]:"blue",RendererStyleFlags2.DashCase);

	});

	this.renderer.appendChild(this.svgcomponentref.location.nativeElement.firstChild,messageabouthtmlnode);
    }
    OffGenom(){//runtime container invokepoint in mininet role
	//vs microsoft dipatcher net macro, here is concise
	this.svgcomponentref?.destroy();
	//	this.svgcomponentref.setInput('innerHTML',);

    }
    PlaySmilGenom(){


	
	if(this.message.about.html.smilcontent){
	    let thisrenderer=this.renderer;
	const animationnode=this.renderer.createElement(this.message.about.html.smilcontent.html.element);
	this.message.about.html.smilcontent.html.attributes.forEach(function(item:[string,string],index:number){//bigendian also called controlling inversion
	   thisrenderer.setAttribute(animationnode,item[0],item[1]);

	});
	    this.renderer.appendChild(this.svgcomponentref.location.nativeElement.firstChild.firstChild,animationnode);
	    this.renderer.setAttribute(this.svgcomponentref.location.nativeElement.firstChild,"class","smilsvg");
	}

	
//	this.host.nativeElement.querySelector('.smilsvg').unpauseAnimations();
	//this.svgcomponentref.location.nativeElement.querySelector('svg').unpauseAnimations();
	// this.svgcomponentref.location.nativeElement.querySelector('svg').forceRedraw();
    }
    PauseSmilGenom(){
	this.renderer.removeChild(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				  this.svgcomponentref.location.nativeElement.querySelector('svg').querySelector('animate')
				  ,true,true);
    }
    
    PlayGenom(){
	if(this.message.about.cssacontent){
	    const animationtextnode=this.renderer.createText(this.message.about.cssacontent);
	    const animationnode=this.renderer.createElement('style');
	    this.renderer.appendChild(animationnode, animationtextnode);
	    
	    this.renderer.insertBefore(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				       animationnode,
				       this.svgcomponentref.location.nativeElement.querySelector('svg').firstChild);
	   
	}
    }
    PauseGenom(){
	this.renderer.removeChild(this.svgcomponentref.location.nativeElement.querySelector('svg'),
				  this.svgcomponentref.location.nativeElement.querySelector('svg').querySelector('style')
				  ,true,true);

    }
    submit(){window.alert("sub");}
}
