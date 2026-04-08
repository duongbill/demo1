# Reusable Components

Tập hợp các components tái sử dụng giúp tăng cấp độ tái sử dụng code trong ứng dụng.

## Components

### 1. ButtonComponent

Button tái sử dụng với các kiểu khác nhau.

**Sử dụng:**

```html
<app-button type="primary" (clicked)="onButtonClick()">Click Me</app-button>
```

**Props:**

- `type`: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' (default: 'primary')
- `disabled`: boolean (default: false)
- `loading`: boolean (default: false)
- `fullWidth`: boolean (default: false)
- `(clicked)`: EventEmitter<void>

**Ví dụ:**

```html
<app-button type="success" fullWidth="true">Submit</app-button>
<app-button type="danger" [disabled]="isDisabled">Delete</app-button>
<app-button type="primary" [loading]="isLoading">Loading...</app-button>
```

---

### 2. CardComponent

Card container tái sử dụng với các option khác nhau.

**Sử dụng:**

```html
<app-card title="My Card" subtitle="Card subtitle" padding="medium" shadow="medium">
  <p>Card content goes here</p>
</app-card>
```

**Props:**

- `title`: string (optional)
- `subtitle`: string (optional)
- `padding`: 'small' | 'medium' | 'large' (default: 'medium')
- `shadow`: 'none' | 'small' | 'medium' | 'large' (default: 'medium')

**Ví dụ:**

```html
<app-card title="Profile" subtitle="User information" padding="large" shadow="large">
  <p>User details here</p>
</app-card>
```

---

### 3. AlertComponent

Alert message với các kiểu khác nhau.

**Sử dụng:**

```html
<app-alert
  type="success"
  title="Success!"
  message="Operation completed"
  closeable="true"
></app-alert>
```

**Props:**

- `type`: 'success' | 'error' | 'warning' | 'info' (default: 'info')
- `message`: string (optional)
- `title`: string (optional)
- `closeable`: boolean (default: false)

**Ví dụ:**

```html
<app-alert type="error" title="Error!" message="Something went wrong" closeable="true"></app-alert>
<app-alert type="warning" title="Warning!" message="Please be careful"></app-alert>
```

---

### 4. InputComponent

Input field tái sử dụng với validation.

**Sử dụng:**

```html
<app-input
  label="Email"
  type="email"
  placeholder="Enter your email"
  [value]="email()"
  (valueChange)="email.set($event)"
  required="true"
>
</app-input>
```

**Props:**

- `label`: string (optional)
- `placeholder`: string (default: '')
- `type`: string (default: 'text')
- `value`: string
- `disabled`: boolean (default: false)
- `error`: string (optional)
- `helperText`: string (optional)
- `required`: boolean (default: false)
- `maxLength`: number (optional)
- `(valueChange)`: EventEmitter<string>

**Ví dụ:**

```html
<app-input
  label="Password"
  type="password"
  placeholder="Enter password"
  [value]="password()"
  (valueChange)="password.set($event)"
  error="Password is too short"
  helperText="At least 8 characters"
  required="true"
>
</app-input>
```

---

### 5. LoaderComponent

Loading spinner.

**Sử dụng:**

```html
<app-loader></app-loader>
```

**Props:** None

---

## Import Example

```typescript
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ButtonComponent,
  CardComponent,
  AlertComponent,
  InputComponent,
  LoaderComponent,
} from '../shared/components';

@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    CardComponent,
    AlertComponent,
    InputComponent,
    LoaderComponent,
  ],
  templateUrl: './my-component.html',
  styleUrl: './my-component.css',
})
export class MyComponent {
  userName = signal('');

  onSubmit() {
    console.log('Submit:', this.userName());
  }
}
```

---

## Styling

Tất cả các components được style với Tailwind-inspired colors:

- Primary: #667eea (Purple)
- Secondary: #718096 (Gray)
- Success: #48bb78 (Green)
- Danger: #f56565 (Red)
- Warning: #ed8936 (Orange)
- Info: #4299e1 (Blue)

---

## Features

✅ Standalone components (Angular 14+)
✅ TypeScript types
✅ Responsive design
✅ Accessibility ready
✅ Customizable styles
✅ Easy to extend

---

## Demo

Xem Tab 1 để xem các ví dụ sử dụng tất cả các components này.
