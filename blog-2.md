# Four Pillars of OOP in TypeScript

In large TypeScript projects, code can become hard to manage. The four pillars of OOP help keep the code clean, reusable and easier to understand.

## 1. Inheritance

Inheritance helps us to reuse code. A child class can use common code from a parent class.

### Example

```ts
class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  login() {
    console.log("User logged in");
  }
}

class Admin extends User {
  deleteUser() {
    console.log("User deleted");
  }
}
```

Here `Admin` can use `login()` from `User`. So we do not need to write the same code again.

## 2. Polymorphism

Polymorphism means the same method can work in different ways.

### Example

```ts
class Animal {
  sound() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Cat meows");
  }
}
```

Here, all animals have `sound()` method but each animal behaves differently. This makes the code flexible.

## 3. Abstraction

Abstraction hides unnecessary details.

### Example

```ts
abstract class Payment {
  abstract pay(amount: number): void;
}

class BkashPayment extends Payment {
  pay(amount: number) {
    console.log(`Paid ${amount} using Bkash`);
  }
}
```

Here, we only care about `pay()`. We do not need to know all the internal details of the payment system. This makes the code easier to use.

## 4. Encapsulation

Encapsulation keeps data safe inside a class. We control how data is accessed or changed.

### Example

```ts
class BankAccount {
  private balance: number = 0;
  deposit(amount: number) {
    this.balance += amount;
  }
  getBalance() {
    return this.balance;
  }
}
```

Here `balance` cannot be changed directly from outside. This helps avoid mistakes.
