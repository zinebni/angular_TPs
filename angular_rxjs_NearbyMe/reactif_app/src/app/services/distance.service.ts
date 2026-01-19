import { Injectable } from '@angular/core';

// @injectable decorator marks this class as available to be provided and injected as a dependency.
//providedIn: 'root makes the service a singleton and available everywhere throughout the application .
@Injectable({ providedIn: 'root' })
export class DistanceService {
  private readonly EARTH_RADIUS_KM = 6371; // r de la terre en km

  /**
   * sur l'api les coordonnées sont representer géographiquement degrés décimaux ainsi :
   * "coordinates": { "latitude": "-0.3414", "longitude": "-56.4491" }, 0,3414° sud// 56.4491° ouest 
   * Calculate distance between two coordinates using the Haversine formula.
   * Returns kilometers rounded to one decimal place.
   */
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);

    // Haversine formula pour calculer la distance entre deux points sur une sphère 
    //a est la distance entre les deux points en radians
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    // c est l'angle en radians entre les deux points
    // et la distance est le rayon de la terre multiplié par cet angle
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = this.EARTH_RADIUS_KM * c; // distance en km
    return Math.round(distance * 10) / 10; // one decimal
  }

  // Convert degrees to radians 
  private deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}

/*
  Notes:
  - Service pure pour calcul géographique => facilement testable.
*/
