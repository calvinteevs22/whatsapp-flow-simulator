import type { Message } from '../types';

export function formatTime(date?: Date): string {
  return (date || new Date()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function getMessagePreview(msg: Message): string {
  if (msg.type === 'image') return '📷 Photo';
  if (msg.type === 'video') return '🎥 Video';
  if (msg.type === 'document') return '📄 Document';
  return msg.content.length > 60 ? msg.content.substring(0, 60) + '...' : msg.content;
}

export function parseWhatsAppFormatting(text: string): string {
  return text
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
    .replace(/_(.*?)_/g, '<em>$1</em>')
    .replace(/~(.*?)~/g, '<del>$1</del>')
    .replace(/```(.*?)```/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');
}
