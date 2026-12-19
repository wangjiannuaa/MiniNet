import { Component,ComponentRef,
	 ViewContainerRef,ViewChild,
	 Output,EventEmitter,inject,
	 AfterViewChecked,OnDestroy} from '@angular/core';
import { MatMenuModule} from '@angular/material/menu';
import { MatButtonModule} from '@angular/material/button';
import { PresidentComponent } from '../president/president.component';
import { SignupComponent} from '../inside/signup/signup.component';
import { SigninComponent} from '../inside/signin/signin.component';
import { SignoutComponent} from '../inside/signout/signout.component';
import { ChieftechniqueofficerComponent} from '../chieftechniqueofficer/chieftechniqueofficer.component';
import { filter,Subscription} from 'rxjs';
import { Overlay,OverlayModule,OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'bw-chief-executive-officer',
  standalone: false,
  styleUrl: './chief-executive-officer.component.scss',
    templateUrl: './chief-executive-officer.component.html',
})
export class ChiefExecutiveOfficerComponent implements OnDestroy {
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
    private overlay= inject(Overlay);
    private viewContainerRef=inject(ViewContainerRef);
    private overlayRef?: OverlayRef;
    private subscriptions = new Subscription();

    private signoutdialog=inject(MatDialog);
    
    askPresident2(event:Event):void{
	this.presidentComponentref=this.containerref.createComponent(PresidentComponent);
		this.presidentComponentref.setInput('measure',this.measureforsignoutcomp);
    }
    askPresident(event:Event):void{
	if(this.overlayRef) return;

	const ref= this.overlay.create({
	    width:'1000px',
	    height:'650px',
	    hasBackdrop:true,
	    backdropClass: 'cdk-overlay-transparent-backdrop',
	  /*  positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),*/
	    scrollStrategy:this.overlay.scrollStrategies.noop(),
	});
	this.overlayRef=ref;
	this.presidentComponentref=ref.attach(new ComponentPortal(PresidentComponent,this.viewContainerRef));
	this.presidentComponentref.instance.eventemitter.subscribe((value:string)=> {this.PresidentoutEvent(value);});
	this.presidentComponentref.setInput('measure',this.measureforsignoutcomp);
	this.subscriptions.add(ref.backdropClick().subscribe(()=>this.close()));
	this.subscriptions.add(ref.keydownEvents().pipe(filter(event => event.key === 'Escape')).subscribe(()=> this.close()));
    }
    askSignout(event:Event):void{
	const ref=this.signoutdialog.open(SignoutComponent,
					  {data:{signinname: 'user'},}
					 );
      ref.componentInstance.eventemitter.subscribe(value => {this.receiveoutEvent(value);});
	ref.afterClosed().subscribe(result => {
	    if(result !== undefined){

		ref.componentInstance.dialogsignout();
		console.log('Dialog result:',result);
	    }
	});
	window.location.href = "http://localhost:4200";
    }
    PresidentoutEvent(value:string):void{
	this.close();
    }
    ProtagnistoutEvent(value:string):void{
	this.close();
    }
    askProtagnist(event:Event):void{
		if(this.overlayRef) return;
	const ref= this.overlay.create({
	    hasBackdrop:true,
	    backdropClass: 'cdk-overlay-transparent-backdrop',
	  /*  positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),*/
	    scrollStrategy:this.overlay.scrollStrategies.block(),});
	this.overlayRef=ref;
	this.protagnistComponentref=ref.attach(new ComponentPortal(ChieftechniqueofficerComponent,this.viewContainerRef));
	this.protagnistComponentref.instance.eventemitter.subscribe((value:string) => {this.ProtagnistoutEvent(value);});
	this.protagnistComponentref.setInput('measure',this.measureforsignoutcomp);
	this.subscriptions.add(ref.backdropClick().subscribe(()=>this.close()));
	this.subscriptions.add(ref.keydownEvents().pipe(filter(event => event.key === 'Escape')).subscribe(()=> this.close()));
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
    
    askSignout2(event:Event):void{
	this.signoutComponentref=this.containerref.createComponent(SignoutComponent);
	this.signoutComponentref.instance.eventemitter.subscribe(value => {this.receiveoutEvent(value);});
		this.signoutComponentref.setInput('measure',this.measureforsignoutcomp);
    }  
    receiveoutEvent(event:boolean){ this.login=(event ==true)?false:true;
                                    this.eventemitter.emit((event ==true)?false:true);}
    receivenotification(event:any){
	this.measureforsignoutcomp=event;
	console.log(event);
    }
    ngOnDestroy():void{
	this.close();
    }
    close():void{
	this.subscriptions.unsubscribe();
	this.subscriptions = new Subscription();
	this.overlayRef?.dispose();
	this.overlayRef = undefined;
    }
    /**/




    
}
/*
alid tokens are: divider-bottom-spacing, divider-top-spacing, item-icon-size, item-spacing, item-leading-spacing, item-trailing-spacing, item-with-icon-leading-spacing, item-with-icon-trailing-spacing, container-shape, divider-color, item-label-text-color, item-icon-color, item-hover-state-layer-color, item-focus-state-layer-color, container-color, container-elevation-shadow, item-label-text-font, item-label-text-line-height, item-label-text-size, item-label-text-tracking, item-label-text-weight



 */
