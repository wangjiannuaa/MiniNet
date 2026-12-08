import { Component,AfterViewInit, Output,EventEmitter,ElementRef,inject} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'bw-platform-nav',
  templateUrl: './platform-nav.component.html',
  styleUrl: './platform-nav.component.css',
  standalone: false,
})
export class PlatformNavComponent {
    private readonly breakpointObserver = inject(BreakpointObserver);
       private host=inject(ElementRef<HTMLElement>);
  @Output() eventemitter = new EventEmitter<any>();
  readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );

    ngAfterViewInit():void{

	const measure={left:this.host.nativeElement.firstChild.offsetWidth};
	this.eventemitter.emit(measure);
    }
    
}
