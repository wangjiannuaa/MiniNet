export interface SportsEquation{
    command:string;
    argument:string;/*state*/
    argumentunderstanding: RegExp;
    style:string;
    example:string;
    plusplus(size:number):void;
    minusminus(size:number):void;
}

export type innerKey ={
    centeru:number;
    centerv:number;
    edgesize:number;
}

export enum linecommand {line="line" ,curve="curve"};
export interface ControlsEquation{
    command:linecommand;
    argument0:innerKey;
    argument1:innerKey;
    style:string;
    example:string;
    dragon(dist:number):void;
}



type innerElement =
    {   name: string;
	position: number;
	status: string;
    }

export interface PeriodicElement {
    selftest:innerElement[];
}
