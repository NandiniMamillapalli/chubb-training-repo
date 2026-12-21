import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root'
})

export class Library {
	getAvailableBooks() : number{
		return 50;
	}
	addBooks(quantity: number): number{
        if (quantity<0) {
            return 50;
        }
		return 50+quantity;
	}
	borrowBooks(quantity: number): number{
		if (quantity<=50){	
			return 50-quantity;
		}
		return 50;
	}
	returnBooks(quantity: number): number{
		return 50+quantity;
	}
	isAvailable(quantity: number): boolean{
		if(quantity<=50) { return true;}
		return false;
	}


}