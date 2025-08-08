// hooks/useWeatherAgent.ts
import { useState } from 'react';
import { Message } from '@/types';
import { fetchWeatherStream } from '@/lib/api';

// Defines the structure for a single chat thread
interface Thread {
  id: string;
  title: string;
  messages: Message[];
}

// Creates the initial welcome message for any new chat
const createWelcomeMessage = (): Message => ({
  id: Date.now(),
  role: 'agent',
  content: "Hello! Ask me about the weather.",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
});

export function useWeatherAgent() {
  const [threads, setThreads] = useState<Record<string, Thread>>({});
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startNewChat = () => {
    const newThreadId = `thread-${Date.now()}`;
    const newThread: Thread = {
      id: newThreadId,
      title: 'New Chat',
      messages: [createWelcomeMessage()],
    };
    setThreads(prev => ({ ...prev, [newThreadId]: newThread }));
    setActiveThreadId(newThreadId);
  };

  const sendMessage = async (content: string) => {
    if (!activeThreadId || !content.trim()) return;

    setIsLoading(true);
    setError(null);

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const currentThread = threads[activeThreadId];
    const newTitle = currentThread.messages.length === 1 ? content.substring(0, 25) + '...' : currentThread.title;

    setThreads(prev => ({
      ...prev,
      [activeThreadId]: {
        ...prev[activeThreadId],
        title: newTitle,
        messages: [...prev[activeThreadId].messages, userMessage],
      },
    }));

    const agentPlaceholder: Message = { id: Date.now() + 1, role: 'agent', content: '', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setThreads(prev => ({
      ...prev,
      [activeThreadId]: { ...prev[activeThreadId], messages: [...prev[activeThreadId].messages, agentPlaceholder] },
    }));

    await fetchWeatherStream({
      message: content,
      threadId: activeThreadId,
      // --- THIS IS THE CORRECTED LOGIC ---
      onData: (chunk) => {
        setThreads(prev => {
          const prevThread = prev[activeThreadId];
          if (!prevThread) return prev;

          // Create a new messages array
          const newMessages = prevThread.messages.map((msg, index) => {
            // If it's the last message, create a new object with the updated content
            if (index === prevThread.messages.length - 1) {
              return { ...msg, content: msg.content + chunk };
            }
            return msg; // Otherwise, return the message as is
          });
          
          // Return the new, immutable state
          return {
            ...prev,
            [activeThreadId]: {
              ...prevThread,
              messages: newMessages,
            },
          };
        });
      },
      onComplete: () => setIsLoading(false),
      onError: (err) => {
        setError(err.message);
        setIsLoading(false);
        setThreads(prev => {
          if (prev[activeThreadId]) {
            return { ...prev, [activeThreadId]: { ...prev[activeThreadId], messages: prev[activeThreadId].messages.slice(0, -1) } };
          }
          return prev;
        });
      },
    });
  };
  
  const clearChat = () => {
    if (!activeThreadId) return;
    setThreads(prev => ({ ...prev, [activeThreadId]: { ...prev[activeThreadId], messages: [createWelcomeMessage()] } }));
  };
  
  const activeThreadMessages = activeThreadId ? threads[activeThreadId]?.messages : [];
  
  return { threads, activeThreadId, activeThreadMessages, isLoading, error, sendMessage, startNewChat, setActiveThreadId, clearChat };
}