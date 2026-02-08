import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Add this import

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [
    CommonModule,  // For *ngFor, *ngIf
    FormsModule    // ✅ For [(ngModel)]
  ],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test implements OnInit {
  username!: string;
  password!: string;
  address!: string;

  arr: Array<{ name1: string; password1: string; address1: string }> = [
    {
      name1: 'ranweer',
      password1: '11ranweer',
      address1: 'delhi'
    },
    {
      name1: 'john',
      password1: 'john123',
      address1: 'mumbai'
    }
  ];

  ngOnInit(): void {
    this.username = 'ranweer';
    this.password = 'ranweer';
    this.address = 'delhi';
  }

  onSubmit() {
    const user = {
      name1: this.username,
      password1: this.password,
      address1: this.address
    };
    this.arr.push(user);
    console.log(this.arr);
  }
}