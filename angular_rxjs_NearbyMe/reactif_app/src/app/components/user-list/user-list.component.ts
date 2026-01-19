import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UserWithDistance } from '../../models/user.model';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, UserCardComponent],
  template: `
    <div class="cards-grid">
      <ng-container *ngFor="let u of users; let i = index">
        <app-user-card [user]="u"></app-user-card>
      </ng-container>
    </div>
  `,
  styleUrls: ['user-list.component.css']
})
export class UserListComponent {
  //c est le payload envoyer de composant parent "app.component.ts"
  @Input() users: UserWithDistance[] = [];
}

/*
  Notes:
  - Dumb list component: delegates each item rendering to UserCardComponent.
  - Keeps templates small and reusable.
*/
