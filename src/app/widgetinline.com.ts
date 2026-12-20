import {Directive,SimpleChanges,OnChanges,OnInit} from '@angular/core';
@Directive()
export abstract class Widgetinline implements OnChanges,OnInit {
    somehint:string="";
    constructor(public widgettitle:string){}
    ngOnChanges(changes: SimpleChanges):void{console.log("ngOnChanges:",this.somehint);}
    ngOnInit():void{console.log("ngOnInit:",this.somehint);}
}
