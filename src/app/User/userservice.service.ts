import { Injectable,inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Userservice {
    private http = inject(HttpClient);
    postUser(url: string, user: any):Observable<any>{
	const httpHeaders = new HttpHeaders({'Content-Type':'application/json'});
	return this.http.post<any>(url,user,{headers:httpHeaders,observe:"response",responseType:"json"});
    }
}
