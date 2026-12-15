import { Component, inject } from '@angular/core';
import { CartService } from '../Services/cart-service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
})
export class Cart {
  cart = inject(CartService);
}
