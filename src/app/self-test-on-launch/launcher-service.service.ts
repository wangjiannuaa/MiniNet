import { Injectable } from '@angular/core';
import { Observable, of as ObservableOf } from 'rxjs';
import { HttpClient,HttpHeaders} from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class LauncherService {
    constructor(private http:HttpClient){}
  observeLauncherTest():Observable<any>{

	let observableany = this.http.get<any>(
	    '/api/selftest/syntax');


	return observableany;
    }

}
