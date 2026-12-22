<script setup lang="ts">
import { ref, watchPostEffect } from 'vue'
import { hasLogo, logo } from '@/logo'
import { observeLogo } from '@/observe-logo'
import type { Tech } from '@/types'

const props = defineProps<{ tech: Tech; eager?: boolean; mono?: boolean }>()
const marker = ref<HTMLElement | null>(null)
const visible = ref(false)

watchPostEffect((onCleanup) => {
  if (!marker.value || props.eager || visible.value) return

  onCleanup(observeLogo(marker.value, () => { visible.value = true }))
})
</script>

<template>
  <component
    v-if="eager || visible || hasLogo(tech)"
    :is="logo(tech)"
    role="img"
    :aria-label="`${tech.name} logo`"
    :class="{ mono }"
  />
  <span v-else ref="marker" class="tech-icon-placeholder" aria-hidden="true" />
</template>
