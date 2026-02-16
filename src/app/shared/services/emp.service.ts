import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IEmployee } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class EmpService {
  BASE_URL: string = environment.BASE_URL

  EMP_URL: string = `${this.BASE_URL}/employee.json`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IEmployee[]> {
    return this._http.get<IEmployee[]>(this.EMP_URL).pipe(
      map((obj: any) => {
        const employeeArr: IEmployee[] = []
        for (const key in obj) {
          employeeArr.push({
            ...obj[key],
            id: key
          })
        }
        return employeeArr
      })
    )
  }

  addSub$: Subject<IEmployee> = new Subject<IEmployee>()

  onAdd(employee: IEmployee): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(this.EMP_URL, employee)
  }

  removeSub$: Subject<string> = new Subject<string>()

  onRemove(id: string): Observable<any> {
    let URL = `${this.BASE_URL}/employee/${id}.json`
    return this._http.delete<any>(URL)
  }

  onEdit$: Subject<IEmployee> = new Subject<IEmployee>()

  updateSub$: Subject<IEmployee> = new Subject<IEmployee>()

  onUpdate(employee: IEmployee): Observable<IEmployee> {
    let URL = `${this.BASE_URL}/employee/${employee.id}.json`
    return this._http.patch<IEmployee>(URL, employee)
  }
}
