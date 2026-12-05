import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Server } from './server/server';
import { Servers } from './servers/servers';
import { NotFound } from './not-found/not-found';
import { Users } from './users/users';
import { Settings } from './users/settings/settings';
import { Activity } from './users/activity/activity';
import { Profile } from './profile/profile';
import { User } from './user/user';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'server', component: Server },
  { path: 'servers', component: Servers },
  {
    path: 'users',
    component: Users,
    children: [
      { path: 'settings', component: Settings },
      { path: 'activity', component: Activity },
    ],
  },
  { path: 'profile', component: Profile, data: { title: 'Profile Component' } },
  { path: 'user/:id/:name', component: User },
  { path: '**', component: NotFound },
];
