import { Component, inject, signal } from '@angular/core';
import { CartService } from '../Services/cart-service';
import { ProductService } from '../Services/product-service';
import { Product } from '../model/product';
import { Category } from '../model/category';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
})
export class Products {
  productService = inject(ProductService);
  cart = inject(CartService);

  products: Product[] = [];
  filteredProducts = signal<Product[]>([]);
  categories = signal<Category[]>([]);

  colors = ['Assorted', 'Black', 'Blue', 'Pink', 'Red', 'White', 'Yellow'];

  searchTerm = '';
  sortOrder = '';
  selectedCategory = '';
  selectedColor = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  availableOnly = false;
  discountedOnly = false;
  lastAdded = '';

  ngOnInit() {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.applyFilters();
    });

    this.productService.getCategories().subscribe((data) => {
      this.categories.set(data);
    });
  }

  applyFilters() {
    const search = this.searchTerm.trim();

    const filteredProducts = this.products.filter((product) => {
      const price = this.productService.getPrice(product);

      return (
        product.name.includes(search) &&
        (!this.selectedCategory || product.categoryId === this.selectedCategory) &&
        (!this.selectedColor || product.color === this.selectedColor) &&
        (this.minPrice === null || price >= this.minPrice) &&
        (this.maxPrice === null || price <= this.maxPrice) &&
        (!this.availableOnly || product.isAvailable) &&
        (!this.discountedOnly || product.discount > 0)
      );
    });

    if (this.sortOrder === 'asc') {
      filteredProducts.sort(
        (a, b) => this.productService.getPrice(a) - this.productService.getPrice(b),
      );
    }

    if (this.sortOrder === 'desc') {
      filteredProducts.sort(
        (a, b) => this.productService.getPrice(b) - this.productService.getPrice(a),
      );
    }

    this.filteredProducts.set(filteredProducts);
  }

  addToCart(product: Product) {
    this.cart.add(product);
    this.lastAdded = product.name + ' added to cart.';
  }
}
