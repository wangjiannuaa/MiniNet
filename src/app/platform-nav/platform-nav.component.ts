import { Component,AfterViewInit,computed, Output,EventEmitter,ElementRef,inject,HostListener} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouterOutlet,Router,RouterLink}from '@angular/router';
import { LayoutstartpointComponent} from '../layoutstartpoint/layoutstartpoint.component';
import { Aspectofview } from '../aspectofview.llm';
@Component({
  selector: 'bw-platform-nav',
  templateUrl: './platform-nav.component.html',
  styleUrl: './platform-nav.component.css',
  standalone: false,
})
export class PlatformNavComponent {
    private readonly breakpointObserver = inject(BreakpointObserver);
    	isNavigating=computed(()=>!!this.router.currentNavigation());
       private host=inject(ElementRef<HTMLElement>);
    @Output() eventemitter = new EventEmitter<any>();
    isnotfirstpage:boolean=false;
    isnotlastpage:boolean=true;
       public aview = inject(Aspectofview);
    
  readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );

    ngAfterViewInit():void{

	const measure={left:this.host.nativeElement.firstChild.firstChild.offsetWidth};
	this.eventemitter.emit(measure);
    }
    constructor(private router: Router){
    }
    @HostListener('scroll')
    onWindowScroll():void{
	this.hideorshowlogics(this);
    }
    
        upward():void{
	let ycoord=this.host.nativeElement.querySelector('.fixturenav').scrollTop-(this.aview.LAYOUTPAGEHEIGHT*this.aview.LAYOUTPAGEGROUPQUOTE*this.aview.LAYOUTPAGEBROWSERVELOCITY);
	this.host.nativeElement.querySelector('.fixturenav').scroll(this.host.nativeElement.querySelector('.fixturenav').scrollTop,ycoord);
	
	this.hideorshowlogics(this);}
    downward():void{
	let ycoord=this.host.nativeElement.querySelector('.fixturenav').scrollTop+(this.aview.LAYOUTPAGEHEIGHT*this.aview.LAYOUTPAGEGROUPQUOTE*this.aview.LAYOUTPAGEBROWSERVELOCITY);
	this.host.nativeElement.querySelector('.fixturenav').scroll(this.host.nativeElement.querySelector('.fixturenav').scrollTop,ycoord);
	this.hideorshowlogics(this);
   }
    hideorshowlogics(thiscomponent:PlatformNavComponent):void{
	if(this.host.nativeElement.querySelector('.fixturenav').scrollTop <= thiscomponent.aview.LAYOUTPAGEHEIGHT*(thiscomponent.aview.acturallayoutpages-1)) {thiscomponent.isnotlastpage=true;}else {thiscomponent.isnotlastpage=false;}
	if(this.host.nativeElement.querySelector('.fixturenav').scrollTop >= thiscomponent.aview.LAYOUTPAGEHEIGHT){ thiscomponent.isnotfirstpage=true;}
	else {thiscomponent.isnotfirstpage=false;}}
    
}
