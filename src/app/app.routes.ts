import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { BrandComponent } from './features/brand/brand.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { SupportComponent } from './features/support/support.component';
import { WhishlistComponent } from './features/whishlist/whishlist.component';
import { ProductsComponent } from './features/products/products.component';
import { ProductDetailsComponent } from './features/product-details/product-details.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { ForgotPasswordComponent } from './features/forgot-password/forgot-password.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { AllordersComponent } from './features/allorders/allorders.component';
import { authGuard } from './core/guards/auth/auth-guard';


export const routes: Routes = [
    {path:"" , redirectTo:'home' , pathMatch:"full"},

    {path: "login" , component: LoginComponent , title: "Fresh Cart"},
    {path: "register" , component: RegisterComponent , title: "Fresh Cart"},
    {path: "home" , component: HomeComponent , title: "Fresh Cart"},
    {path: "products" , component: ProductsComponent , title: "Fresh Cart"},
    {path: "product-details/:id" , component: ProductDetailsComponent , title: "Fresh Cart"},
    {path: "brands" , component: BrandComponent , title: "Fresh Cart"},
    {path: "categories" , component: CategoriesComponent , title: "Fresh Cart"},
    {path: "cart" , component: CartComponent , title: "Fresh Cart" , canActivate:[authGuard]},
    {path: "checkout/:cartId" , component: CheckoutComponent , title: "Fresh Cart", canActivate:[authGuard]},
    {path: "allorders" , component: AllordersComponent , title: "Fresh Cart"},
    {path: "support" , component: SupportComponent , title: "Fresh Cart"},
    {path: "whishlist" , component: WhishlistComponent , title: "Fresh Cart", canActivate:[authGuard]},
    {path: "support" , component: SupportComponent, title: "Fresh Cart"},
    {path: "forgot-password" , component: ForgotPasswordComponent , title: "Fresh Cart"},

    {path: "**" , component: NotFoundComponent , title: "Fresh Cart"}

];
