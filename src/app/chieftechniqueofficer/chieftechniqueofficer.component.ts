import {Component,inject,ElementRef,Input,SimpleChanges,OnInit,EventEmitter,Output} from '@angular/core';
import {NgStyle } from '@angular/common';
import {FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Observable} from 'rxjs';
import {startWith, map} from 'rxjs/operators';
import {AsyncPipe} from '@angular/common';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Boxinlife } from '../boxinlife.com';

export interface StateGroup {
  letter: string;
  names: string[];
}

export const _filter = (opt: string[], value: string): string[] => {
  const filterValue = value.toLowerCase();

  return opt.filter(item => item.toLowerCase().includes(filterValue));
};

/**
 * @title Option groups autocomplete
 */
@Component({
    selector: 'bw-chieftechniqueofficer',
  styleUrl: './chieftechniqueofficer.component.scss',
  templateUrl: './chieftechniqueofficer.component.html',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
      AsyncPipe,
      MatButtonModule,
      NgStyle,
  ],
})
export class ChieftechniqueofficerComponent extends Boxinlife  {/*EVERY CTO is A party leader determined Project specification*/
           @Input() measure!:any;
    private host=inject(ElementRef<HTMLElement>);
    private _formBuilder = inject(FormBuilder);
    private stopchange:boolean=false;
  stateForm = this._formBuilder.group({
    stateGroup: '',
  });

  stateGroups: StateGroup[] = [
    {
      letter: 'A',
      names: ['Alabama', 'Alaska', 'Arizona', 'Arkansas'],
    },
    {
      letter: 'C',
      names: ['California', 'Colorado', 'Connecticut'],
    },
    {
      letter: 'D',
      names: ['Delaware'],
    },
    {
      letter: 'F',
      names: ['Florida'],
    },
    {
      letter: 'G',
      names: ['Georgia'],
    },
    {
      letter: 'H',
      names: ['Hawaii'],
    },
    {
      letter: 'I',
      names: ['Idaho', 'Illinois', 'Indiana', 'Iowa'],
    },
    {
      letter: 'K',
      names: ['Kansas', 'Kentucky'],
    },
    {
      letter: 'L',
      names: ['Louisiana'],
    },
    {
      letter: 'M',
      names: [
        'Maine',
        'Maryland',
        'Massachusetts',
        'Michigan',
        'Minnesota',
        'Mississippi',
        'Missouri',
        'Montana',
      ],
    },
    {
      letter: 'N',
      names: [
        'Nebraska',
        'Nevada',
        'New Hampshire',
        'New Jersey',
        'New Mexico',
        'New York',
        'North Carolina',
        'North Dakota',
      ],
    },
    {
      letter: 'O',
      names: ['Ohio', 'Oklahoma', 'Oregon'],
    },
    {
      letter: 'P',
      names: ['Pennsylvania'],
    },
    {
      letter: 'R',
      names: ['Rhode Island'],
    },
    {
      letter: 'S',
      names: ['South Carolina', 'South Dakota'],
    },
    {
      letter: 'T',
      names: ['Tennessee', 'Texas'],
    },
    {
      letter: 'U',
      names: ['Utah'],
    },
    {
      letter: 'V',
      names: ['Vermont', 'Virginia'],
    },
    {
      letter: 'W',
      names: ['Washington', 'West Virginia', 'Wisconsin', 'Wyoming'],
    },
  ];

  stateGroupOptions: Observable<StateGroup[]>;

    constructor() {
	super("Protagnist");
    this.stateGroupOptions = this.stateForm.get('stateGroup')!.valueChanges.pipe(
      startWith(''),
      map(value => this._filterGroup(value || '')),
    );
  }

  private _filterGroup(value: string): StateGroup[] {
    if (value) {
      return this.stateGroups
        .map(group => ({letter: group.letter, names: _filter(group.names, value)}))
        .filter(group => group.names.length > 0);
    }

    return this.stateGroups;
  }
    @Output() eventemitter = new EventEmitter<any>();
    protagnistbyebye(event:Event){
	this.eventemitter.emit('out');
	this.host.nativeElement.remove();}

    override  ngAfterContentInit():void{
	super.ngAfterContentInit();
	this.host.nativeElement.firstChild.style.left=this.measure.left;}
    
    override   ngOnInit():void{
	super.ngOnInit();
//	this.renderer.setStyle(this.host.nativeElement.firstChild,'left',this.measure.left);
	this.host.nativeElement.firstChild.style.left=this.measure.left;
    }
/*    ngAfterContentInit():void{
	if(false) {
	    this.stopchange=true;
	    //  this.cdr.markForCheck();
	    this.cdr.detectChanges();
	}
    }
    ngAfterContentChecked():void{
	
    }
    ngAfterContentInit():void{
	
    }
  */  
   override    ngOnChanges(changes: SimpleChanges): void{/*likely,system configuration on disk change*/
	//
	
	const change = changes['measure'];
	if(change){
	    console.log('Previous:',change.previousValue);
	    console.log('Current:',change.currentValue);
	    console.log('Firstchange:',change.firstChange);
	     
	}
    }
    
}
