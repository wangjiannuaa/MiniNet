import { Component,ElementRef,ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';

import { printMsg} from '@wingtrie/minianimation';


@Component({
  selector: 'bw-execution-env',
  standalone: true,
  styleUrl: './execution-env.stack.scss',
    templateUrl: './execution-env.stack.html',
    imports:[MatIconModule,MatButtonModule],
})
export class ExecutionEnvStackComponent extends Boxinlife {
    @ViewChild('box') box!:ElementRef<HTMLElement>;

    constructor(){super("ExecutionEnvironment");}
    override ngAfterViewInit():void{

	    
//	this.box.nativeElement;
    }
    override ngOnDestroy():void{

    }
}
