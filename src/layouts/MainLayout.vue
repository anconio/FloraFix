<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="drawer = !drawer" />
        <q-toolbar-title>FloraFix</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered>
      <q-list>
        <q-item v-for="item in menu" :key="item.to"
                clickable :to="item.to" exact>
          <q-item-section avatar v-if="item.icon">
            <q-icon :name="item.icon" />
          </q-item-section>

          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

const drawer = ref(false);

const menu = [
  { label: 'Početna', icon: 'home', to: '/'},
  { label: 'Prijava', icon: 'login', to: '/prijava' },
  { label: 'Registracija', icon: 'person_add', to: '/registracija' },
  { label: 'Profil', icon: 'person', to: '/profil' },
  { label: 'Baza Biljaka', icon: 'eco', to: '/baza' },
  { label: 'Florum', icon: 'local_florist', to: '/florum' },
  { label: 'AI Fotografija', icon: 'smart_toy', to: '/AI' }
];
</script>