import {Directive,SimpleChanges,OnChanges,OnInit,AfterContentInit,AfterViewInit,AfterViewChecked,OnDestroy } from '@angular/core';
@Directive()
export abstract class Widgetinline implements OnChanges,OnInit {
    somehint:string="";
    constructor(public widgettitle:string){}
    ngOnChanges(changes: SimpleChanges):void{console.log("ngOnChanges:",this.somehint);}
    ngOnInit():void{console.log("ngOnInit:",this.somehint);}
    ngAfterContentInit():void{console.log(" ngAfterContentInit:",this.somehint);}
    ngAfterViewInit():void{console.log("ngAfterViewInit:",this.somehint);}
    ngAfterViewChecked():void{console.log("ngAfterViewChecked:",this.somehint);}
        ngOnDestroy():void{
	    console.log("ngOnDestroy:",this.somehint);
    }
}
