import { Component,AfterViewInit,computed, Output,EventEmitter,ElementRef,inject} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouterOutlet,Router,RouterLink}from '@angular/router';
import { LayoutstartpointComponent} from '../layoutstartpoint/layoutstartpoint.component';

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
    
}
