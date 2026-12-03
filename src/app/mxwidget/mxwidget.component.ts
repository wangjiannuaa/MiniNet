import { Component,Input,ElementRef,ContentChild,AfterContentChecked,viewChild,signal,computed} from '@angular/core';
import { EABI } from '../eabi.message';
import { GenomComponent  } from '../genom/genom.component';
import { NeuronComponent } from '../neuron/neuron.component';

@Component({
  selector: 'bw-mxwidget',
  standalone: false,
  styleUrl: './mxwidget.component.scss',
  templateUrl: './mxwidget.component.html',
})
export class MXwidgetComponent {
    @ContentChild('projection')projectionRef!:ElementRef;
    essentialabi:EABI=EABI.genom;
    @Input() message!:string;
    @Input() layoutpagegrouporder!:number;
    @Input() layoutpageorder!:number;
    @Input() layoutmessageorder!:number;
    gc=viewChild(GenomComponent);
    nc=viewChild(NeuronComponent);

  //  essentialwidgetmap!:Map<any,any>;
 
    gcinfocusing=this.gc()?this.gc()!.infocusing:false;
    ncinfocusing=this.nc()?this.nc()!.infocusing:false;
    constructor(){
	  // this.essentialwidgetmap=new Map([[EABI.genom ,this.gc ],[EABI.neuro ,this.nc ]]);
    }
    getfocus():boolean{
	return this.gcinfocusing || this.ncinfocusing;
    }
    setfocus(focusstate:boolean):void{

    }
    
    ngAfterContentChecked(){
	//console.log(this.projectionRef);//widget self-control自控

    }

}
