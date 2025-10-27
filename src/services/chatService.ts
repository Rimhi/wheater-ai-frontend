import type { Chat, SendMessageResponse } from '../types/chat'

const BASE_URL = import.meta.env.VITE_API_URL_CHAT

export class ChatService {
  static async getChats(): Promise<Chat[]> {
    const response = await fetch(`${BASE_URL}/chats`)
    if (!response.ok) {
      throw new Error('Error fetching chats')
    }
    return await response.json()
  }

  static async getChat(chatId: number): Promise<Chat> {
    const response = await fetch(`${BASE_URL}/chats/${chatId}`)
    if (!response.ok) {
      throw new Error('Error fetching chat')
    }
    return await response.json()
  }

  static async sendMessage(chatId: number, message: string): Promise<SendMessageResponse> {
    const response = await fetch(`${BASE_URL}/chats/${chatId}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    })

    if (!response.ok) {
      throw new Error('Error sending message')
    }

    return await response.json()
  }

  static async createChat(title: string): Promise<Chat> {
    const response = await fetch(`${BASE_URL}/chats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title }),
    })

    if (!response.ok) {
      throw new Error('Error creating chat')
    }

    return await response.json()
  }

  static async deleteChat(chatId: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/chats/${chatId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Error deleting chat')
    }
  }
}
