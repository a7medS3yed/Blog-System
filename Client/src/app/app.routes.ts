import { CreateCategoryComponent } from './layout/create-category/create-category.component';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { PostDetailsComponent } from './layout/post-details/post-details.component';
import { LoginComponent } from './layout/login/login.component';
import { RegisterComponent } from './layout/register/register.component';
import { UserProfileComponent } from './layout/user-profile/user-profile.component';
import { NgModule, Component } from '@angular/core';
import { CategoriesComponent } from './layout/categories/categories.component';
import { authGuard } from './core/guards/auth.guard';
import { DashbordComponent } from './layout/admin/dashbord/dashbord.component';
import { ManagePostsComponent } from './layout/admin/manage-posts/manage-posts.component';

import { RoleGuard } from './core/guards/role.guard';
import { AddPostComponent } from './layout/shared/add-post/add-post.component';
import { EditPostComponent } from './layout/edit/edit.component';
import { ManageCategoriesComponent } from './layout/admin/manage-categories/manage-categories.component';
import { ManageTagComponent } from './layout/admin/manage-tag/manage-tag.component';
import { CreateTagComponent } from './layout/create-tag/create-tag.component';
import { EditCategoryComponent } from './layout/edit-category/edit-category.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'post/:id', component: PostDetailsComponent, canActivate: [authGuard] }, 
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {path: 'categories', component: CategoriesComponent, canActivate: [authGuard] },
  {path: 'profile', component: UserProfileComponent, canActivate: [authGuard] },
  {
  path: 'dashboard',
  component: DashbordComponent,
  canActivate: [authGuard],
  children: [
    { path: 'posts', component: ManagePostsComponent },
    {path:'manageCategories', component: ManageCategoriesComponent},
    {path:'manageTags', component: ManageTagComponent}
  ]
},
{ path: 'create', component: AddPostComponent },
{ path: 'edit/:id', component: EditPostComponent },
{path:'create-category', component: CreateCategoryComponent},
{path:'edit-category/:id', component: EditCategoryComponent},
{path:'create-tag', component:CreateTagComponent},

  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
