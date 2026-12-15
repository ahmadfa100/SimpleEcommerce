import { Injectable, inject } from '@angular/core';
import { Product } from '../model/product';
import { ProductService } from './product-service';

interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  productService = inject(ProductService);
  items: CartItem[] = [];

  add(product: Product) {
    if (!product.isAvailable) {
      return;
    }

    const item = this.items.find((item) => item.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  remove(item: CartItem) {
    this.items = this.items.filter((cartItem) => cartItem !== item);
  }

  decrease(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  subtotal(item: CartItem) {
    return this.productService.getPrice(item.product) * item.quantity;
  }

  total() {
    let total = 0;

    for (const item of this.items) {
      total += this.subtotal(item);
    }

    return total;
  }
}
