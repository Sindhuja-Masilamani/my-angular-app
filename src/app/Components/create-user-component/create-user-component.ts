

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { UserService } from '../../Services/user-service';

@Component({
  selector: 'app-create-user-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-user-component.html',
  styleUrl: './create-user-component.css',
})


export class CreateUserComponent implements OnInit {

  userForm!: FormGroup;
  countries = ['India', 'USA', 'UK', 'Canada', 'Australia'];
  constructor(private fb: FormBuilder,private router:Router,private userService:UserService) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      dob: ['', Validators.required],
      email:['',[Validators.required,Validators.email]],
      country: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
     this.userService.createUser(this.userForm.value).subscribe(() => {
    console.log('User saved!');
  });

    // // ✅ pass data via navigation state
    // this.router.navigate(['/view-user'], {
    //   state: { user: this.userForm.value }
    // });
  }

  get f() {
    return this.userForm.controls;
  }
}