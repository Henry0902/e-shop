import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  user$; // khai báo thôi

  constructor(private auth: AuthService, private router: Router) {
    this.user$ = this.auth.user$; // gán trong constructor
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
