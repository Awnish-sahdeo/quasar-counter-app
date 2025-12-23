<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const count = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const increment = () => {
  count.value++
}

const decrement = () => {
  if (count.value > 0) {
    count.value--
  }
}

const reset = () => {
  count.value = 0
}
</script>

<template>
  <q-card class="q-pa-md">
    <div class="text-h4 q-mb-md text-center">
      {{ count }}
    </div>

    <div class="row justify-center q-gutter-sm">
      <q-btn
        label="-"
        color="negative"
        :disable="count === 0"
        @click="decrement"
      />

      <q-btn
        label="+"
        color="primary"
        @click="increment"
      />

      <q-btn
        label="Reset"
        color="secondary"
        @click="reset"
      />
    </div>
  </q-card>
</template>
