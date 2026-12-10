import { Component,Input,ElementRef,ContentChild,AfterContentChecked,viewChild,signal,computed,inject} from '@angular/core';
import { EABI } from '../eabi.message';
import { GenomComponent  } from '../genom/genom.component';
import { NeuronComponent } from '../neuron/neuron.component';
import { BaseComponent } from '../base/base.component';
import { NetComponent } from '../net/net.component';
import { CartComponent } from '../cart/cart.component';
import { IssueComponent } from '../issue/issue.component';

import { Aspectofview } from '../aspectofview.llm';
@Component({
  selector: 'bw-mxwidget',
  standalone: true,
  styleUrl: './mxwidget.component.scss',
    templateUrl: './mxwidget.component.html',
    imports:[GenomComponent,
	     NeuronComponent,
	     BaseComponent,
	     NetComponent,
	     CartComponent,
	     IssueComponent],
})
export class MXwidgetComponent {
        public aview = inject(Aspectofview);
    @ContentChild('projection')projectionRef!:ElementRef;
    essentialabi:EABI=EABI.genom;
    @Input() message!:string;
    @Input() layoutpagegrouporder!:number;
    @Input() layoutpageorder!:number;
    @Input() layoutmessageorder!:number;
    gc=viewChild(GenomComponent);
    nc=viewChild(NeuronComponent);
    infocusing:boolean=false;
  //  essentialwidgetmap!:Map<any,any>;
 
  //  gcinfocusing=this.gc()?this.gc()!.infocusing:false;
    //  ncinfocusing=this.nc()?this.nc()!.infocusing:false;
 //   getfocus():boolean{
//	return this.gcinfocusing || this.ncinfocusing;
 //   }


    
    constructor(){
	  // this.essentialwidgetmap=new Map([[EABI.genom ,this.gc ],[EABI.neuro ,this.nc ]]);
    }
    focus(event:Event):void{
	this.infocusing=true;
    }
    checkfocus():void{

		if(!(this.aview.flownowpagegrouporder == this.layoutpagegrouporder &&
		    this.aview.flownowpageorder == this.layoutpageorder &&
		    this.aview.flownowmessageorder == this.layoutmessageorder) ) {
	    this.infocusing = false;
	}

	
	if(this.infocusing){
	    this.gc()!.setfocus(true);
	    }
	else{
	    this.gc()!.setfocus(false);
	}
    }
    
    ngAfterContentChecked(){
	//console.log(this.projectionRef);//widget self-control自控

    }
    transfocus(something:any):boolean{
	if(this.infocusing) {
	    if(this.gc()!.transfocus(something)){return true;}else{return false;}
	}else return false;
    }

}
