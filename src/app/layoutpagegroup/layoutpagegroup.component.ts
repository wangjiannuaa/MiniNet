import { Component,Input,AfterContentChecked,inject,viewChildren } from '@angular/core';
import { LayoutpageComponent } from '../layoutpage/layoutpage.component';
import { Aspectofview } from '../aspectofview.llm';
import { Aspectofcomponent } from '../aspectofcomponent.service';

//sliding window refresh
@Component({
  selector: 'bw-layoutpagegroup',
    standalone: true,
  styleUrl: './layoutpagegroup.component.scss',
    templateUrl: './layoutpagegroup.component.html',
    imports:[LayoutpageComponent],
})
export class LayoutpagegroupComponent {
    public aview = inject(Aspectofview);
    public acomponent = inject(Aspectofcomponent);
    @Input() layoutpagegroup!:any;
    @Input() layoutpagegrouporder!:number;
    @Input() layoutpageorder!:number;
    infocusing:boolean=false;
    layoutpages=viewChildren(LayoutpageComponent);
    
    ngAfterContentChecked():void{
	this.aview.acturallayoutpages=this.layoutpagegroup?.length | 0;
    }
    focus(event:Event):void{
	this.infocusing=true;
	
	this.layoutpages().forEach((page:LayoutpageComponent,index:number)=>{page.checkfocus()});
    }

    


    
    transfocus(something:any):boolean{

	let ret=false;
	if(this.infocusing){
	this.layoutpages().forEach((page:LayoutpageComponent,index:number)=>{//invoke和抓来不同
            if(page.transfocus(something)) ret=true;
	    else ret=false;
	});
	    this.infocusing=false;
	}else {ret=false;}
	return ret;
    }
}
