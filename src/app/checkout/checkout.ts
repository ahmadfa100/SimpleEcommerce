import { Component, inject } from '@angular/core';
import { CartService } from '../Services/cart-service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
})
export class Checkout {
  cart = inject(CartService);
  merchantAlias = '';
}
