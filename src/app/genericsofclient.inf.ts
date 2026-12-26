export interface SportsEquation{
    command:string;
    augument:string;/*state*/
    style:string;
    example:string;
    plusplus(size:number):void;
    minusminus(size:number):void;
}

export type innerKeys ={
    centeru:number;
    centerv:number;
    edgesize:number;
}

export enum linecommand {line="line" ,curve="curve"};
export interface ControlsEquation{
    command:linecommand;
    augument:innerKeys[];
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
