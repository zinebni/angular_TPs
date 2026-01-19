import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  //fixed-seed to get always the same users for testing
  private apiUrl = 'https://randomuser.me/api/?results=100&seed=fixed-seed';

  constructor(private http: HttpClient) {}

  /**
   * Fetch users from randomuser.me and return typed list.
   * Keeps simple mapping to the `results` property.
   */
  getUsers(): Observable<User[]> {
    return this.http.get<{ results: User[] }>(this.apiUrl).pipe(map((res: { results: User[] }) => res.results));
  }
}

/*
  Notes:
  - Service minimal et typé.
  - Les erreurs / retries sont gérés au niveau du composant quand cela a du sens.
*/
