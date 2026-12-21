
import { Component } from '@angular/core';
import { Discount } from '../discount';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  productPrice = 2000;
  finalPrice: number | null = null;

  constructor(private discountService: Discount) {}

  calculateFinalPrice(): void {
    const discountPercentage =
      this.discountService.getDiscountPercentage();

    this.finalPrice =
      this.productPrice -
      (this.productPrice * discountPercentage / 100);
  }
}
