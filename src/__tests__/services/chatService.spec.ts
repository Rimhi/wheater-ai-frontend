import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ChatService } from '@/services/chatService'

// Mock de fetch global
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('ChatService', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('getChats obtiene la lista de chats correctamente', async () => {
    const mockChats = [
      { id: 1, title: 'Chat 1', created_at: '2023-10-25T12:00:00Z', updated_at: '2023-10-25T12:00:00Z' }
    ]
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockChats
    })
    
    const result = await ChatService.getChats()
    
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/api/chats')
    expect(result).toEqual(mockChats)
  })

  it('getChat obtiene un chat específico correctamente', async () => {
    const mockChat = {
      id: 1,
      title: 'Chat 1',
      created_at: '2023-10-25T12:00:00Z',
      updated_at: '2023-10-25T12:00:00Z'
    }
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockChat
    })
    
    const result = await ChatService.getChat(1)
    
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/api/chats/1')
    expect(result).toEqual(mockChat)
  })

  it('sendMessage envía un mensaje correctamente', async () => {
    const mockResponse = { reply: 'Respuesta del asistente' }
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    })
    
    const result = await ChatService.sendMessage(1, 'Hola')
    
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/api/chats/1/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: 'Hola' }),
    })
    expect(result).toEqual(mockResponse)
  })
})