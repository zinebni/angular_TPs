import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { catchError, map, startWith, tap } from 'rxjs/operators';

import { DistanceFilterComponent } from './components/distance-filter/distance-filter.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserSearchComponent } from './components/user-search/user-search.component';
import { User, UserWithDistance } from './models/user.model';
import { UserFilterService } from './services/user-filter.service';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UserSearchComponent, DistanceFilterComponent, UserListComponent],
  template: `
    <div class="animated-background"></div>
    <div class="app-layout">
      <aside class="sidebar">
        <header class="content-header">
          <h1>Discover People Nearby</h1>
          <p class="subtitle">Connect with users in your area</p>
        </header>

        <app-user-search (usernameChange)="onUsername($event)"></app-user-search>
        <app-distance-filter [value]="maxDistance$.value" (maxDistanceChange)="onMaxDistance($event)"></app-distance-filter>

        <section *ngIf="(currentUser$ | async) as currentUser" class="user-profile">
          <div class="profile-header">
            <img [src]="currentUser?.picture?.large || ''" class="profile-avatar" alt="{{currentUser?.name?.first}} avatar" />
            <div class="profile-badge">You</div>
          </div>
          <div class="profile-info">
            <h3>{{ currentUser?.name?.first }} {{ currentUser?.name?.last }}</h3>
            <p class="username">@{{ currentUser?.login?.username }}</p>

            <div class="profile-location">
              <span class="location-icon">📍</span>
              <div>
                <p class="city">{{ currentUser?.location?.city }}</p>
                <p class="country">{{ currentUser?.location?.country }}</p>
              </div>
            </div>

            <div class="profile-stats">
              <div class="stat">
                <span class="stat-value">{{ (results$ | async)?.length || 0 }}</span>
                <span class="stat-label">Nearby</span>
              </div>
              <div class="stat">
                <span class="stat-value">{{ maxDistance$.value }}</span>
                <span class="stat-label">Max km 📏</span>
              </div>
            </div>
          </div>
        </section>

        <div *ngIf="(currentUser$ | async) === null && !(userNotFound$ | async)" class="no-user-sidebar">
          <div class="empty-state">
            <span class="empty-icon">🔍</span>
            <p>Enter your username to find nearby users</p>
          </div>
        </div>

        <div *ngIf="userNotFound$ | async" class="error-message">
          <span class="error-icon">❌</span>
          <p>Username not found</p>
          <small>{{ lastSearchedUsername }}</small>
        </div>
      </aside>

      <main class="main-content">
        <div class="content-wrapper">
          <div *ngIf="loading$ | async" class="initial-state">
            <div class="welcome-message">
              <h2>Loading users…</h2>
            </div>
          </div>

          <section *ngIf="(results$ | async) as res">
            <div *ngIf="res.length > 0" class="results-section">
              <div class="results-header">
                <h2>{{ res.length }} user<span *ngIf="res.length > 1">s</span> found</h2>
                <span class="results-badge">{{ currentCountry$ | async }}</span>
              </div>
              <app-user-list [users]="res"></app-user-list>
            </div>

            <div *ngIf="res.length === 0 && (currentUser$ | async)" class="no-results">
              <div class="empty-state-main">
                <span class="empty-icon-large">🌍</span>
                <h2>No users found nearby</h2>
                <p>No one in <strong>{{ (currentUser$ | async)?.location?.country }}</strong> within
                  <strong>{{ maxDistance$.value }} km</strong></p>
                <button class="btn-expand" (click)="expandRadius()">🔍 Expand search radius</button>
              </div>
            </div>
          </section>

          <div *ngIf="!(currentUser$ | async) && !(userNotFound$ | async) && !(loading$ | async)" class="initial-state">
            <div class="welcome-message">
              <h2>Welcome to <span class="highlight">NearbyMe</span></h2>
              <p>Enter your username in the sidebar to discover people nearby</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrls: ['./app.css'],
  changeDetection: ChangeDetectionStrategy.OnPush //(optimisation de performance)=>Angular ne vérifie le composant que si les @Input changent, ou un événement interne se produit .
})
export class AppComponent {
  // Subjects to receive input from dumb components
  readonly username$ = new BehaviorSubject<string>('');
  readonly maxDistance$ = new BehaviorSubject<number>(5000);

  // UI state
  loading$!: Observable<boolean>;
  userNotFound$ = new BehaviorSubject<boolean>(false);
  currentUser$ = new BehaviorSubject<User | null>(null);
  results$!: Observable<UserWithDistance[]>;
  currentCountry$!: Observable<string | null>;
  lastSearchedUsername = '';

  constructor(private userService: UserService, private filter: UserFilterService) {
    //1-recuperer les users depuis le service userService
    const users$: Observable<User[]> = this.userService.getUsers().pipe(
      tap(() => {}), 
      startWith([] as User[]),
      catchError((err) => {
        console.error('Failed to load users', err);
        return of([] as User[]);
      })
    );

    // loading indicator (basic) - true when users list is empty => u.length === 0 true if no users yet
    this.loading$ = users$.pipe(map((u) => (u.length === 0)));

    // combine and compute results
    this.results$ = combineLatest([users$, this.username$.pipe(startWith('')), this.maxDistance$.pipe(startWith(5000))]).pipe(
      map(([users, username, maxDistance]) => {
        const { found, results } = this.filter.findAndFilter(users as User[], username, maxDistance);
        this.userNotFound$.next(!username ? false : found === null);
        this.currentUser$.next(found);
        this.lastSearchedUsername = username;
        return results;
      })
    );
  
  //recupérer le pays de l'utilisateur courant
  this.currentCountry$ = this.currentUser$.pipe(map((u) => u?.location?.country ?? null));
  }

  // envoyer la nouvelle valeur du username dans le subject username$
  onUsername(v: string) {
    this.username$.next(v ?? '');
  }

  onMaxDistance(n: number) {
    this.maxDistance$.next(n);
  }

  expandRadius() {
    const current = this.maxDistance$.value;
    this.maxDistance$.next(current * 2);
  }
}

/*
  Notes and design choices:
  - AppComponent is the single smart container. All child components are dumb/presentational.
  - State is managed via BehaviorSubjects and combined with RxJS in `results$`.
  - Services contain pure business logic: fetching (UserService), geo calculations (DistanceService), and filtering (UserFilterService).
  - ChangeDetection.OnPush is used for performance and predictable rendering.
*/

/* un subject est à la fois: un tuyau de données bidirectionnel => on pousse des données dedans (avec next()), D’autres parties du code peuvent écouter ce qui en sort (avec subscribe()).
    -un Observable → on peut s’y abonner (subject.subscribe(...))
    -et un Observer → on peut lui envoyer des valeurs avec .next(...).
 */


/*un subject behavior BehaviorSubject est une version améliorée de Subject qui :
    -garde toujours la dernière valeur émise,
    -et la renvoie immédiatement à tout nouvel abonné.
 */