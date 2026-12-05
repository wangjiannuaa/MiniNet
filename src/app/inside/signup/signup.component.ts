import { Component,inject,ElementRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'bw-signup',
  standalone: false,
  styleUrl: './signup.component.css',
  templateUrl: './signup.component.html',
})
export class SignupComponent {
    private host=inject(ElementRef<HTMLElement>);
 signupbyebye(event:Event){

	this.host.nativeElement.remove();
    }
}
