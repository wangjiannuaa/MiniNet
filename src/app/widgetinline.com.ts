import {Directive,SimpleChanges,OnChanges} from '@angular/core';
@Directive()
export abstract class Widgetinline implements OnChanges {
    somehint:string="";
    constructor(public widgettitle:string){}
    ngOnChanges(changes: SimpleChanges):void{console.log("ngOnChanges:",this.somehint);}
}
