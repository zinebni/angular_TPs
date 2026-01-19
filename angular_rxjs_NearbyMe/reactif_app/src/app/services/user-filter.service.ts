import { Injectable } from '@angular/core';
import { User, UserWithDistance } from '../models/user.model';
import { DistanceService } from './distance.service';

@Injectable({ providedIn: 'root' })
export class UserFilterService {

  //inject DistanceService to calculate distances between users
  constructor(private distance: DistanceService) {}

  /**
   * Find a user by username (case-insensitive) and then compute distances to other
   * users from the same country. Returns the found user and the filtered/sorted list.
   */
  findAndFilter(users: User[], username: string, maxDistanceKm: number): { found: User | null; results: UserWithDistance[] } {
    if (!username) {
      return { found: null, results: [] };
    }

    //1 - find the user owner of the username in the input 
    const normalized = username.trim().toLowerCase();
    const found = users.find((u) => (u.login?.username ?? '').toString().toLowerCase() === normalized) || null;
    if (!found) return { found: null, results: [] };

  //get the coordinates of the found user
  const userLat = parseFloat(found.location?.coordinates?.latitude ?? '0');
  const userLon = parseFloat(found.location?.coordinates?.longitude ?? '0');

    //2- chercher les autres utilisateurs dans le même pays
    const sameCountry: UserWithDistance[] = users
      // retourne les utilisateurs dont le pays est le même ET que ce n'est pas le même utilisateur
      .filter((u) =>
        (u.location?.country ?? '') === (found.location?.country ?? '') &&
        ((u.login?.username ?? '') !== (found.login?.username ?? ''))
      )
      // modifier cette liste pour y ajouter la distance entre l'utilisateur trouvé et les autres utilisateurs
      .map((u) => {
        const lat = parseFloat(u.location?.coordinates?.latitude ?? '0');
        const lon = parseFloat(u.location?.coordinates?.longitude ?? '0');
        // calculer la distance entre les deux utilisateurs en utilisant le service de distance
        const distance = this.distance.calculateDistance(userLat, userLon, lat, lon);
        return { ...u, distance } as UserWithDistance;
      })
      // filtrer les utilisateurs dont la distance est inférieure ou égale à la distance maximale spécifiée
      .filter((u) => u.distance <= (Number(maxDistanceKm) || 0))
      // trier les utilisateurs par distance croissante
      .sort((a, b) => a.distance - b.distance);

    return { found, results: sameCountry };
  }
}

/*
  Notes:
  - Service pur (pas de RxJS dans la logique métier ici) => facile à tester et réutiliser.
*/
