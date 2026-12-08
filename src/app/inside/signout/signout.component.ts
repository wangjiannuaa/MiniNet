import { Component,inject,ElementRef,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'bw-signout',
  standalone: false,
  styleUrl: './signout.component.scss',
  templateUrl: './signout.component.html',
})
export class SignoutComponent {
    private host=inject(ElementRef<HTMLElement>);
   @Output() eventemitter = new EventEmitter<any>();
        signoutbyebye(event:Event){

	this.host.nativeElement.remove();
	}
    signout(event:Event):void{
	this.eventemitter.emit(true);
		this.host.nativeElement.remove();
    }
}
