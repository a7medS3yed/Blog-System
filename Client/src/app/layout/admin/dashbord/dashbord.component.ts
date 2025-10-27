import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashbord',
  imports: [RouterModule, CommonModule, RouterLink],
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.css']
})
export class DashbordComponent implements OnInit {
  userRole: string | null = null;
  user: any;
  sidebarOpen: boolean = false;

  constructor(
    private readonly _AuthService: AuthService,
    private readonly _Router: Router
  ) {}

  ngOnInit(): void {
    this.user = this._AuthService.getCurrentUserFromLocalStorage();
    console.log('user: ',this.user);
    
    this.userRole = this.user ? this.user.data.userName : null;
    // console.log(this.userRole);
    
  }

  logout() {
    this._AuthService.logout();
    this._Router.navigate(['/login']);
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
