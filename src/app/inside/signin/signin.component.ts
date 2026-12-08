import { Component,inject,ElementRef,signal,Output,EventEmitter } from '@angular/core';
import { MatButtonModule} from '@angular/material/button';
import {email, form, FormField,required} from '@angular/forms/signals';

interface SigninData {
  email: string;
  password: string;
}


@Component({
  selector: 'bw-signin',
  standalone: true,
  styleUrl: './signin.component.css',
    templateUrl: './signin.component.html',
        imports: [FormField,MatButtonModule],
})
export class SigninComponent {
    private host=inject(ElementRef<HTMLElement>);
   @Output() eventemitter = new EventEmitter<any>();
     signinbyebye(event:Event){

	this.host.nativeElement.remove();
     }

  signinModel = signal<SigninData>({
    email: '',
    password: '',
  });

  signinForm = form(this.signinModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});

    required(schemaPath.password, {message: 'Password is required'});
  });

  onSubmit(event: Event) {
    event.preventDefault();
    // Perform signin logic here
    const credentials = this.signinModel();
    console.log('Logging in with:', credentials);
      // e.g., await this.authService.signin(credentials);
      this.eventemitter.emit(true);
      	this.host.nativeElement.remove();
  }
    
}
