export interface Message {
  id: number
  chat_id: number
  content: string
  is_user: 0 | 1
  created_at: string
  updated_at: string
}

export interface Chat {
  id: number
  title: string
  created_at: string
  updated_at: string
  messages?: Message[]
}

export interface SendMessageRequest {
  message: string
}

export interface SendMessageResponse {
  reply: string
}
