import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const customerGuardGuard: CanActivateFn = (route, state) => {
  const custObj = localStorage.getItem('user')
  const router= inject(Router)
  if(custObj){
    return true;
  }
  else{
    return router.navigate(['/']);
  }  
};
