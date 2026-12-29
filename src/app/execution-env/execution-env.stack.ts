import { Component,ElementRef,ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';
import { gsap } from 'gsap';
@Component({
  selector: 'bw-execution-env',
  standalone: true,
  styleUrl: './execution-env.stack.scss',
    templateUrl: './execution-env.stack.html',
    imports:[MatIconModule,MatButtonModule],
})
export class ExecutionEnvStackComponent extends Boxinlife {
    @ViewChild('box') box!:ElementRef<HTMLElement>;
    private ctx?:gsap.Context;
    constructor(){super("ExecutionEnvironment");}
    override ngAfterViewInit():void{
	this.ctx=gsap.context(()=> {
	    gsap.from(this.box.nativeElement,{
		opacity:0,
		y:30,
		duration:0.6,
	    });
	    
	},this.box.nativeElement);
    }
    override ngOnDestroy():void{
	this.ctx?.revert();
    }
}
