import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataInitService } from '@core/services/data-init.service';

/**
 * Composant racine de l'application
 * Initialise les données au démarrage
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
  styles: []
})
export class AppComponent implements OnInit {
  title = 'Gestion des Notes';

  constructor(private dataInitService: DataInitService) {}

  ngOnInit(): void {
    // Initialise les données de démonstration au premier lancement
    this.dataInitService.initializeData();
  }
}

