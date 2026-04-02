import { Component, inject, input, InputSignal, signal, WritableSignal, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Iproduct } from '../../core/models/Iproduct/iproduct.interface';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { ProductsService } from '../../core/services/products/products.service';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService)
  productList: WritableSignal<Iproduct[]> = signal([])

  stars: number[] = [1, 2, 3, 4, 5];
  ratingAverage: number = 0;

  ngOnInit() {
    this.getAllProducts()
  }

  getAllProducts() {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.productList.set(res.data)
        console.log(this.productList())
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
