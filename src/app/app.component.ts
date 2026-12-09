import { Component, signal,AfterViewInit,AfterViewChecked,ElementRef,ViewChild,ComponentRef,ViewContainerRef} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Aspectofview } from './aspectofview.llm';
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
//import { MediaPlayerComponent } from "./Media/media-player/media-player.component";

@Component({
  selector: 'bw-root',
  standalone: false,
  styleUrl: './app.component.css',
    templateUrl: './app.component.html',
})
export class App implements AfterViewInit,AfterViewChecked{
    protected readonly title = signal('米尼网络');
    protected isLoggedin = false;
    debut:boolean=true;
    

    constructor(private aspectofview:Aspectofview,
		private matIconRegistry: MatIconRegistry,
		private domSanitizer: DomSanitizer)    {
	    this.matIconRegistry.addSvgIcon(
 "unicorn",
		this.domSanitizer.bypassSecurityTrustResourceUrl("assets/unicorn_icon.svg")
    );
    }

    ngAfterViewInit(){
    }
    ngAfterViewChecked(){
    }

    bubble(event: Event){
	let intstructiontext= (event.target as HTMLInputElement).value;
	this.debut=false;
	event.preventDefault();
    }
    setloginstate(event:boolean){this.isLoggedin=event;}
}
