import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardHomeComponent } from './features/dashboard/dashboard-home/dashboard-home.component';
import { authGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ProductListComponent } from './features/products/product-list/product-list.component';
import { ProductFormComponent } from './features/products/product-form/product-form.component';
import { ProductIssueComponent } from './features/products/product-issue/product-issue.component';
import { ProductIssueViewComponent } from './features/products/product-issue-view/product-issue-view.component';
import { UserFormComponent } from './features/users/user-form/user-form.component';
import { UserListComponent } from './features/users/user-list/user-list.component';

export const routes: Routes = [
    { path: '', component: LoginComponent, pathMatch: 'full' },
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: 'dashboard', component: DashboardHomeComponent },
            {
                path: 'products',
                children: [
                    { path: '', component: ProductListComponent },
                    { path: 'add', component: ProductFormComponent },
                    { path: 'issue', component: ProductIssueComponent },
                    { path: 'issue/view', component: ProductIssueViewComponent }
                ]
            },
            {
                path: 'users',
                children: [
                    { path: '', component: UserListComponent },
                    { path: 'add', component: UserFormComponent }
                ]
            },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },
];
