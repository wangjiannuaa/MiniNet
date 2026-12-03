import {Component,signal,computed, Input,viewChild,inject,viewChildren} from '@angular/core';
import { MXwidgetComponent } from '../mxwidget/mxwidget.component';
import { Aspectofview } from '../aspectofview.llm';
@Component({ 
  selector: 'bw-layoutpage',
    standalone: false,
    host:{'[style.--layoutpageheight]':'layoutpageht',
	  '[style.--layoutpagewidth]':'layoutpagewh'},
    styles:[`.layoutpage{display: block;
              height:var(--layoutpageheight);
              width:var(--layoutpagewidth)}`],
    styleUrl: './layoutpage.component.scss',
    templateUrl: './layoutpage.component.html',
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
    focus(e:Event):void{
	this.infocusing=true;

    }
     checkfocus():void{
	this.mxwidgets().forEach(async (mxwidget,index)=>{
	   
	     await mxwidget.checkfocus();
	});
	
    }
}
