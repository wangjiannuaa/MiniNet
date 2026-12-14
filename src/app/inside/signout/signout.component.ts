import { Component,inject,Input,ElementRef,Output,EventEmitter,AfterContentChecked} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../../boxinlife.com';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'bw-signout',
  standalone: false,
  styleUrl: './signout.component.scss',
  templateUrl: './signout.component.html',
})
export class SignoutComponent extends Boxinlife  {
    private host=inject(ElementRef<HTMLElement>);
    @Output() eventemitter = new EventEmitter<any>();
    @Input() measure!:any;
    readonly data = inject(MAT_DIALOG_DATA) as {signinname:string};
    readonly dialogRef = inject(MatDialogRef<SignoutComponent,string>);
    dialogsignout(){this.eventemitter.emit(true);}
    dialogsignoutbyebye(){}
    
    constructor(){
	super("Signout");
    }
/*    signoutbyebye(event:Event){
	this.host.nativeElement.remove();
	}
    signout(event:Event):void{
this.host.nativeElement.remove();
    }
    ngAfterContentChecked():void{
    }
*/
    override ngOnDestroy():void{
	
    }
}
