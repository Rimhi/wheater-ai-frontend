import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ChatInput from '@/components/chat/ChatInput.vue'

describe('ChatInput.vue', () => {
  it('emite el evento send cuando se envía un mensaje', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')

    await textarea.setValue('Hola, ¿cómo está el clima?')

    await button.trigger('click')

    expect(wrapper.emitted('send')).toBeTruthy()
    expect(wrapper.emitted('send')?.[0]).toEqual(['Hola, ¿cómo está el clima?'])
  })

  it('no emite el evento send cuando el mensaje está vacío', async () => {
    const wrapper = mount(ChatInput)
    const button = wrapper.find('button')

    await button.trigger('click')

    expect(wrapper.emitted('send')).toBeFalsy()
  })

  it('limpia el campo de texto después de enviar un mensaje', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')

    await textarea.setValue('Hola, ¿cómo está el clima?')

    await button.trigger('click')

    expect((textarea.element as HTMLTextAreaElement).value).toBe('')
  })

  it('envía el mensaje al presionar Enter sin Shift', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')

    await textarea.setValue('Hola, ¿cómo está el clima?')

    await textarea.trigger('keydown', { key: 'Enter', shiftKey: false })

    expect(wrapper.emitted('send')).toBeTruthy()
  })

  it('no envía el mensaje al presionar Enter con Shift', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')

    await textarea.setValue('Hola, ¿cómo está el clima?')

    await textarea.trigger('keydown', { key: 'Enter', shiftKey: true })

    expect(wrapper.emitted('send')).toBeFalsy()
  })
})
