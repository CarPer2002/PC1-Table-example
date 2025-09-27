import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Holiday } from '../models/holidays.model';

@Injectable({
  providedIn: 'root'
})
export class HolidaysService {
  private readonly API = 'https://date.nager.at/api/v3/publicholidays/2025/AT';

  constructor(private http: HttpClient) { }

  getBreeds(): Observable<Holiday[]> {
    const headers = new HttpHeaders({
      'x-api-key': environment.theHolidayApiKey || ''
    });

    return this.http.get<Holiday[]>(this.API, { headers }).pipe(
      map(breeds => breeds.map(b => ({
        name: b.name,
        description: b.description,
        date: b.date,
        type: b.type,
      })))
    );
  }
}
