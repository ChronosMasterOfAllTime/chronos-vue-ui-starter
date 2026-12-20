import { mountComponent } from '@test/unit/testhelper'
import HelloWorld from '@/views/HelloWorld.vue'

describe('HelloWorld.vue', () => {
  let mounted: ReturnType<typeof mountComponent>

  beforeEach(() => {
    mounted = mountComponent(HelloWorld, {
      props: { msg: 'foo bar' }
    })
  })

  afterEach(() => {
    mounted?.unmount()
  })

  test('should mount', () => {
    expect(mounted.element.querySelector('.page')).not.toBeNull()
  })

  test('should render its initial progress state', () => {
    const button = mounted.element.querySelector<HTMLButtonElement>(
      '[data-cy="click-me"]'
    )

    expect(button).not.toBeNull()
    expect(button?.hasAttribute('disabled')).toBe(false)
    expect(button?.textContent).toContain('Click Me')
    expect(
      mounted.element.querySelector('.metrics article strong')?.textContent
    ).toBe('0%')
    expect(
      (mounted.element.querySelector('.progress span') as HTMLElement).style
        .width
    ).toBe('0%')
  })
})
