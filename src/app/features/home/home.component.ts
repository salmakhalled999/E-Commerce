import { CategoryService } from './../../core/services/category/category.service';
import { Component, CUSTOM_ELEMENTS_SCHEMA,  inject, OnInit, signal,  WritableSignal } from '@angular/core';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { ProductsService } from '../../core/services/products/products.service';
import { Iproduct } from '../../core/models/Iproduct/iproduct.interface';
import { CategoryCardComponent } from "../../shared/components/category-card/category-card.component";
import { Icategory } from '../../core/models/Icategory/icategory.interface';
// import function to register Swiper custom elements
import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-home',
  imports: [ProductCardComponent, CategoryCardComponent],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit{
  private readonly productsService = inject(ProductsService)
  private readonly categoryService = inject(CategoryService)
  productList : WritableSignal<Iproduct[]> = signal([])
  categoryList : WritableSignal<Icategory[]> = signal([])




  ngOnInit(): void {
    this.getAllProducts()
    this.getCategoryCards()
    // register Swiper custom elements
    register();
  }

  getAllProducts(){
    this.productsService.getAllProducts().subscribe({
      next: (res)=>{
        this.productList.set(res.data)
        console.log(this.productList())
      },
      error: (err)=>{
        console.log(err)
      }
    })
  }

  getCategoryCards(){
    this.categoryService.getCategoryCardService().subscribe({
      next: (res)=>{
        this.categoryList.set(res.data)
        console.log('ctegory list', this.categoryList())
      },
      error: (err)=>{
        console.log(err)
      }
    })
  }



}
