
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Temperature } from './temperature';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Temperature', () => {

  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Temperature]
    });

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('component creation', () => {
    expect(component).toBeTruthy();
  });

  it('check initial temperature', () => {
    expect(component.temperature()).toBe(24);
  });

  it('call increase()', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('call decrease()', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('increase twice and reset', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('increase when temperature is 30', () => {
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);
  });

  it('decrease when temperature is 16', () => {
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

  it('click the Increase button', () => {
    const button = fixture.nativeElement.querySelector('#increase');
    button.click();
    fixture.detectChanges();

    const heading = fixture.nativeElement.querySelector('#temperature');
    expect(heading.textContent.trim()).toBe('25');
  });

  it('click the Decrease button', () => {
    const button = fixture.nativeElement.querySelector('#decrease');
    button.click();
    fixture.detectChanges();

    const heading = fixture.nativeElement.querySelector('#temperature');
    expect(heading.textContent.trim()).toBe('23');
  });

  it('click the Reset button after increasing', () => {
    const increaseButton = fixture.nativeElement.querySelector('#increase');
    const resetButton = fixture.nativeElement.querySelector('#reset');

    increaseButton.click();
    fixture.detectChanges();

    resetButton.click();
    fixture.detectChanges();

    const heading = fixture.nativeElement.querySelector('#temperature');
    expect(heading.textContent.trim()).toBe('24');
  });

});
