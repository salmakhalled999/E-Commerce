import { Component, computed, inject, OnInit, PLATFORM_ID, Signal, signal, WritableSignal } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';
import { Router, RouterLink } from "@angular/router";
import { CartService } from '../../../core/services/cart/cart.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../core/services/auth/auth.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {

  private readonly flowbiteService = inject(FlowbiteService)
  private readonly cartService = inject(CartService)
  private readonly wishlistService =inject(WishlistService)
  private readonly platformId = inject(PLATFORM_ID)
  private readonly router = inject(Router)
  private readonly spinner = inject(NgxSpinnerService)
  private readonly authService = inject(AuthService)

  wishlistItem : Signal<number> = computed(()=> this.wishlistService.wishlistNum())
  isLoggedIn: Signal<boolean> = computed(()=> this.authService.isLoggedIn())
  cartItems: Signal<number> = computed(() => this.cartService.numOfCartItem())

  ngOnInit(): void {
    this.getLoggedUserCart()
    this.getLoggedUserWishList()
    this.flowbiteService.loadFlowbite((flowbite) => {
      this.checkUser()
      initFlowbite();
    });
  }

  getLoggedUserCart() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.numOfCartItem.set(res.numOfCartItems)
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  getLoggedUserWishList(){
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistService.wishlistNum.set(res.count)
        
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  checkUser() {
    if (isPlatformBrowser(this.platformId)) {
      if (localStorage.getItem('token') != undefined) {
        // logged in
        this.authService.isLoggedIn.set(true)
            this.getLoggedUserCart()
      }
      else {
        // log out
        this.authService.isLoggedIn.set(false)
      }

    }
  }

  logOut() {
    // show loading screen
    this.spinner.show()
    setTimeout(() => {

      // 0-remove token
      localStorage.removeItem('token')
      // 1-navigate to login
      this.router.navigate(['/login'])

      // hide loading screen
      this.spinner.hide()
      this.authService.isLoggedIn.set(false)
    }, 1000)
  }
}
