//deklarations for ts. i want it to reccognise ".vue" files bc without it this impossible.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}