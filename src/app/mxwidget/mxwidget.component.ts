import { Component,Input,ElementRef,ContentChild,AfterContentInit,viewChild} from '@angular/core';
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

    essentialwidgetmap!:Map<any,any>;
 
    
    constructor(){
	   this.essentialwidgetmap=new Map([[EABI.genom ,this.gc ],[EABI.neuro ,this.nc ]]);
    }
    
    ngAfterContentInit(){
	//console.log(this.projectionRef);//widget self-control自控
    }

}
