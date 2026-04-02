import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  let toastrService = inject(ToastrService)
  let platformId = inject(PLATFORM_ID)
  if (isPlatformBrowser(platformId)) {
    if (localStorage.getItem('token') != undefined) {
      return true
    }
    else {
      toastrService.error('Login tO access this page','Fresh Cart')
      return router.parseUrl('/login')
    }
  }else{
      return true;
  }


};
