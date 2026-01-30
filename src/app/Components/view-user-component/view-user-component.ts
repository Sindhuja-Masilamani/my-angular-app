import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../Services/user-service';
import { signal } from '@angular/core';
@Component({
  selector: 'app-view-user-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-user-component.html',
  styleUrl: './view-user-component.css',
})
export class ViewUserComponent {
users = signal<any[]>([]);
tempUser :any[]=[];
constructor(private router: Router,private userService:UserService) {
    // const navigation = this.router.currentNavigation();
    // this.user = navigation?.extras?.state?.['user'];

  }
  ngOnInit():void {
   this.loadUsers();
  }

  loadUsers() {
  this.userService.getUsers().subscribe(data => {
    this.users.set(data);
    this.tempUser =data;
       console.log(this.users);

  });
}

}
