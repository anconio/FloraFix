<template>
  <q-page class="q-pa-lg" v-if="currentUser">
    <div class="text-h5 q-mb-sm">Korisnički profil</div>
<<<<<<< HEAD
    <p>Prijavljeni ste kao: {{ currentUser.ime }} {{ currentUser.prezime }}</p>
=======
    <div class="text-h5 q-mb-sm">Dobro došli, {{ currentUser.ime }}</div>

    <p>Vaša e-mail adresa: {{ currentUser.prezime }}</p>
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
    <q-form @submit="spremi" class="q-gutter-md" style="max-width: 420px">
      <q-input v-model="ime" label="Ime" outlined
        :rules="[v => !!v.trim() || 'Unesite ime']" />
      <q-input v-model="prezime" label="Prezime" outlined
        :rules="[v => !!v.trim() || 'Unesite prezime']" />
      <q-input v-model="email" label="E-adresa" type="email" outlined
        :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />
      <q-banner v-if="poruka" class="bg-grey-3 text-dark">{{ poruka }}</q-banner>
      <q-btn type="submit" label="Spremi promjene" color="dark" />
      <q-btn label="Odjava" outline color="dark" @click="odjavi" />
    </q-form>
  </q-page>
</template>
 
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
<<<<<<< HEAD
import { currentUser, updateProfile, logout } from '../services/auth.js';
=======
import { currentUser, updateProfile, logout } from '/src/services/auth';
>>>>>>> f25e5ee12f92946aafb29655a99e13219c8878c0
const router = useRouter();
const ime = ref(currentUser.value?.ime || '');
const prezime = ref(currentUser.value?.prezime || '');
const email = ref(currentUser.value?.email || '');
const poruka = ref('');
 
function spremi() {
  try {
    updateProfile(ime.value, prezime.value, email.value);
    poruka.value = 'Promjene su spremljene.';
  } catch (e) {
    poruka.value = e.message;
  }
}
 
function odjavi() {
  logout();
  router.push('/');
}
</script>

