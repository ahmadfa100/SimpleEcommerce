import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Products } from './products';

describe('Products', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, RouterModule.forRoot([])],
      declarations: [Products],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should display the products', async () => {
    const fixture = TestBed.createComponent(Products);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const api = fixture.componentInstance.productService.api;
    http.expectOne(api + '/Product').flush([
      {
        id: '1',
        name: 'Ballpoint Pen',
        price: 0.75,
        categoryId: '1',
        description: 'Blue pen',
        color: 'Blue',
        discount: 10,
        isAvailable: true,
      },
    ]);
    http.expectOne(api + '/Category').flush([{ id: '1', name: 'Writing Supplies' }]);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('li')?.textContent).toContain('Ballpoint Pen');
    expect(page.querySelector('select[name="category"]')?.textContent).toContain('Writing Supplies');
    http.verify();
  });
});
