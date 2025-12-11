import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddComponent } from './add/add.component';
import { AddorderComponent } from './addorder/addorder.component';
import { AppComponent } from './app.component';
import { CardviewComponent } from './cardview/cardview.component';
import { CustomerComponent } from './customer/customer.component';
import { CustomerinfoComponent } from './customerinfo/customerinfo.component';
import { ListComponent } from './list/list.component';
import { MainComponent } from './navbar/main.component';
import { OrderComponent } from './order/order.component';

const routes: Routes = [
  {path:'' , redirectTo:'/customer' , pathMatch:'full'},
{path: 'customer' , component: CustomerComponent},
{path: 'order' , component: OrderComponent},
{path: 'add' , component: AddComponent},
{path: 'add/:userno' , component: AddComponent},
{path: 'list' , component: ListComponent},
{path: 'cardview' , component: CardviewComponent},
{path: 'customerinfo/:userno' , component: CustomerinfoComponent},
{path: 'customerinfo' , component: CustomerinfoComponent},
{path: 'addorder/:id' , component: AddorderComponent},
{path:'**' , redirectTo:'/customer'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
