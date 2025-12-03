import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // Pridedame HttpParams
import { Company } from '../models/company.model';
import { map, Observable, Subject, tap, take, exhaustMap } from 'rxjs';
import { AuthService } from '../auth/auth.service'; // Importuojame AuthService

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  // Jūsų URL
  private dbUrl = 'https://minicrm-1132c-default-rtdb.europe-west1.firebasedatabase.app/companies.json';
  private companiesUpdatedSubject = new Subject<void>();

  constructor(private http: HttpClient, private authService: AuthService) { }

  get companiesUpdated$() {
    return this.companiesUpdatedSubject.asObservable();
  }

  // Pagalbinis metodas duomenų siuntimui su tokenu
  addCompany(company: Company): Observable<{ name: string }> {
    // take(1) paima dabartinį vartotoją ir "atsiprenumeruoja"
    // exhaustMap palaukia kol gausim vartotoją, tada vykdo HTTP užklausą
    return this.authService.user.pipe(
      take(1),
      exhaustMap(user => {
        return this.http.post<{ name: string }>(
          this.dbUrl, 
          company,
          {
            // Jei user egzistuoja, pridedame auth parametrą
            params: new HttpParams().set('auth', user?.token || '')
          }
        );
      }),
      tap(() => {
        this.companiesUpdatedSubject.next();
      })
    );
  }

  getCompanies(): Observable<Company[]> {
    return this.authService.user.pipe(
      take(1),
      exhaustMap(user => {
        return this.http.get<{[key: string]: Company}>(
          this.dbUrl,
          {
            params: new HttpParams().set('auth', user?.token || '')
          }
        );
      }),
      map(responseData => {
        const companiesArray: Company[] = [];
        for (const key in responseData) {
          if (responseData.hasOwnProperty(key)) {
            companiesArray.push({ ...responseData[key], id: key });
          }
        }
        return companiesArray;
      })
    );
  }
}