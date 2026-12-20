export interface SportsEquation{
    regextitle:string;
    regexbody:string;
}

type innerElement =
    {   name: string;
	position: number;
	status: string;
    }

export interface PeriodicElement {
    selftest:innerElement[];
}
