import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Dashboard } from './components/dashboard/dashboard';
import { AdminLogin } from './components/admin-login/admin-login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AgentLogin } from './components/agent-login/agent-login';
import { AgentDashboard } from './components/agent-dashboard/agent-dashboard';
import { AgentHome } from './components/agent-home/agent-home';
import { ListeAppelAdminComponent } from './components/liste-appel-admin/liste-appel-admin';
import { ListeAppelClientComponent } from './components/liste-appel-client/liste-appel-client';
import { ListeAppelAgentComponent } from './components/liste-appel-agent/liste-appel-agent';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'dashboard', component: Dashboard },
  { path: 'admin', component: AdminLogin },
  { path: 'admin-dashboard', component: AdminDashboard },
  { path: 'agent', component: AgentLogin },
  { path: 'agent-dashboard', component: AgentDashboard },
  { path: 'agent-home', component: AgentHome },
  { path: 'liste-appel-admin', component: ListeAppelAdminComponent },
  { path: 'liste-appel-client', component: ListeAppelClientComponent },
  { path: 'liste-appel-agent', component: ListeAppelAgentComponent },
  { path: '**', redirectTo: '' }
];
