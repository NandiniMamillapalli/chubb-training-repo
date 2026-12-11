
# Angular Cheat Sheet

A quick reference guide for commonly used Angular CLI commands and Angular concepts.

## 1. Angular CLI Installation

Install Angular CLI globally:

```bash
npm install -g @angular/cli
```

Check Angular version:

```bash
ng version
```

Get CLI help:

```bash
ng help
```

## 2. Create and Run Angular Project

Create a new project:

```bash
ng new my-app
```

Navigate to project:

```bash
cd my-app
```

Run development server:

```bash
ng serve
```

Run on a specific port:

```bash
ng serve --port 4300
```

Open browser automatically:

```bash
ng serve --open
```

## 3. Angular Generate Commands

| Description | Command |
|---|---|
| Create Component | `ng g c component-name` |
| Create Service | `ng g s service-name` |
| Create Module | `ng g m module-name` |
| Create Directive | `ng g d directive-name` |
| Create Pipe | `ng g p pipe-name` |
| Create Guard | `ng g g guard-name` |
| Create Interface | `ng g i interface-name` |
| Create Class | `ng g cl class-name` |
| Create Enum | `ng g e enum-name` |
| Create Interceptor | `ng g interceptor interceptor-name` |

Generate component inside a folder:

```bash
ng g c pages/home
```

Generate standalone component:

```bash
ng g c home --standalone
```

## 4. Build Commands

Build project:

```bash
ng build
```

Production build:

```bash
ng build --configuration production
```

Run tests:

```bash
ng test
```

Run lint:

```bash
ng lint
```

## 5. Common Angular CLI Commands

```bash
ng version
ng serve
ng build
ng test
ng lint
ng update
ng add package-name
ng generate component component-name
ng generate service service-name
ng cache clean
```

## 6. NPM Commands

Install dependencies:

```bash
npm install
```

Install a specific package:

```bash
npm install package-name
```

Install package as development dependency:

```bash
npm install package-name --save-dev
```

Uninstall package:

```bash
npm uninstall package-name
```

Update packages:

```bash
npm update
```

Start application:

```bash
npm start
```

Check installed packages:

```bash
npm list
```

## 7. Angular Data Binding

### Interpolation

```html
<h1>{{ title }}</h1>
```

### Property Binding

```html
<img [src]="imageUrl">
```

### Event Binding

```html
<button (click)="submit()">Submit</button>
```

### Two-Way Binding

```html
<input [(ngModel)]="username">
```

Import FormsModule to use ngModel.

## 8. Angular Directives

### Conditional Rendering

```html
@if (isLoggedIn) {
  <p>Welcome!</p>
} @else {
  <p>Please login</p>
}
```

### Looping

```html
@for (user of users; track user.id) {
  <p>{{ user.name }}</p>
}
```

### Switch

```html
@switch (status) {
  @case ('active') {
    <p>Active</p>
  }
  @default {
    <p>Inactive</p>
  }
}
```

### ngClass

```html
<div [ngClass]="{'active': isActive}">
  Hello
</div>
```

### ngStyle

```html
<p [ngStyle]="{'color': textColor}">
  Angular
</p>
```

## 9. Angular Pipes

```html
{{ name | uppercase }}

{{ name | lowercase }}

{{ name | titlecase }}

{{ today | date:'dd-MM-yyyy' }}

{{ price | currency:'INR' }}

{{ percentage | percent }}

{{ amount | number:'1.2-2' }}

{{ data | json }}
```

## 10. Angular Routing

Define routes:

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component')
        .then(m => m.HomeComponent)
  }
];
```

Navigate using HTML:

```html
<a routerLink="/home">Home</a>
```

Navigate using TypeScript:

```typescript
this.router.navigate(['/home']);
```

Get route parameter:

```typescript
this.route.snapshot.paramMap.get('id');
```

## 11. Angular HTTP Client

Import HttpClient using provideHttpClient() in app.config.ts:

```typescript
import { provideHttpClient } from '@angular/common/http';

export const appConfig = {
  providers: [
    provideHttpClient()
  ]
};
```

Create a service:

```bash
ng g s services/user
```

HTTP methods:

```typescript
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get('/api/users');
  }

  getUserById(id: number) {
    return this.http.get(`/api/users/${id}`);
  }

  addUser(data: any) {
    return this.http.post('/api/users', data);
  }

  updateUser(id: number, data: any) {
    return this.http.put(`/api/users/${id}`, data);
  }

  deleteUser(id: number) {
    return this.http.delete(`/api/users/${id}`);
  }
}
```

## 12. Angular Forms

### Template Driven Forms

```html
<form #myForm="ngForm" (ngSubmit)="submit(myForm.value)">
  <input name="username" ngModel required>
  <button type="submit">Submit</button>
</form>
```

Import FormsModule.

### Reactive Forms

```typescript
import { FormBuilder, Validators } from '@angular/forms';

constructor(private fb: FormBuilder) {}

myForm = this.fb.group({
  username: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});
```

Import ReactiveFormsModule.

## 13. Component Communication

### Parent to Child

Parent HTML:

```html
<app-child [message]="parentMessage"></app-child>
```

Child component:

```typescript
@Input() message = '';
```

### Child to Parent

Child component:

```typescript
@Output() messageEvent = new EventEmitter<string>();
```

Emit event:

```typescript
this.messageEvent.emit('Hello Parent');
```

Parent HTML:

```html
<app-child
  (messageEvent)="receiveMessage($event)">
</app-child>
```

## 14. Angular Lifecycle Hooks

```typescript
ngOnChanges()
ngOnInit()
ngDoCheck()
ngAfterContentInit()
ngAfterContentChecked()
ngAfterViewInit()
ngAfterViewChecked()
ngOnDestroy()
```

Example:

```typescript
ngOnInit() {
  console.log('Component initialized');
}

ngOnDestroy() {
  console.log('Component destroyed');
}
```

## 15. Angular Project Structure

```text
my-app/
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── assets/
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## 16. Useful Resources

- Angular Official Documentation: https://angular.dev
- Angular CLI: https://angular.dev/tools/cli
- Angular Routing: https://angular.dev/guide/routing
- Angular Components: https://angular.dev/guide/components
- Angular Forms: https://angular.dev/guide/forms

---

**Happy Coding!**
