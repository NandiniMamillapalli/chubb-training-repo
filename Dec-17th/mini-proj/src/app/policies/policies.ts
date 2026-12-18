
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-policies',
  imports: [RouterLink],
  templateUrl: './policies.html',
  styleUrl: './policies.css'
})
export class Policies {

  policies = [
    { id: 101, name: 'Health Insurance' },
    { id: 102, name: 'Life Insurance' },
    { id: 103, name: 'Vehicle Insurance' }
  ];

}
