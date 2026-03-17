import { ref, nextTick } from 'vue'

export interface ModalAction {
  label: string
  handler: () => void
}

export interface ModalConfig {
  id: string
  title: string
  content?: string
  scrollType?: 'internal' | 'external'
  actions?: ModalAction[]
  prevFocus?: HTMLElement | null
}

export const modals = ref<ModalConfig[]>([])

const updateBodyScroll = () => {
  document.body.style.overflow = modals.value.length > 0 ? 'hidden' : ''
}

export async function show(config: Omit<ModalConfig, 'id' | 'prevFocus'>) {
  const id = Math.random().toString(36).slice(2)
  const prevFocus = document.activeElement as HTMLElement | null
  
  modals.value.push({ ...config, id, prevFocus })
  updateBodyScroll()
  
  await nextTick()
  document.getElementById(`modal-${id}`)?.focus()
}

export async function close() {
  if (!modals.value.length) return
  
  const target = modals.value.pop()
  updateBodyScroll()
  
  await nextTick()
  if (target?.prevFocus) {
    target.prevFocus.focus()
  } else if (modals.value.length) {
    document.getElementById(`modal-${modals.value[modals.value.length - 1].id}`)?.focus()
  }
}

export async function closeAll() {
  if (!modals.value.length) return
  
  const first = modals.value[0]
  modals.value =[]
  updateBodyScroll()
  
  await nextTick()
  if (first?.prevFocus) {
    first.prevFocus.focus()
  }
}