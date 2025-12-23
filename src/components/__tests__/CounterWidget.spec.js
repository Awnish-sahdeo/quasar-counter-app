import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import CounterWidget from '../CounterWidget.vue'

const mountCounter = (modelValue) =>
  mount(CounterWidget, {
    props: { modelValue },
    global: {
      stubs: {
        'q-card': {
          template: '<div><slot /></div>',
        },
        'q-btn': {
          props: ['label'],
          template: '<button @click="$emit(\'click\')">{{ label }}</button>',
        },
      },
    },
  })

describe('CounterWidget', () => {
  it('renders initial value', () => {
    const wrapper = mountCounter(5)
    expect(wrapper.text()).toContain('5')
  })

  it('increments when + is clicked', async () => {
  const wrapper = mountCounter(0)

  const buttons = wrapper.findAll('button')
  await buttons[1].trigger('click') // "+" button

  await nextTick()

  const emits = wrapper.emitted('update:modelValue')
  expect(emits).toBeTruthy()
  expect(emits[emits.length - 1]).toEqual([1])
})


  it('resets when Reset is clicked', async () => {
    const wrapper = mountCounter(3)

    const buttons = wrapper.findAll('button')
    await buttons[2].trigger('click') // "Reset" button

    await nextTick()

    expect(wrapper.emitted('update:modelValue')[0]).toEqual([0])
  })
})
