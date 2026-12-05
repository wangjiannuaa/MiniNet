import { Component,inject,ElementRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'bw-signin',
  standalone: false,
  styleUrl: './signin.component.css',
  templateUrl: './signin.component.html',
})
export class SigninComponent {
    private host=inject(ElementRef<HTMLElement>);

     signinbyebye(event:Event){

	this.host.nativeElement.remove();
    }
}
