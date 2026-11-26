const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/HomePage.vue') },
      { path: 'florum', component: () => import('@/pages/Florum.vue') },
      { path: 'prijava', component: () => import('@/pages/Prijava.vue') },
      { path: 'registracija', component: () => import('@/pages/Registracija.vue') },
      { path: 'profil', component: () => import('@/pages/Profil.vue') },
      { path: 'baza', component: () => import('@/pages/BazaBiljaka.vue') },
      { path: 'AI', component: () => import('@/pages/AI_fotografija.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
