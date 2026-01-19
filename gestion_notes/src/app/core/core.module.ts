import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * CoreModule - Module pour les services globaux et singletons
 * Ce module ne doit être importé qu'une seule fois dans AppModule
 * Il contient tous les services qui doivent être des singletons dans l'application
 */
@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    // Les services sont fournis via providedIn: 'root'
    // Pas besoin de les déclarer ici
  ]
})
export class CoreModule {
  /**
   * Constructeur qui empêche l'importation multiple du CoreModule
   * Lève une erreur si le module est importé plus d'une fois
   */
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error(
        'CoreModule is already loaded. Import it in the AppModule only.'
      );
    }
  }
}

