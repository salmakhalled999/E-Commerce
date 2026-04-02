import { Component, inject, signal, WritableSignal } from '@angular/core';
import {NgxPaginationModule} from 'ngx-pagination';
import { BrandsService } from '../../core/services/brands/brands.service';
import { Ibrand } from '../../core/models/Ibrand/ibrand.interface';

@Component({
  selector: 'app-brand',
  imports: [NgxPaginationModule],
  templateUrl: './brand.component.html',
  styleUrl: './brand.component.css',
})
export class BrandComponent {
  brandList: WritableSignal<Ibrand[]> = signal([])
  private readonly brandsService= inject(BrandsService)
  pageSize : WritableSignal<number> = signal(0)
  p : WritableSignal <number>= signal(0)
  total : WritableSignal <number>= signal(0)


  ngOnInit() {
    this.getAllBrands()
  }

  getAllBrands(pageNumber:any = 1) {
    this.brandsService.getAllBrands(pageNumber).subscribe({
      next: (res) => {
        this.brandList.set(res.data)
        console.log(res)
        this.pageSize.set(res.metadata.limit)
        this.p.set(res.metadata.currentPage)
        this.total.set(res.results)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  pageChanged(e : any){
    console.log(e);
    
    this.getAllBrands(e)
  }
}
