import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../servicos/auth.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css'],
})
export class NavComponent {
  constructor(private router: Router, private authService: AuthService) {}

  @Output() scrollEvent = new EventEmitter<string>();

  scrollToSection(id: string) {
    this.scrollEvent.emit(id);
  }

  btnLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
