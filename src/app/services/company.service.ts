import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Company } from '../models/company.model';
import { map, Observable, Subject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private dbUrl = 'https://minicrm-1132c-default-rtdb.europe-west1.firebasedatabase.app/companies.json';

  // Subject naudojamas pranešti komponentams, kad duomenys pasikeitė
  private companiesUpdatedSubject = new Subject<void>();

  constructor(private http: HttpClient) { }

  get companiesUpdated$() {
    return this.companiesUpdatedSubject.asObservable();
  }

  addCompany(company: Company): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(this.dbUrl, company).pipe(
      tap(() => {
        this.companiesUpdatedSubject.next();
      })
    );
  }

  getCompanies(): Observable<Company[]> {
    return this.http.get<{[key: string]: Company}>(this.dbUrl).pipe(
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