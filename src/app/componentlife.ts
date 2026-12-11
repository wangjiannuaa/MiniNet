import {Directive,SimpleChanges,OnChanges,AfterViewChecked,AfterViewInit,AfterContentChecked,AfterContentInit,OnInit} from '@angular/core';
@Directive()
export abstract class Componentlife implements AfterContentChecked ,AfterContentInit, AfterViewChecked,AfterViewInit,OnInit, OnChanges {
    somehint:string="";
    /*custom events*/
    ngOnChanges(changes: SimpleChanges):void{console.log("ngAfterviewchecked:",this.somehint);}
    ngOnInit():void{console.log("ngOninit:",this.somehint);}
    /*host events*/
    ngAfterViewChecked():void{console.log("ngAfterviewchecked:",this.somehint);}
    ngAfterViewInit():void{console.log("ngAfterviewinit:",this.somehint);}
    ngAfterContentInit():void{console.log("ngAftercontentinit:",this.somehint);}
    ngAfterContentChecked():void{console.log("ngAftercontentchecked:",this.somehint);}
 
}
