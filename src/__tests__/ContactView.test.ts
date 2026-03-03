import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ContactView from '../views/ContactView.vue'

describe('ContactView.vue', () => {
  it('renders correctly with all form fields', () => {
    const wrapper = mount(ContactView)
    
    expect(wrapper.find('h1').text()).toBe('Contact Us')
    expect(wrapper.find('#name').exists()).toBe(true)
    expect(wrapper.find('#email').exists()).toBe(true)
    expect(wrapper.find('#message').exists()).toBe(true)
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('shows validation errors for empty fields', async () => {
    const wrapper = mount(ContactView)
    
    await wrapper.find('form').trigger('submit.prevent')
    
    expect(wrapper.find('.error-text').exists()).toBe(true)
    expect(wrapper.text()).toContain('Name is required')
    expect(wrapper.text()).toContain('Email is required')
    expect(wrapper.text()).toContain('Message is required')
  })

  it('shows error for invalid email format', async () => {
    const wrapper = mount(ContactView)
    
    await wrapper.find('#name').setValue('John Doe')
    await wrapper.find('#email').setValue('invalid-email')
    await wrapper.find('#message').setValue('Hello world')
    
    await wrapper.find('form').trigger('submit.prevent')
    
    expect(wrapper.text()).toContain('Invalid email format')
  })

  it('shows success message on valid submission', async () => {
    const wrapper = mount(ContactView)
    
    await wrapper.find('#name').setValue('John Doe')
    await wrapper.find('#email').setValue('john@example.com')
    await wrapper.find('#message').setValue('This is a test message')
    
    await wrapper.find('form').trigger('submit.prevent')
    
    expect(wrapper.find('.success-message').exists()).toBe(true)
    expect(wrapper.text()).toContain('Thank you for your message!')
    expect(wrapper.find('form').exists()).toBe(false)
  })
})
