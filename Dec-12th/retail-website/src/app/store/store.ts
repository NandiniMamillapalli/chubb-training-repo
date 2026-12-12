
import { Component, inject, signal, computed } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CurrencyPipe } from '@angular/common';

import { Router, RouterLink, ActivatedRoute } from '@angular/router';


interface Product {

    id: number;

    name: string;

    category: string;

    price: number;

    rating: number;

    description: string;

    emoji: string;

}


interface CartItem {

    product: Product;

    quantity: number;

}


@Component({

    selector: 'app-store',

    standalone: true,

    imports: [

        FormsModule,

        CurrencyPipe,

        RouterLink

    ],

    templateUrl: './store.html',

    styleUrl: './store.css'

})


export class Store {


    // ROUTING

    private router = inject(Router);

    private route = inject(ActivatedRoute);


    page = 'home';


    constructor() {

        this.route.url.subscribe(() => {

            this.page = this.router.url.split('/')[1] || 'home';

        });

    }



    // PRODUCT DATA

    products: Product[] = [

        {

            id: 1,

            name: 'Laptop',

            category: 'Electronics',

            price: 55000,

            rating: 4.5,

            description: 'Powerful laptop for work and study.',

            emoji: '💻'

        },

        {

            id: 2,

            name: 'Smartphone',

            category: 'Electronics',

            price: 25000,

            rating: 4.4,

            description: 'Modern smartphone with excellent features.',

            emoji: '📱'

        },

        {

            id: 3,

            name: 'Monitor',

            category: 'Electronics',

            price: 12000,

            rating: 4.2,

            description: 'Full HD monitor for productivity.',

            emoji: '🖥️'

        },

        {

            id: 4,

            name: 'Keyboard',

            category: 'Accessories',

            price: 1500,

            rating: 4.1,

            description: 'Comfortable keyboard for everyday use.',

            emoji: '⌨️'

        },

        {

            id: 5,

            name: 'Mouse',

            category: 'Accessories',

            price: 800,

            rating: 4.0,

            description: 'Wireless mouse with ergonomic design.',

            emoji: '🖱️'

        },

        {

            id: 6,

            name: 'Headphones',

            category: 'Accessories',

            price: 2500,

            rating: 4.3,

            description: 'Wireless headphones with clear sound.',

            emoji: '🎧'

        },

        {

            id: 7,

            name: 'Backpack',

            category: 'Lifestyle',

            price: 1200,

            rating: 4.2,

            description: 'Stylish backpack for college and travel.',

            emoji: '🎒'

        },

        {

            id: 8,

            name: 'Water Bottle',

            category: 'Lifestyle',

            price: 500,

            rating: 4.0,

            description: 'Reusable water bottle for daily use.',

            emoji: '🧴'

        }

    ];



    // SEARCH AND FILTER

    searchText = '';

    selectedCategory = 'All';


    categories = [

        'All',

        'Electronics',

        'Accessories',

        'Lifestyle'

    ];


    get filteredProducts(): Product[] {

        return this.products.filter(product => {

            const matchesSearch =

                product.name.toLowerCase().includes(

                    this.searchText.toLowerCase()

                );


            const matchesCategory =

                this.selectedCategory === 'All' ||

                product.category === this.selectedCategory;


            return matchesSearch && matchesCategory;

        });

    }



    // CART MANAGEMENT USING SIGNALS

    cart = signal<CartItem[]>([]);


    cartCount = computed(() =>

        this.cart().reduce(

            (total, item) => total + item.quantity,

            0

        )

    );


    cartTotal = computed(() =>

        this.cart().reduce(

            (total, item) =>

                total + item.product.price * item.quantity,

            0

        )

    );



    // ADD PRODUCT TO CART

    addToCart(product: Product): void {

        this.cart.update(items => {

            const existing = items.find(

                item => item.product.id === product.id

            );


            if (existing) {

                return items.map(item =>

                    item.product.id === product.id

                        ? {

                            ...item,

                            quantity: item.quantity + 1

                        }

                        : item

                );

            }


            return [

                ...items,

                {

                    product: product,

                    quantity: 1

                }

            ];

        });


        alert(product.name + ' added to cart!');

    }



    // INCREASE QUANTITY

    increaseQuantity(id: number): void {

        this.cart.update(items =>

            items.map(item =>

                item.product.id === id

                    ? {

                        ...item,

                        quantity: item.quantity + 1

                    }

                    : item

            )

        );

    }



    // DECREASE QUANTITY

    decreaseQuantity(id: number): void {

        this.cart.update(items =>

            items

                .map(item =>

                    item.product.id === id

                        ? {

                            ...item,

                            quantity: item.quantity - 1

                        }

                        : item

                )

                .filter(item => item.quantity > 0)

        );

    }



    // REMOVE PRODUCT

    removeFromCart(id: number): void {

        this.cart.update(items =>

            items.filter(item => item.product.id !== id)

        );

    }



    // CONTACT FORM

    contact = {

        name: '',

        email: '',

        subject: '',

        message: ''

    };


    contactSubmitted = false;


    submitContact(): void {

        this.contactSubmitted = true;

        alert('Your message has been submitted successfully!');


        this.contact = {

            name: '',

            email: '',

            subject: '',

            message: ''

        };

    }



    // CHECKOUT FORM

    customer = {

        name: '',

        email: '',

        address: '',

        payment: 'Cash on Delivery'

    };


    placeOrder(): void {

        if (this.cart().length === 0) {

            return;

        }


        this.cart.set([]);


        this.customer = {

            name: '',

            email: '',

            address: '',

            payment: 'Cash on Delivery'

        };


        this.router.navigate(['/success']);

    }

}
