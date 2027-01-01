import { Component,Service, WritableSignal,inject, signal,Input,ElementRef,Output,EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatTabsModule} from '@angular/material/tabs';
import { Boxinlife } from '../boxinlife.com';
import {NgStyle } from '@angular/common';
import {MatTreeModule} from '@angular/material/tree';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';

/** Node with expandable and level information */
interface DynamicNode {
  name: string;
  level: number;
  expandable: boolean;
  isLoading: WritableSignal<boolean>;
  children?: DynamicNode[];
}

/**
 * Database for dynamic data. When expanding a node in the tree, the data source will need to fetch
 * the descendants data from the database.
 */
@Service()
export class DynamicDatabase {
  dataMap = new Map<string, string[]>([
    ['Fruits', ['Apple', 'Orange', 'Banana']],
    ['Vegetables', ['Tomato', 'Potato', 'Onion']],
    ['Apple', ['Fuji', 'Macintosh']],
    ['Onion', ['Yellow', 'White', 'Purple']],
  ]);

  rootLevelNodes: string[] = ['Fruits', 'Vegetables'];

  /** Initial data from database */
  initialData(): DynamicNode[] {
    return this.rootLevelNodes.map(name => this.createNode(name, 0, true));
  }

  createNode(name: string, level: number, expandable: boolean): DynamicNode {
    return {
      name,
      level,
      expandable,
      isLoading: signal(false),
      children: undefined,
    };
  }

  getChildren(name: string): string[] | undefined {
    return this.dataMap.get(name);
  }

  isExpandable(name: string): boolean {
    return this.dataMap.has(name);
  }
}

/**
 * @title Tree with dynamic data
 */
@Component({
  selector: 'bw-president',
  standalone: true,
  styleUrl: './president.component.css',
    templateUrl: './president.component.html',
    imports:[MatCardModule, MatButtonModule,MatTabsModule,NgStyle,MatTreeModule, MatIconModule, MatProgressBarModule],
})
export class PresidentComponent extends Boxinlife{
    private host=inject(ElementRef<HTMLElement>);
    @Input() measure!:any;
    
    @Output() eventemitter = new EventEmitter<any>();
        constructor(){
	super("President SPT");
	}
    
    presidentbyebye(event:Event){
	this.eventemitter.emit('out');
	this.host.nativeElement.remove();}
      private _database = inject(DynamicDatabase);
  readonly dataSource = signal(this._database.initialData());
  readonly childrenAccessor = (node: DynamicNode) => node.children ?? [];
  readonly hasChild = (_: number, node: DynamicNode) => node.expandable;

  /**
   * Load children on node expansion.
   * Called from template via (expandedChange) output.
   */
  onNodeExpanded(node: DynamicNode, expanded: boolean): void {
    if (!expanded || node.children) {
      // Don't reload if collapsing or already loaded
      return;
    }

    const childNames = this._database.getChildren(node.name);
    if (!childNames) {
      return;
    }

    node.isLoading.set(true);

    // Simulate async data loading
    setTimeout(() => {
      node.children = childNames.map(name =>
        this._database.createNode(name, node.level + 1, this._database.isExpandable(name)),
      );
      node.isLoading.set(false);
      this.dataSource.set([...this.dataSource()]);
    }, 1000);
  }
    timer!:any;
    override ngAfterViewInit():void{
	let el=this.host.nativeElement.querySelector('#details');
	let hael=this.host.nativeElement.querySelector('#hover-area');
	    hael.addEventListener("pointerenter",()=>{
		this.timer=setTimeout(()=>{el.hidden=false},2000);   
	    });
	hael.addEventListener("pointerleave",()=>{

	    
	    clearTimeout(this.timer);
	    el.hidden=true;
	});
    


    }
}
