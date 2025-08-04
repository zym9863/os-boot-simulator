import { mount } from '@vue/test-utils'
import HomePage from '@/views/HomePage.vue'
import { describe, expect, test } from 'vitest'

describe('HomePage.vue', () => {
  test('renders home vue', () => {
    const wrapper = mount(HomePage)
    expect(wrapper.text()).toMatch('欢迎使用OS引导模拟器')
  })

  test('contains feature cards', () => {
    const wrapper = mount(HomePage)
    expect(wrapper.text()).toMatch('交互式引导流程')
    expect(wrapper.text()).toMatch('故障排除演练')
  })

  test('contains info chips', () => {
    const wrapper = mount(HomePage)
    expect(wrapper.text()).toMatch('教育工具')
    expect(wrapper.text()).toMatch('互动学习')
    expect(wrapper.text()).toMatch('技术演示')
  })
})
