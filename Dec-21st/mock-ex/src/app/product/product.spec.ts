
import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { Product } from './product';
import { Discount } from '../discount';

describe('Product', () => {

  let component: Product;
  let fixture: any;

  const mockDiscountService = {
    getDiscountPercentage: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have product price of 2000', () => {
    expect(component.productPrice).toBe(2000);
  });

  it('should calculate final price with 10% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1800);
  });

  it('should calculate final price with 25% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(25);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1500);
  });

  it('should calculate final price with 0% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(0);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(2000);
  });

  it('should calculate final price with 50% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(50);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1000);
  });

  it('should calculate final price with 100% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(100);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(0);
  });

  it('should call the service when calculating final price', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);

    component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
  });

  it('should calculate the price when the button is clicked', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    button.click();
    fixture.detectChanges();

    const result = fixture.nativeElement.querySelector('#final-price');

    expect(result.textContent).toContain('1800');
  });

});
