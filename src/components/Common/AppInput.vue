<template>
  <div class="relative w-full mb-6 group">
    <input
      v-bind="$attrs"
      :id="inputId"
      :value="modelValue"
      placeholder=" "
      @input="$emit('update:modelValue', $event.target.value)"
      class="peer w-full px-0 py-3 bg-transparent border-0 border-b-2
             focus:outline-none transition-all duration-300"
      :style="{
        color: 'var(--color-text-primary)',
        borderColor: 'var(--color-border)',
      }"
      @focus="focused = true"
      @blur="focused = false"
    />
    <label
      :for="inputId"
      class="absolute left-0 text-sm pointer-events-none transition-all duration-300
             peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
             -top-4 text-xs"
      :style="{
        color: focused ? 'var(--color-accent)' : 'var(--color-text-muted)',
      }"
    >
      {{ label }}
    </label>
    <div
      class="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300"
      :class="{ 'scale-x-100': focused }"
      :style="{ backgroundColor: 'var(--color-accent)' }"
    />
    <div class="mt-1">
      <slot name="error" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppInput',
  inheritAttrs: false,
  props: {
    modelValue: { type: String, default: '' },
    label: { type: String, required: true },
    inputId: {
      type: String,
      default: () => `app-input-${Math.random().toString(36).slice(2, 8)}`,
    },
  },
  emits: ['update:modelValue'],
  data() {
    return { focused: false }
  },
}
</script>
