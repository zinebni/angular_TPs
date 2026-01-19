import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-user-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="input-group">
      <label for="username">@Username</label>
      <input id="username" [formControl]="control" placeholder="ex: silverfish550" class="input" />
    </div>
  `,
  styleUrls: ['user-search.component.css']
})
export class UserSearchComponent {
  @Output() usernameChange = new EventEmitter<string>();

  control = new FormControl('');
  //control est un objet FormControl qui gère la valeur de l'input
  //il contien : 
          // la valeur (init à''), 
          //les états (touched, dirty, valid, etc) 
          //et les événements (valueChanges, statusChanges) //valueChanges est un observable qui émet la valeur de l'input à chaque changement

  constructor() {
    this.control.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe((v: string | null) => this.usernameChange.emit(v ?? ''));
    //source de flux . traitement du flux . activation et sortie du flux
  }
} 

/*
  Notes:
  - Dumb component: only emits username changes upward via EventEmitter.
  - Uses an internal FormControl so the parent doesn't need to manage the FormControl instance.
  - Uses debounceTime and distinctUntilChanged to avoid emitting too many events.
    - debounceTime(300) waits 300ms before emitting the value.
    - distinctUntilChanged() only emits if the value has changed.
*/
