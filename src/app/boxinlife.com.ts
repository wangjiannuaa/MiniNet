import {Directive,SimpleChanges,OnChanges,AfterViewChecked,AfterViewInit,AfterContentChecked,AfterContentInit,OnInit,OnDestroy} from '@angular/core';
@Directive()
export abstract class Boxinlife implements OnDestroy{
    somehint:string="";
    constructor(public boxtitle:string){}
    ngOnDestroy():void{
	console.log('ngOnDestroy',this.somehint);
    };

    /*custom events*/
    ngOnChanges(changes: SimpleChanges):void{console.log("ngAfterviewchecked:",this.somehint);}
    ngOnInit():void{console.log("ngOninit:",this.somehint);}
    /*host events*/
    ngAfterViewChecked():void{console.log("ngAfterviewchecked:",this.somehint);}
    ngAfterViewInit():void{console.log("ngAfterviewinit:",this.somehint);}
    ngAfterContentInit():void{console.log("ngAftercontentinit:",this.somehint);}
    ngAfterContentChecked():void{console.log("ngAftercontentchecked:",this.somehint);}
}
