import {Component,signal,computed, Input,viewChild,inject,viewChildren} from '@angular/core';
import { MXwidgetComponent } from '../mxwidget/mxwidget.component';
import { Aspectofview } from '../aspectofview.llm';
@Component({ 
  selector: 'bw-layoutpage',
    standalone: true,
    host:{'[style.--layoutpageheight]':'layoutpageht',
	  '[style.--layoutpagewidth]':'layoutpagewh'},
    styles:[`.layoutpage{display: block;
              height:var(--layoutpageheight);
              width:var(--layoutpagewidth)}`],
    styleUrl: './layoutpage.component.scss',
    templateUrl: './layoutpage.component.html',
    imports:[MXwidgetComponent],
})
export class LayoutpageComponent {
     @Input() layoutpage!:any;
     public aview = inject(Aspectofview);
     layoutpageheight:number;
    layoutpagewidth:number;
    @Input() layoutpagegrouporder!:number;
    @Input() layoutpageorder!:number;
    mxwidgets=viewChildren(MXwidgetComponent);

    
    infocusing:boolean=false;
    constructor(){
	this.layoutpageheight=this.aview.LAYOUTPAGEHEIGHT;
        this.layoutpagewidth=this.aview.LAYOUTPAGEWIDTH;}
    get layoutpageht(){return this.layoutpageheight.toString()+"px"; }
    get layoutpagewh(){return this.layoutpagewidth.toString()+"px"; }

    checkfocus():void{

	if(!(this.aview.flownowpagegrouporder == this.layoutpagegrouporder &&
	    this.aview.flownowpageorder == this.layoutpageorder) ) {
	    this.infocusing = false;
	}
	
	this.mxwidgets().forEach(async (mxwidget,index)=>{
	     await mxwidget.checkfocus();
	});	
     }
    focus(event:Event):void{
	this.infocusing=true;
    }
    transfocus(something:any):boolean{
	if(this.infocusing){
	    let ret=false;
	    this.mxwidgets().forEach((mxwidget,index)=>{

		if(mxwidget.transfocus(something))
		    ret= true;
	     
	    });
	    this.infocusing=true;
	    return ret;
	}else {return false;}
	
    }
}
