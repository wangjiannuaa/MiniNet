import {Directive, OnDestroy} from '@angular/core';
@Directive()
export abstract class Boxinlife implements OnDestroy{
    somehint:string="";
    constructor(public boxtitle:string){}
    ngOnDestroy():void{
	console.log('ngOnDestroy',this.somehint);
    };
}
