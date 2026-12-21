import { TestBed  } from '@angular/core/testing';
import { Library } from './library';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Library', ()=>{
	let service: Library;
	beforeEach(()=>{
		service=TestBed.inject(Library);
	});
	it('Check initial book count', ()=>{
		let res=service.getAvailableBooks();
		expect(res).toBe(50);
	});
//testccase-2
	it('Add 10 books', ()=>{
		let res=service.addBooks(10);
		expect(res).toBe(60);
	});
//ts=3
	it('Borrow 5 books', ()=>{
		let res=service.borrowBooks(5);
		expect(res).toBe(45);
	});
//t-4
	it('Attempt to borrow 60 books', ()=>{
		let res=service.borrowBooks(60);
		expect(res).toBe(50);
	});
//t-5
	it('Borrow 10 books and return 5 books', () => {
    service.borrowBooks(10);
    let res = service.returnBooks(5);
    expect(res).toBe(55);
  });
//t-6
	it('Check initial book count', ()=>{
		let res=service.isAvailable(20);
		expect(res).toBe(true);
	});
//t-7
	it('Check initial book count', ()=>{
		let res=service.isAvailable(100);
		expect(res).toBe(false);
	});
//t-8
	it('Check initial book count', ()=>{
		let res=service.addBooks(-2);
		expect(res).toBe(50);
	});
});

