
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-address',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './customer-address.html',
  styleUrl: './customer-address.css'
})
export class CustomerAddress {

  customerName = 'Kiran';
  mobileNumber = '9876543210';

  addresses: string[] = [
    'Koramangala, Bangalore',
    'Whitefield, Bangalore'
  ];

  addAddress() {
    if (this.addresses.length < 5) {
      this.addresses.push('');
    }
  }

  removeAddress(index: number) {
    this.addresses.splice(index, 1);
  }

  clearAll() {
    this.addresses = [];
  }
}
