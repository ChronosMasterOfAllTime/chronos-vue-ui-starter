import { mountComponent } from '@test/unit/testhelper'
import { nextTick } from 'vue'
import App from '@/App.vue'
import { usePreferencesStore } from '@/store'

describe('App.vue', () => {
  let mounted: ReturnType<typeof mountComponent>

  beforeEach(() => {
    mounted = mountComponent(App, {}, { stubActions: false }, true)
    usePreferencesStore().setThemePreference('light')
  })

  afterEach(() => {
    mounted?.unmount()
  })

  test('should mount', async () => {
    expect(mounted.element.querySelector('[data-cy="app"]')).not.toBeNull()
    expect(mounted.element.querySelector('[data-cy="sidebar"]')).not.toBeNull()
  })

  test('should switch to dark mode', async () => {
    mounted.element
      .querySelector<HTMLElement>('[data-cy="user-menu-trigger"]')
      ?.click()
    await nextTick()

    const button = mounted.element.querySelector<HTMLButtonElement>(
      '[data-cy="menu-theme-dark"]'
    )

    expect(button).not.toBeNull()

    button?.click()

    await nextTick()

    expect(usePreferencesStore().isDark).toBe(true)
  })

  test('should expand the sidebar on hover and collapse on leave', async () => {
    const sidebar = mounted.element.querySelector<HTMLElement>(
      '[data-cy="sidebar"]'
    )

    expect(sidebar).not.toBeNull()

    sidebar?.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    expect(sidebar?.classList.contains('sidebar--expanded')).toBe(true)

    sidebar?.dispatchEvent(new MouseEvent('mouseleave'))
    await nextTick()
    expect(sidebar?.classList.contains('sidebar--expanded')).toBe(false)
  })
})
