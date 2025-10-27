import { AuthService } from './../../../core/services/auth.service';
import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  isLogin = false;
  role: string | null = null;
  isMenuOpen: boolean = false;
  
  constructor(
    private readonly _AuthService: AuthService, 
    private readonly _Router: Router
  ) { }

  ngOnInit(): void {
    this._AuthService.currentUser$.subscribe(user => {
      this.role = user?.data?.role || user?.data?.userName;
      this.isLogin = !!user;
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    
    // Prevent body scroll when menu is open on mobile
    if (this.isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    document.body.style.overflow = '';
  }

  logout(): void {
    this._AuthService.logout();
    this.closeMenu();
    this._Router.navigate(['/login']);
  }

  // Close menu when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const navbar = target.closest('nav');
    
    if (!navbar && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  // Close menu on window resize to desktop size
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const width = (event.target as Window).innerWidth;
    if (width >= 768 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  // Close menu on route change
  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}