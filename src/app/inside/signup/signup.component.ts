import { Component,inject,ElementRef,signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { email, form, FormField, required} from '@angular/forms/signals';
import { Userservice } from '../../User/userservice.service';

interface SignupData {
    shortid:string;
    name:string;
    email: string;
    password: string;
}

@Component({
    selector: 'bw-signup',
    standalone: true,
    styleUrl: './signup.component.css',
    templateUrl: './signup.component.html',
    imports: [FormField,MatButtonModule],
})
export class SignupComponent {
    
    private host=inject(ElementRef<HTMLElement>);

    constructor(private userservice: Userservice){}
    signupbyebye(event:Event){
	this.host.nativeElement.remove();
    }
    SignupModel = signal<SignupData>({
	shortid:"6b1521b",
	name:"Anold",
	email: "anold@movie.com",
	password: "999",
  });

  signupForm = form(this.SignupModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
    required(schemaPath.password, {message: 'Password is required'});
  });

  onSubmit(event: Event) {
    event.preventDefault();
    // Perform login logic here
    const credentials = this.SignupModel();
    console.log('Logging in with:', credentials);
      // e.g., await this.authService.login(credentials);
      this.userservice.postUser(`/abi/userspoke/${credentials.shortid}`,credentials).subscribe((response:{})=>{console.log("Response",response);});
      
  }


    
}
