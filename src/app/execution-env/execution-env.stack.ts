import { Component,ElementRef,ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';
import { MatCardModule} from '@angular/material/card';
import { printMsg} from '@wingtrie/minianimation';
import {MatSliderModule} from '@angular/material/slider';
import { AnimationElementComponent } from '../Media/animation-element/animation-element.component';
/*player includes Timers injection, Scenes providers, Animations Aquirements&Activations , Playtricks Customization,respectively,
  
  then Playing by Acts.
 */

@Component({
  selector: 'bw-execution-env',
  standalone: true,
  styleUrl: './execution-env.stack.scss',
    templateUrl: './execution-env.stack.html',
    imports:[MatIconModule,MatButtonModule,MatCardModule,MatSliderModule,AnimationElementComponent],
})
export class ExecutionEnvStackComponent extends Boxinlife {
    @ViewChild('box') box!:ElementRef<HTMLElement>;
    currentTime =0;
    duration =0;
    timers=[1,2];
    properties={};
    plots={};
    onPause(){}
    onPlay(){}
    onOpen(){}
    onClose(){}
    onTimeline(){}
    onAnimate(){}
    constructor(){super("ExecutionEnvironment");}
    override ngAfterViewInit():void{

	    
//	this.box.nativeElement;
    }
    override ngOnDestroy():void{
    }
}
