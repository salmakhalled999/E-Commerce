import { CartService } from './../../core/services/cart/cart.service';
import { Component, inject, OnInit, WritableSignal, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from "@angular/router";

@Component({
  selector: 'app-checkout',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit{
  private readonly FB = inject(FormBuilder)
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly cartService = inject(CartService)
  chechoutForm !: FormGroup
  cartId : WritableSignal<string|null>= signal('')

  ngOnInit(): void {
    this.chechoutForm = this.FB.group({
      details : [null , Validators.required],
      phone : [null , Validators.required],
      city : [null , Validators.required],
    })

    this.activatedRoute.paramMap.subscribe({
      next: (urlPath) => {
        this.cartId.set(urlPath.get('cartId'))
      }
    });
  }

  chechoutSession(){
    console.log(this.chechoutForm.value);
    let payload = {
      shippingAddress : this.chechoutForm.value
    }
    this.cartService.checkoutSession(this.cartId(), payload).subscribe({
      next: (res) => {
        console.log(res);
        if(res.status == 'success'){
          window.open(res.session.url , '_self')
        }
        
      },
      error: (err) => {
        console.log(err);
      }
    });
    
  }
}
