import { Component,inject,ElementRef,AfterContentInit } from '@angular/core';

@Component({
  selector: 'bw-president',
  standalone: false,
  styleUrl: './president.component.css',
  templateUrl: './president.component.html',
})
export class PresidentComponent {
   private host=inject(ElementRef<HTMLElement>);

    ngAfterContentInit():void{

	alert(this.host);}

}
