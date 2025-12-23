<script setup>
import { ref, watch } from 'vue'
import CounterWidget from 'components/CounterWidget.vue'

const count = ref(
  Number(localStorage.getItem('count')) || 0
)

watch(count, (newValue) => {
  localStorage.setItem('count', newValue)
})
</script>


<template>
  <q-page class="flex flex-center">
 <CounterWidget v-model="count" />
  </q-page>
</template>
