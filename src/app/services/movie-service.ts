import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
//imports observable to get from API
@Injectable({
  providedIn: 'root',
})
export class MovieService {
  //adds httpsclient
  constructor(private httpClient: HttpClient){}
//gets movies from the AOI below
  GetMovieData():Observable<any>{
   return this.httpClient.get("https://www.omdbapi.com/?apikey=2ee2ed84&s=%27war%27");
  }
}
