import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ContactView from '../views/ContactView.vue'

describe('ContactView.vue', () => {
  it('renders correctly with initial fields', () => {
    const wrapper = mount(ContactView)
    expect(wrapper.find('h2').text()).toBe('Contact Us')
    expect(wrapper.find('#name').exists()).toBe(true)
    expect(wrapper.find('#email').exists()).toBe(true)
    expect(wrapper.find('#message').exists()).toBe(true)
  })

  it('shows validation errors when submitting empty form', async () => {
    const wrapper = mount(ContactView)
    await wrapper.find('form').trigger('submit.prevent')

    const errorTexts = wrapper.findAll('.error-text')
    expect(errorTexts.length).toBe(3)
    expect(errorTexts[0]?.text()).toBe('Name is required')
    expect(errorTexts[1]?.text()).toBe('Email is required')
    expect(errorTexts[2]?.text()).toBe('Message is required')
  })

  it('shows error for invalid email format', async () => {
    const wrapper = mount(ContactView)
    await wrapper.find('#name').setValue('John Doe')
    await wrapper.find('#email').setValue('invalid-email')
    await wrapper.find('#message').setValue('Hello')
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.find('.error-text').text()).toBe('Invalid email format')
  })

  it('submits successfully when all fields are valid', async () => {
    const wrapper = mount(ContactView)
    await wrapper.find('#name').setValue('John Doe')
    await wrapper.find('#email').setValue('john@example.com')
    await wrapper.find('#message').setValue('This is a test message')
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.find('.success-message').exists()).toBe(true)
    expect(wrapper.find('.success-message').text()).toContain('Your message has been sent successfully')
  })

  it('resets the form when Reset button is clicked', async () => {
    const wrapper = mount(ContactView)
    await wrapper.find('#name').setValue('John Doe')
    await wrapper.find('.secondary-btn').trigger('click')
    
    expect((wrapper.find('#name').element as HTMLInputElement).value).toBe('')
  })
})
