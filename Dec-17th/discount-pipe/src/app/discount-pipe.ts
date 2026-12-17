
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true
})
export class DiscountPipe implements PipeTransform {

  transform(price: number, discount: number = 10): number {

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(discount) ||
      price < 0 ||
      discount < 0 ||
      discount > 100
    ) {
      return 0;
    }

    const discountAmount = (price * discount) / 100;

    const finalPrice = price - discountAmount;

    return finalPrice;
  }
}
