import { createTestingPinia, TestingOptions } from '@pinia/testing'
import { createPinia, setActivePinia } from 'pinia'
import { Component, createApp, Plugin, vaporInteropPlugin } from 'vue'
import { globalComponents } from '@/components'
import router from '@/router'

export interface MountedComponent {
  element: HTMLElement
  unmount: () => void
}

export function mountComponent(
  component: Component,
  options: { props?: Record<string, unknown> } = {},
  mockStore?: TestingOptions,
  useRouter = false
): MountedComponent {
  const pinia = mockStore
    ? createTestingPinia({ createSpy: vi.fn, ...mockStore })
    : createPinia()
  setActivePinia(pinia)

  const plugins: Array<Plugin> = [vaporInteropPlugin, pinia, globalComponents]

  if (useRouter) {
    plugins.push(router)
  }

  const app = createApp(component, options.props)
  plugins.forEach((plugin) => app.use(plugin))
  const element = document.createElement('div')
  document.body.appendChild(element)
  app.mount(element)

  return {
    element,
    unmount: () => {
      app.unmount()
      element.remove()
    }
  }
}
