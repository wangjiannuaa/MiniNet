import { Component,ComponentRef,ViewContainerRef,ViewChild,Output,EventEmitter,AfterViewChecked} from '@angular/core';
import { MatMenuModule} from '@angular/material/menu';
import { MatButtonModule} from '@angular/material/button';
import { PresidentComponent } from '../president/president.component';
import { SignupComponent} from '../inside/signup/signup.component';
import { SigninComponent} from '../inside/signin/signin.component';
import { SignoutComponent} from '../inside/signout/signout.component';
import { ChieftechniqueofficerComponent} from '../chieftechniqueofficer/chieftechniqueofficer.component';
 
@Component({
  selector: 'bw-chief-executive-officer',
  standalone: false,
  styleUrl: './chief-executive-officer.component.scss',
    templateUrl: './chief-executive-officer.component.html',
})
export class ChiefExecutiveOfficerComponent {
    @ViewChild('container1',{read:ViewContainerRef}) containerref!:ViewContainerRef;
    presidentComponentref!:ComponentRef<PresidentComponent>;
    protagnistComponentref!:ComponentRef<ChieftechniqueofficerComponent>;
    signoutComponentref!:ComponentRef<SignoutComponent>;
    
  @Output() eventemitter = new EventEmitter<any>();
      @ViewChild('container2',{read:ViewContainerRef}) sigcontainerref!:ViewContainerRef;
signupComponentref!:ComponentRef<SignupComponent>;
signinComponentref!:ComponentRef<SigninComponent>;
    measureforsignoutcomp!:any;
    login:boolean=false;
    askPresident(event:Event):void{
	this.presidentComponentref=this.containerref.createComponent(PresidentComponent);
		this.presidentComponentref?.setInput('measure',this.measureforsignoutcomp);
    }

    askProtagnist(event:Event):void{
	this.protagnistComponentref=this.containerref.createComponent(ChieftechniqueofficerComponent);
		this.protagnistComponentref?.setInput('measure',this.measureforsignoutcomp);
    }
    /*以下两个菜单项不需要尺寸调整*/
    askSignup(event:Event):void{
	this.signupComponentref=this.sigcontainerref.createComponent(SignupComponent);

    }
    askSignin(event:Event):void{
	this.signinComponentref=this.sigcontainerref.createComponent(SigninComponent);
		this.signinComponentref.instance.eventemitter.subscribe(value => {this.receiveinEvent(value);});
    }
    receiveinEvent(event:any){
	this.login=event;
	this.eventemitter.emit(event);}
    
    askSignout(event:Event):void{
	this.signoutComponentref=this.containerref.createComponent(SignoutComponent);
	this.signoutComponentref?.setInput('measure',this.measureforsignoutcomp);
		this.signoutComponentref.instance.eventemitter.subscribe(value => {this.receiveoutEvent(value);});
    }  
    receiveoutEvent(event:boolean){ this.login=(event ==true)?false:true;
                                    this.eventemitter.emit((event ==true)?false:true);}
    receivenotification(event:any){
	this.measureforsignoutcomp=event;
	console.log(event);
    }
    ngAfterViewChecked():void{
	
    }
}
/*
alid tokens are: divider-bottom-spacing, divider-top-spacing, item-icon-size, item-spacing, item-leading-spacing, item-trailing-spacing, item-with-icon-leading-spacing, item-with-icon-trailing-spacing, container-shape, divider-color, item-label-text-color, item-icon-color, item-hover-state-layer-color, item-focus-state-layer-color, container-color, container-elevation-shadow, item-label-text-font, item-label-text-line-height, item-label-text-size, item-label-text-tracking, item-label-text-weight



 */
