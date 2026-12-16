import { Routes } from '@angular/router';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { CustomerLayoutComponent } from './layouts/customer-layout/customer-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AdminLoginComponent } from './components/admin/admin-login/admin-login.component';
import { customerGuardGuard } from './gaurds/customer-guard.guard';

export const routes: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./components/user/home/home.component').then(
            (m) => m.HomeComponent,
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./components/user/about/about.component').then(
            (m) => m.AboutComponent,
          ),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./components/user/login/login.component').then(
            (m) => m.LoginComponent,
          ),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./components/user/register/register.component').then(
            (m) => m.RegisterComponent,
          ),
      },
    ],
  },
  {
    path: 'customer',
    component: CustomerLayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./components/customer/home/home.component').then(
            (m) => m.HomeComponent,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/customer/profile/profile.component').then(
            (m) => m.ProfileComponent,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./components/customer/productlist/productlist.component').then(
            (m) => m.ProductlistComponent,
          ),
      },
      {
        path: 'product/:id',
        loadComponent: () =>
          import('./components/customer/product-details/product-details.component').then(
            (m) => m.ProductDetailsComponent,
          ),
      },
    ],
  },

  {
    path: 'admin/login',
    component: AdminLoginComponent,
  },

  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./components/admin/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./components/admin/category/category.component').then(
            (m) => m.CategoryComponent,
          ),
      },
      {
        path: 'companies',
        loadComponent: () =>
          import('./components/admin/company/company.component').then(
            (m) => m.CompanyComponent,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./components/admin/products/products.component').then(
            (m) => m.ProductsComponent,
          ),
      },
    ],
  },
];
