import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Dashboard } from './components/dashboard/dashboard';
import { AdminLogin } from './components/admin-login/admin-login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import {AgentLogin} from './components/agent-login/agent-login';
import {AgentDashboard} from './components/agent-dashboard/agent-dashboard';
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'dashboard', component: Dashboard },
  {path:'admin',component:AdminLogin},
  {path:  'admin-dashboard',component:AdminDashboard},
  {path:'agent',component:AgentLogin},
  {path:'agent-dashboard',component:AgentDashboard},
  { path: '**', redirectTo: '' }
];
