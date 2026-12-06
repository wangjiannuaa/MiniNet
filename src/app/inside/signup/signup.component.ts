import { Component,inject,AfterViewInit,ElementRef,signal,ComponentRef,ViewContainerRef,ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { email, form, FormField, required} from '@angular/forms/signals';
import { Userservice } from '../../User/userservice.service';
import { PresidentComponent } from '../../president/president.component';


interface SignupData {
    role:string;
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
    imports: [FormField,MatButtonModule,MatIconModule],
})
export class SignupComponent {
    
    private host=inject(ElementRef<HTMLElement>);
    @ViewChild('container1',{read:ViewContainerRef}) precontainerref!:ViewContainerRef;
    presidentComponentref!:ComponentRef<PresidentComponent>;
  SignupModel = signal<SignupData>({
	role:"Manager",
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
    role:any={};
    constructor(private userservice: Userservice){}
    signupbyebye(event:Event){
	this.host.nativeElement.remove();
    }
  onSubmit(event: Event) {
    event.preventDefault();
    	this.SignupModel.set(
	    {role:this.role,
	     shortid:this.SignupModel().shortid,
	     name:this.SignupModel().name,
	     email:this.SignupModel().email,
	     password:this.SignupModel().password
	    }
	    );
      
    const credentials = this.SignupModel();
    console.log('Logging in with:', credentials);
      // e.g., await this.authService.login(credentials);
      this.userservice.postUser(`/abi/userspoke/${credentials.shortid}`,credentials).subscribe((response:{})=>{console.log("Response",response);});
      
  }
    askPresident(event:Event):void{
	this.presidentComponentref=this.precontainerref.createComponent(PresidentComponent);
	//	this.presidentComponentref.setInput('eventemitter',"receiveEvent($event)");
//	this.presidentComponentref.instance.host.nativeElement.addEventListener('eventemitter',"receiveEvent($event)");

    }
    ngAfterViewInit():void{

    }
    receiveEvent(event:any){ this.role=event;}
    
}
