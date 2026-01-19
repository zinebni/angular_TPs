import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { UserWithDistance } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="user-card">
      <div class="card-header">
        <img [src]="user.picture?.large" class="card-avatar" alt="{{user.name.first}} avatar" />
        <div class="online-indicator"></div>
      </div>

      <div class="card-body">
        <h3>{{ user.name.first }} {{ user.name.last }}</h3>
        <p class="card-username">@{{ user.login.username }}</p>

        <div class="card-location">
          <span class="icon">📍</span>
          <span>
            {{ user.location.street.number }} {{ user.location.street.name }},
            {{ user.location.city }}, {{ user.location.state }}
          </span>
        </div>

        <div class="card-country">
          <span class="icon">🌎</span>
          <span>{{ user.location.country }}</span>
        </div>

        <div class="card-distance">
          <span class="icon">🚗</span>
          <span class="distance-value">{{ user.distance }} km</span>
          <span class="distance-label">away</span>
        </div>

        <div class="card-email">
          <span class="icon">📧</span>
          <span class="distance-label">{{ user.email }}</span>
        </div>

        <div class="card-phone">
          <span class="icon">📞</span>
          <span>{{ user.cell || user.phone }}</span>
        </div>

        <div class="card-extra">
          <span class="icon">🎂</span>
          <span>{{ user.dob?.age }} years</span>
          <span class="divider">•</span>
          <span>Joined {{ user.registered?.date | date:'yyyy' }}</span>
        </div>
      </div>
    </article>
  `,
  styleUrls: ['user-card.component.css']
})
export class UserCardComponent {
  //user c est le payload envoyer de composant parent "user-list.component.ts"
  //non-null assertion operator ou ! Dit à TypeScript : “Cette propriété sera définie plus tard, ne la considère pas comme undefined.”
  @Input() user!: UserWithDistance;
}

/*
  Notes:
  - Presentation-only component with OnPush implied by standalone usage.
  - Inputs are fully typed; alt text added for accessibility.
*/
