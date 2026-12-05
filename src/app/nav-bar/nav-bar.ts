import { Component, effect, inject } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  router = inject(Router);
  isHomeActive = isActive('/home', this.router);

  constructor() {
    effect(() => {
      console.log(this.isHomeActive());
    });
  }
}
