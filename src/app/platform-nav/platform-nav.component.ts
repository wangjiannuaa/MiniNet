import { Component,AfterViewInit,computed, Output,EventEmitter,ElementRef,inject,HostListener} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouterOutlet,Router,RouterLink}from '@angular/router';
import { LayoutstartpointComponent} from '../layoutstartpoint/layoutstartpoint.component';
import { Aspectofview } from '../aspectofview.llm';
import { MatSidenavModule } from '@angular/material/sidenav';

@Component({
  selector: 'bw-platform-nav',
  templateUrl: './platform-nav.component.html',
    styleUrl: './platform-nav.component.css',
        host:{'[style.--downwardtop]':'downwardtop','[style.--downwardleft]':'downwardleft',
	  '[style.--upwardtop]':'upwardtop','[style.--upwardleft]':'upwardleft'
	 },
    styles:[`.layoutdirectorbuttonup{
top:var(--upwardtop);
left:var(--upwardleft);
width:50;
height:50;
}
.layoutdirectorbuttondown{
top:var(--downwardtop);
left:var(--downwardleft);
width:50;
height:50;
}
`],
  standalone: false,
})
export class PlatformNavComponent {/*software shell*/
    private readonly breakpointObserver = inject(BreakpointObserver);
    	isNavigating=computed(()=>!!this.router.currentNavigation());
       private host=inject(ElementRef<HTMLElement>);
    @Output() eventemitter = new EventEmitter<any>();
    isnotfirstpage:boolean=false;
    isnotlastpage:boolean=true;
       public aview = inject(Aspectofview);
    get downwardleft(){return window.innerWidth/2.0+"px";}
    get downwardtop(){return window.innerHeight-50+"px";}
    get upwardleft(){return window.innerWidth/2.0+"px";}
    get upwardtop(){return 0+"px";}


    
  readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );

    ngAfterViewInit():void{

	const measure={left:this.host.nativeElement.querySelector('.sidenav').offsetWidth};
	this.eventemitter.emit(measure);
    }
    constructor(private router: Router){
    }
  //  @HostListener('scroll',['$event'])
    onmatScroll(event:Event):void{
	this.hideorshowlogics(this);
	}
   
    
        upward():void{
	let ycoord=this.host.nativeElement.querySelector('mat-sidenav-content').scrollTop-(this.aview.LAYOUTPAGEHEIGHT*this.aview.LAYOUTPAGEGROUPQUOTE*this.aview.LAYOUTPAGEBROWSERVELOCITY);
	this.host.nativeElement.querySelector('mat-sidenav-content').scrollTo({
  top: ycoord,
  behavior: "auto",
});
	
	this.hideorshowlogics(this);}
    downward():void{
	let ycoord=this.host.nativeElement.querySelector('mat-sidenav-content').scrollTop+(this.aview.LAYOUTPAGEHEIGHT*this.aview.LAYOUTPAGEGROUPQUOTE*this.aview.LAYOUTPAGEBROWSERVELOCITY);
	this.host.nativeElement.querySelector('mat-sidenav-content').scrollTo({
  top: ycoord,
  behavior: "auto",
	});
	this.hideorshowlogics(this);
   }
    hideorshowlogics(thiscomponent:PlatformNavComponent):void{
	if(this.host.nativeElement.querySelector('mat-sidenav-content').scrollTop <= thiscomponent.aview.LAYOUTPAGEHEIGHT*(thiscomponent.aview.acturallayoutpages-1)) {thiscomponent.isnotlastpage=true;}else {thiscomponent.isnotlastpage=false;}
	if(this.host.nativeElement.querySelector('mat-sidenav-content').scrollTop >= thiscomponent.aview.LAYOUTPAGEHEIGHT){ thiscomponent.isnotfirstpage=true;}
	else {thiscomponent.isnotfirstpage=false;}}
    
}
