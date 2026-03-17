<template>
  <Teleport to="body">
    <div class="modal-overlay" v-if="modals.length" @mousedown.self="close">
      <div
        v-for="(modal, i) in modals"
        :key="modal.id"
        v-show="i === modals.length - 1"
        class="modal-wrapper"
        :class="modal.scrollType === 'external' ? 'scroll-external' : 'scroll-internal'"
        @mousedown.self="close"
      >
        <div class="modal" tabindex="-1" :id="`modal-${modal.id}`">
          <div class="modal-header">
            <h3>{{ modal.title }}</h3>
            <button class="close-btn" @click="close">&times;</button>
          </div>
          
          <div class="modal-body" v-if="modal.content" v-html="modal.content"></div>
          
          <div class="modal-footer" v-if="modal.actions?.length">
            <AppButton
              v-for="action in modal.actions"
              :key="action.label"
              :text="action.label"
              @click="action.handler"
            />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { modals, close } from './modalService'
import AppButton from './Button.vue'

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && modals.value.length) close()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>