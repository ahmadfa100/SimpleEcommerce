import { Component, inject } from '@angular/core';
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
  filteredProducts: Product[] = [];
  categories: Category[] = [];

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

    this.productService.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data.slice();
    });

    this.productService.getCategories().subscribe(data => {
      this.categories = data;
    });

  }

  applyFilters() {

    const search = this.searchTerm.trim().toLowerCase();

    this.filteredProducts = this.products.filter(product => {

      const price = this.productService.getPrice(product);

      return (
        product.name.toLowerCase().includes(search) &&
        (!this.selectedCategory || product.categoryId === this.selectedCategory) &&
        (!this.selectedColor || product.color === this.selectedColor) &&
        (this.minPrice === null || price >= this.minPrice) &&
        (this.maxPrice === null || price <= this.maxPrice) &&
        (!this.availableOnly || product.isAvailable) &&
        (!this.discountedOnly || product.discount > 0)
      );

    });

    if (this.sortOrder === 'asc') {
      this.filteredProducts.sort(
        (a, b) => this.productService.getPrice(a) - this.productService.getPrice(b)
      );
    }

    if (this.sortOrder === 'desc') {
      this.filteredProducts.sort(
        (a, b) => this.productService.getPrice(b) - this.productService.getPrice(a)
      );
    }

  }

  addToCart(product: Product) {
    this.cart.add(product);
    this.lastAdded = product.name + ' added to cart.';
  }

}
