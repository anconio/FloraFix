<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-grey-9 text-white">
      <q-toolbar>
        <q-btn flat round dense icon="menu" @click="drawer = !drawer" />
        <q-toolbar-title>FloraFix</q-toolbar-title>
        <span v-if="currentUser">{{ currentUser.ime }}</span>
      </q-toolbar>
    </q-header>
 
    <q-drawer v-model="drawer" show-if-above bordered>
      <q-list>
        <q-item clickable to="/" exact>
          <q-item-section>Početna</q-item-section>
        </q-item>
        <template v-if="!currentUser">
          <q-item clickable to="/prijava" exact>
            <q-item-section>Prijava</q-item-section>
          </q-item>
          <q-item clickable to="/registracija" exact>
            <q-item-section>Registracija</q-item-section>
          </q-item>
        </template>
        <template v-else>
          <q-item v-for="item in privateMenu" :key="item.to"
            clickable :to="item.to" exact>
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>
          <q-item clickable @click="odjavi">
            <q-item-section>Odjava</q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>
    <q-page-container><router-view /></q-page-container>
  </q-layout>
</template>
 
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
<<<<<<< HEAD
import { currentUser, logout } from '../services/auth.js';
=======
import { currentUser, logout } from '/src/services/auth';
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
const router = useRouter();
const drawer = ref(false);
const privateMenu = [
  { label: 'Profil', to: '/profil' },
<<<<<<< HEAD
  { label: 'Baza Biljaka', to: '/bazabiljaka' },
  { label: 'Florum', to: '/florum' },
  { label: 'AI Fotografija', to: '/aifotografija' }
=======
  { label: 'Baza biljaka', to: '/baza' },
  { label: 'Florum', to: '/florum' },
  { label: 'AI fotografija', to: '/AI' }
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
];
function odjavi() {
  logout();
  router.push('/');
}
</script>
