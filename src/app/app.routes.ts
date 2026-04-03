import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/ui/pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/ui/pages/register/register.page').then((m) => m.RegisterPage),
  },

  // Admin routes
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMINISTRADOR'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/ui/pages/dashboard/admin-dashboard.page').then(
            (m) => m.AdminDashboardPage
          ),
      },
      {
        path: 'owners/new',
        loadComponent: () =>
          import('./features/admin/ui/pages/owner-new/owner-new.page').then(
            (m) => m.OwnerNewPage
          ),
      },
      {
        path: 'restaurants/new',
        loadComponent: () =>
          import('./features/admin/ui/pages/restaurant-new/restaurant-new.page').then(
            (m) => m.RestaurantNewPage
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  // Owner routes
  {
    path: 'owner',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['PROPIETARIO'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/owner/ui/pages/dashboard/owner-dashboard.page').then(
            (m) => m.OwnerDashboardPage
          ),
      },
      {
        path: 'employees/new',
        loadComponent: () =>
          import('./features/owner/ui/pages/employee-new/employee-new.page').then(
            (m) => m.EmployeeNewPage
          ),
      },
      {
        path: 'dishes',
        loadComponent: () =>
          import('./features/owner/ui/pages/dishes/dishes.page').then((m) => m.DishesPage),
      },
      {
        path: 'dishes/new',
        loadComponent: () =>
          import('./features/owner/ui/pages/dish-new/dish-new.page').then((m) => m.DishNewPage),
      },
      {
        path: 'dishes/:id/edit',
        loadComponent: () =>
          import('./features/owner/ui/pages/dish-edit/dish-edit.page').then(
            (m) => m.DishEditPage
          ),
      },
      {
        path: 'efficiency',
        loadComponent: () =>
          import('./features/owner/ui/pages/efficiency/efficiency.page').then(
            (m) => m.EfficiencyPage
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  // Employee routes
  {
    path: 'employee',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['EMPLEADO'] },
    children: [
      {
        path: 'orders',
        loadComponent: () =>
          import('./features/employee/ui/pages/orders/orders.page').then((m) => m.OrdersPage),
      },
      { path: '', redirectTo: 'orders', pathMatch: 'full' },
    ],
  },

  // Client routes
  {
    path: 'client',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['CLIENTE'] },
    children: [
      {
        path: 'restaurants',
        loadComponent: () =>
          import('./features/client/ui/pages/restaurants/restaurants.page').then(
            (m) => m.RestaurantsPage
          ),
      },
      {
        path: 'restaurants/:restaurantId/menu',
        loadComponent: () =>
          import('./features/client/ui/pages/menu/menu.page').then((m) => m.MenuPage),
      },
      {
        path: 'restaurants/:restaurantId/order',
        loadComponent: () =>
          import('./features/client/ui/pages/order/order.page').then((m) => m.OrderPage),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./features/client/ui/pages/my-orders/my-orders.page').then(
            (m) => m.MyOrdersPage
          ),
      },
      {
        path: 'orders/:orderId/history',
        loadComponent: () =>
          import('./features/client/ui/pages/order-history/order-history.page').then(
            (m) => m.OrderHistoryPage
          ),
      },
      { path: '', redirectTo: 'restaurants', pathMatch: 'full' },
    ],
  },

  { path: '**', redirectTo: '/login' },
];
