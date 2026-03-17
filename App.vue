<!-- App.vue -->
<template>
  <div>
    <div class="btn-group">
      <AppButton text="Простое окно" @click="openSimple" />
      <AppButton text="Скролл внутри" @click="openInternal" />
      <AppButton text="Скролл страницы" @click="openExternal" />
      <AppButton text="Каскад окон" @click="openStacked(1)" />
    </div>
    <ModalManager />
  </div>
</template>

<script setup lang="ts">
import AppButton from './Button.vue'
import ModalManager from './ModalManager.vue'
import { show, close, closeAll } from './modalService'

const lorem = "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>".repeat(15)

const openSimple = () => show({
  title: 'Простое окно',
  content: '<p>Минимальный контент модального окна.</p>',
  actions: [{ label: 'Закрыть', handler: () => close() }]
})

const openInternal = () => show({
  title: 'Скролл внутри',
  content: lorem,
  scrollType: 'internal',
  actions: [{ label: 'Закрыть', handler: () => close() }]
})

const openExternal = () => show({
  title: 'Скролл страницы',
  content: lorem,
  scrollType: 'external',
  actions:[{ label: 'Закрыть', handler: () => close() }]
})

const openStacked = (n: number) => {
  show({
    title: `Окно №${n}`,
    content: `<p>Контент окна №${n}</p>`,
    actions:[
      { label: 'Открыть ещё', handler: () => openStacked(n + 1) },
      { label: 'Закрыть это окно', handler: () => close() },
      { label: 'Закрыть все окна', handler: () => closeAll() }
    ]
  })
}
</script>