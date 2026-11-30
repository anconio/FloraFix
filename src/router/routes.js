
const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('../pages/HomePage.vue') },
      { path: 'prijava', component: () => import('../pages/Prijava.vue') },
      { path: 'registracija', component: () => import('../pages/Registracija.vue') },
<<<<<<< HEAD
      {
        path: 'profil', component: () => import('../pages/Profil.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'florum', component: () => import('../pages/Florum.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'bazabiljaka', component: () => import('../pages/BazaBiljaka.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'aifotografija', component: () => import('../pages/AI_fotografija.vue'),
        meta: { requiresAuth: true }
      }
=======
      { path: 'profil', component: () => import('../pages/Profil.vue'),
        meta: { requiresAuth: true } },
      { path: 'baza', component: () => import('../pages/BazaBiljaka.vue'),
        meta: { requiresAuth: true } },
      { path: 'AI', component: () => import('../pages/AI_fotografija.vue'),
        meta: { requiresAuth: true } },
      { path: 'florum', component: () => import('../pages/Florum.vue'),
        meta: { requiresAuth: true } }
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
    ]
  },
  { path: '/:catchAll(.*)*', component: () => import('../pages/ErrorNotFound.vue') }
];
export default routes;
<<<<<<< HEAD

=======
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
