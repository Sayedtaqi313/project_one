import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserFormComponent implements OnInit {
  userForm: any;
  users: any;
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit(): void {
    this.getUsers();
  }
  onSubmit() {
    if (this.userForm.valid) {
      this.http
        .post('http://54.160.199.205:3000/create-user', this.userForm.value)
        .subscribe({
          next: (response) => {
            console.log('response ================>', response);
          },
          error: (error) => {
            console.log('error ==============>', error);
          },
        });
    }
  }

  getUsers() {
    this.http.get('http://54.160.199.205:3000/users').subscribe({
      next: (response) => {
        console.log('response =================>', response);
        this.users = response;
      },
      error: (error) => {
        console.log('error ==============>', error);
      },
    });
  }
}
