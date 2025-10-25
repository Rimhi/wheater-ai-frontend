import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useChatStore } from '@/stores/chatStore'
import { ChatService } from '@/services/chatService'

// Mock del ChatService
vi.mock('@/services/chatService', () => ({
  ChatService: {
    getChats: vi.fn(),
    getChat: vi.fn(),
    sendMessage: vi.fn(),
    createChat: vi.fn(),
  },
}))

describe('chatStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.resetAllMocks()
  })

  it('carga la lista de chats correctamente', async () => {
    const mockChats = [
      {
        id: 1,
        title: 'Chat 1',
        created_at: '2023-10-25T12:00:00Z',
        updated_at: '2023-10-25T12:00:00Z',
      },
      {
        id: 2,
        title: 'Chat 2',
        created_at: '2023-10-25T13:00:00Z',
        updated_at: '2023-10-25T13:00:00Z',
      },
    ]

    // Configurar el mock para devolver los chats de prueba
    vi.mocked(ChatService.getChats).mockResolvedValue(mockChats)

    const store = useChatStore()
    await store.loadChats()

    // Verificar que se llamó al servicio
    expect(ChatService.getChats).toHaveBeenCalled()

    // Verificar que los chats se cargaron correctamente
    expect(store.chats).toEqual(mockChats)
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
  })

  it('maneja errores al cargar chats', async () => {
    // Configurar el mock para lanzar un error
    vi.mocked(ChatService.getChats).mockRejectedValue(new Error('Error de red'))

    const store = useChatStore()
    await store.loadChats()

    // Verificar que se manejó el error correctamente
    expect(store.error).toBe('Error cargando chats')
    expect(store.loading).toBe(false)
  })

  it('carga un chat específico correctamente', async () => {
    const mockChat = {
      id: 1,
      title: 'Chat 1',
      created_at: '2023-10-25T12:00:00Z',
      updated_at: '2023-10-25T12:00:00Z',
      messages: [
        {
          id: 1,
          chat_id: 1,
          content: 'Hola',
          is_user: 1,
          created_at: '2023-10-25T12:00:00Z',
          updated_at: '2023-10-25T12:00:00Z',
        },
      ],
    }

    // Configurar el mock para devolver el chat de prueba
    vi.mocked(ChatService.getChat).mockResolvedValue(mockChat)

    const store = useChatStore()
    await store.loadChat(1)

    // Verificar que se llamó al servicio con el ID correcto
    expect(ChatService.getChat).toHaveBeenCalledWith(1)

    // Verificar que el chat se cargó correctamente
    expect(store.currentChat).toEqual(mockChat)
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
  })
})
