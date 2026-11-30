import { Component,Input,AfterContentChecked,inject } from '@angular/core';
import { MatGridListModule} from '@angular/material/grid-list';
import { MatPaginatorModule} from '@angular/material/paginator';
import { MatInputModule} from '@angular/material/input';
import { MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule} from '@angular/forms';
import { LayoutpageComponent } from '../layoutpage/layoutpage.component';
import { Aspectofview } from '../aspectofview.llm';

//sliding window refresh
@Component({
  selector: 'bw-layoutpagegroup',
  standalone: false,
  styleUrl: './layoutpagegroup.component.scss',
  templateUrl: './layoutpagegroup.component.html',
})
export class LayoutpagegroupComponent {
     public aview = inject(Aspectofview);
    @Input() layoutpagegroup!:any;
    ngAfterContentChecked():void{
	this.aview.acturallayoutpages=this.layoutpagegroup?.length | 0;
    }
    
}
