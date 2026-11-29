import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly searchQuery = signal('');
  readonly djangoAdminUrl = 'http://127.0.0.1:8000/admin/';

  onSearch(): void {
    const q = this.searchQuery().trim();
    if (!q) {
      return;
    }
    this.router.navigate(['/search'], { queryParams: { q } });
  }

  onLogout(): void {
    this.auth.logout().subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}