import {Directive,SimpleChanges,OnChanges,AfterViewChecked,AfterViewInit,AfterContentChecked,AfterContentInit,OnInit} from '@angular/core';
@Directive()
export abstract class Componentlife implements AfterContentChecked ,AfterContentInit, AfterViewChecked,AfterViewInit,OnInit, OnChanges {
    somehint:string="";
    ngOnChanges(changes: SimpleChanges):void{console.log("ngAfterviewchecked:",this.somehint);}
    ngAfterViewChecked():void{console.log("ngAfterviewchecked:",this.somehint);}
    ngAfterViewInit():void{console.log("ngAfterviewinit:",this.somehint);}
    ngAfterContentInit():void{console.log("ngAftercontentinit:",this.somehint);}
    ngAfterContentChecked():void{console.log("ngAftercontentchecked:",this.somehint);}
    ngOnInit():void{console.log("ngOninit:",this.somehint);}
}
