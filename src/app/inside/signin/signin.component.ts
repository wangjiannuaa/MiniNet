import { Component,inject,ElementRef,signal } from '@angular/core';
import { MatButtonModule} from '@angular/material/button';
import {email, form, FormField,required} from '@angular/forms/signals';

interface LoginData {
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

     signinbyebye(event:Event){

	this.host.nativeElement.remove();
     }

  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});

    required(schemaPath.password, {message: 'Password is required'});
  });

  onSubmit(event: Event) {
    event.preventDefault();
    // Perform login logic here
    const credentials = this.loginModel();
    console.log('Logging in with:', credentials);
    // e.g., await this.authService.login(credentials);
  }
    
}
