export interface SportsEquation{
    command:string;
    augument:string;
    style:string;
    example:string;
}

type innerElement =
    {   name: string;
	position: number;
	status: string;
    }

export interface PeriodicElement {
    selftest:innerElement[];
}
