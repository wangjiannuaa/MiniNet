import { Component,Input,AfterContentChecked,inject,viewChildren } from '@angular/core';
import { MatGridListModule} from '@angular/material/grid-list';
import { MatPaginatorModule} from '@angular/material/paginator';
import { MatInputModule} from '@angular/material/input';
import { MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule} from '@angular/forms';
import { LayoutpageComponent } from '../layoutpage/layoutpage.component';
import { Aspectofview } from '../aspectofview.llm';
import { Aspectofcomponent } from '../aspectofcomponent.service';

//sliding window refresh
@Component({
  selector: 'bw-layoutpagegroup',
  standalone: false,
  styleUrl: './layoutpagegroup.component.scss',
  templateUrl: './layoutpagegroup.component.html',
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
