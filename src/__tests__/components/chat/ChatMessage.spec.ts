import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ChatMessage from '@/components/chat/ChatMessage.vue'

describe('ChatMessage.vue', () => {
  it('renderiza correctamente un mensaje de usuario', () => {
    const message = {
      id: 1,
      chat_id: 1,
      content: 'Hola, ¿cómo está el clima hoy?',
      is_user: 1,
      created_at: '2023-10-25T12:00:00Z',
      updated_at: '2023-10-25T12:00:00Z'
    }
    
    const wrapper = mount(ChatMessage, {
      props: { message }
    })
    
    // Verifica que el mensaje tenga la clase correcta para mensajes de usuario
    expect(wrapper.classes()).toContain('message')
    expect(wrapper.classes()).toContain('justify-end')
    
    // Verifica que el contenido del mensaje sea correcto
    expect(wrapper.text()).toContain('Hola, ¿cómo está el clima hoy?')
    
    // Verifica que el ID del mensaje sea correcto
    expect(wrapper.attributes('id')).toBe(`message-${message.id}`)
  })
  
  it('renderiza correctamente un mensaje del asistente', () => {
    const message = {
      id: 2,
      chat_id: 1,
      content: 'El clima está soleado hoy.',
      is_user: 0,
      created_at: '2023-10-25T12:01:00Z',
      updated_at: '2023-10-25T12:01:00Z'
    }
    
    const wrapper = mount(ChatMessage, {
      props: { message }
    })
    
    // Verifica que el mensaje tenga la clase correcta para mensajes del asistente
    expect(wrapper.classes()).toContain('message')
    expect(wrapper.classes()).toContain('justify-start')
    
    // Verifica que el contenido del mensaje sea correcto
    expect(wrapper.text()).toContain('El clima está soleado hoy.')
  })
})