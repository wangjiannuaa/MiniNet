import { Component,inject,ElementRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'bw-signout',
  standalone: false,
  styleUrl: './signout.component.scss',
  templateUrl: './signout.component.html',
})
export class SignoutComponent {
    private host=inject(ElementRef<HTMLElement>);

        signoutbyebye(event:Event){

	this.host.nativeElement.remove();
    }
}
