import { Injectable,inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageHub {
    private http = inject(HttpClient);
    postComments(url: string, message: any):Observable<any>{
	const httpHeaders = new HttpHeaders({'Content-Type':'application/json'});
	return this.http.post<any>(url,message,{headers:httpHeaders,observe:"response",responseType:"json"});
    }
}
