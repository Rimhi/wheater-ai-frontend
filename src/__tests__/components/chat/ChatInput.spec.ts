import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ChatInput from '@/components/chat/ChatInput.vue'

describe('ChatInput.vue', () => {
  it('emite el evento send cuando se envía un mensaje', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')
    
    // Simula escribir un mensaje
    await textarea.setValue('Hola, ¿cómo está el clima?')
    
    // Simula hacer clic en el botón de enviar
    await button.trigger('click')
    
    // Verifica que se haya emitido el evento send con el mensaje correcto
    expect(wrapper.emitted('send')).toBeTruthy()
    expect(wrapper.emitted('send')?.[0]).toEqual(['Hola, ¿cómo está el clima?'])
  })
  
  it('no emite el evento send cuando el mensaje está vacío', async () => {
    const wrapper = mount(ChatInput)
    const button = wrapper.find('button')
    
    // Simula hacer clic en el botón de enviar sin escribir un mensaje
    await button.trigger('click')
    
    // Verifica que no se haya emitido el evento send
    expect(wrapper.emitted('send')).toBeFalsy()
  })
  
  it('limpia el campo de texto después de enviar un mensaje', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')
    
    // Simula escribir un mensaje
    await textarea.setValue('Hola, ¿cómo está el clima?')
    
    // Simula hacer clic en el botón de enviar
    await button.trigger('click')
    
    // Verifica que el campo de texto esté vacío después de enviar
    expect((textarea.element as HTMLTextAreaElement).value).toBe('')
  })
  
  it('envía el mensaje al presionar Enter sin Shift', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    
    // Simula escribir un mensaje
    await textarea.setValue('Hola, ¿cómo está el clima?')
    
    // Simula presionar Enter sin Shift
    await textarea.trigger('keydown', { key: 'Enter', shiftKey: false })
    
    // Verifica que se haya emitido el evento send
    expect(wrapper.emitted('send')).toBeTruthy()
  })
  
  it('no envía el mensaje al presionar Enter con Shift', async () => {
    const wrapper = mount(ChatInput)
    const textarea = wrapper.find('textarea')
    
    // Simula escribir un mensaje
    await textarea.setValue('Hola, ¿cómo está el clima?')
    
    // Simula presionar Enter con Shift
    await textarea.trigger('keydown', { key: 'Enter', shiftKey: true })
    
    // Verifica que no se haya emitido el evento send
    expect(wrapper.emitted('send')).toBeFalsy()
  })
})