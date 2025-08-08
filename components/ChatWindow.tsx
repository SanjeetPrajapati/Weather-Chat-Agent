// components/ChatWindow.tsx
'use client';

import { useRef, useEffect } from 'react';
import { Message } from '@/types';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (content: string) => void;
  onClearChat?: () => void;
}

export default function ChatWindow({ messages, isLoading, error, onSendMessage, onClearChat }: ChatWindowProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (!isLoading) { inputRef.current?.focus(); } }, [isLoading]);

  const handleSendMessage = async (content: string) => {
    await onSendMessage(content);
    inputRef.current?.focus();
  };

  return (
    <>
      <div className="chatWrapper"> {/* <-- This is now the main container */}
        <div className="chatHeader">
          <h2>Chat</h2>
          {onClearChat && (
            <button className="clearChatButton" onClick={onClearChat}>
              Clear Chat
            </button>
          )}
        </div>
        <main className="main">
          <div className="messageList">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
          {isLoading && <p style={{ textAlign: 'center' }}>Thinking...</p>}
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        </main>
        <ChatInput ref={inputRef} onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
      <style jsx>{`
        .chatWrapper {
          display: flex;
          flex-direction: column;
          height: 100vh; /* <-- The full screen height is on this container now */
          background-color: var(--background-primary);
        }
        .chatHeader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 1rem;
          border-bottom: 1px solid var(--border-color);
          background-color: var(--background-secondary);
          color: var(--text-primary);
        }
        .clearChatButton {
          background-color: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          cursor: pointer;
          font-size: 0.8rem;
        }
        .main {
          flex-grow: 1; /* <-- This makes the main section fill the remaining space */
          padding: 1rem;
          overflow-y: auto;
        }
        .messageList {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-width: 800px;
          margin: 0 auto;
        }
      `}</style>
    </>
  );
}