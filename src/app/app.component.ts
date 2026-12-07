import { Component, signal,AfterViewInit,AfterViewChecked,ElementRef,ViewChild,ComponentRef,ViewContainerRef} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Aspectofview } from './aspectofview.llm';
import { LayoutpagegroupComponent } from './layoutpagegroup/layoutpagegroup.component';
import { LayoutpageComponent} from './layoutpage/layoutpage.component';
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
//import { ChiefExecutiveOfficerComponent } from './chief-executive-officer/chief-executive-officer.component' ;
@Component({
  selector: 'bw-root',
  standalone: false,
  styleUrl: './app.component.css',
    templateUrl: './app.component.html',
  //  imports:[ChiefExecutiveOfficerComponent],


})
export class App implements AfterViewInit,AfterViewChecked{
    protected readonly title = signal('米尼网络');
    protected isLoggedin = false;
    pagegroupnumout:number=1;
    debut:boolean=true;
    
    @ViewChild('pcchild1')layoutpage!:LayoutpageComponent;
    constructor(private aspectofview:Aspectofview,private matIconRegistry: MatIconRegistry,private domSanitizer: DomSanitizer)    {
	    this.matIconRegistry.addSvgIcon(
 "unicorn",
		this.domSanitizer.bypassSecurityTrustResourceUrl("assets/unicorn_icon.svg")
    );
    }

    ngAfterViewInit(){
	//	this.outerdiv.nativeElement.focus();

    }
    ngAfterViewChecked(){
//	console.error(this.layoutpagegroup.pagegroupnum == 1 );
    }

    bubble(event: Event){
	let intstructiontext= (event.target as HTMLInputElement).value;
	this.debut=false;
	event.preventDefault();
    }
    setloginstate(event:boolean){this.isLoggedin=event;}
}
