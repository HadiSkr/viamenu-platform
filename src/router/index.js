import { createRouter, createWebHistory } from 'vue-router';
import Register from '../components/register_user.vue'; 
import Login from '../components/Log_in.vue'; 
import HomeComponent from '../components/home_component.vue'; 
import PosComponent from '../components/pos_component.vue'; 
import CategoriesComponent from '../components/categories_component.vue'; 
import UserComponent from '../components/add_user.vue'; 
import UsersComponent from '../components/users_component.vue'; 
import UpdateUsersComponent from '../components/update_user.vue'; 
import AddCatComponent from '../components/add_cat.vue'; 
import PermissionsComponent from '../components/permissions_component.vue'; 
import BranchesComponent from '../components/branches_component.vue'; 
import AddBrancheComponent from '../components/add_branch_component.vue'; 
import EditBrancheComponent from '../components/update_branch_component.vue'; 
import EditCategoryComponent from '../components/update_category_component.vue'; 
import CatProductsComponent from '../components/cat_products_component.vue'; 
import AddProductComponent from '../components/add_product_component.vue'; 
import EditProductComponent from '../components/edit_product_component.vue'; 


const routes = [
  {
    path: '/register', 
    name: 'Register',
    component: Register, 
  },
  {
    path: '/login', 
    name: 'Login',
    component: Login, 
  },
  {
    path: '/home', 
    name: 'HomeComponent',
    component: HomeComponent, 
  },
  {
    path: '/pos', 
    name: 'PosComponent',
    component: PosComponent, 
  },
  {
    path: '/addUser', 
    name: 'UserComponent',
    component: UserComponent, 
  },
  {
    path: '/categories', 
    name: 'CategoriesComponent',
    component: CategoriesComponent, 
  },
  {
    path: '/users', 
    name: 'UsersComponent',
    component: UsersComponent, 
  },
  {
    path: '/edituser/:id', 
    name: 'UpdateUsersComponent',
    component: UpdateUsersComponent, 
  },
  {
    path: '/permissons/:id', 
    name: 'PermissionsComponent',
    component: PermissionsComponent, 
  },
  {
    path: '/addcat', 
    name: 'AddCatComponent',
    component: AddCatComponent, 
  },
  {
    path: '/branches', 
    name: 'BranchesComponent',
    component: BranchesComponent, 
  },
  {
    path: '/addbranch', 
    name: 'AddBrancheComponent',
    component: AddBrancheComponent, 
  },
  {
    path: '/editbranch/:id', 
    name: 'EditBrancheComponent',
    component: EditBrancheComponent, 
  },
  {
    path: '/editcat/:id', 
    name: 'EditCategoryComponent',
    component: EditCategoryComponent, 
  },
  {
    path: '/catproducts/:id', 
    name: 'CatProductsComponent',
    component: CatProductsComponent, 
  },
  {
    path: '/addproduct/:id', 
    name: 'AddProductComponent',
    component: AddProductComponent, 
  },
  {
    path: '/editproduct/:id', 
    name: 'EditProductComponent',
    component: EditProductComponent, 
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;