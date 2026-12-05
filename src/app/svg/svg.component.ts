import { Component,inject,ElementRef } from '@angular/core';

@Component({
  selector: 'bw-svg',
  standalone: false,
  templateUrl: './svg.component.html',
})
export class SVGComponent {
    private host=inject(ElementRef<SVGElement>);

    doodle():void{}
    implant():void{
	this.host.nativeElement.querySelector('svg').addEventListener('load',(event: Event)=>{
	

	});}
}
