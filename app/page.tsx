// app/page.tsx
'use client';

import { useEffect } from 'react';
import ChatWindow from '@/components/ChatWindow';
import ThreadSidebar from '@/components/ThreadSidebar';
import { useWeatherAgent } from '@/hooks/useWeatherAgent';

export default function Home() {
  const {
    threads,
    activeThreadId,
    activeThreadMessages,
    isLoading,
    error,
    sendMessage,
    startNewChat,
    setActiveThreadId,
    clearChat
  } = useWeatherAgent();

  // Start a new chat automatically if none exists on page load
  useEffect(() => {
    if (Object.keys(threads).length === 0) {
      startNewChat();
    }
  }, []);

  return (
    <main className="flex h-screen">
      <ThreadSidebar
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={setActiveThreadId}
        onNewChat={startNewChat}
      />
      <div className="flex-grow">
        {activeThreadId ? (
          <ChatWindow
            messages={activeThreadMessages}
            isLoading={isLoading}
            error={error}
            onSendMessage={sendMessage}
            onClearChat={clearChat}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gray-50 dark:bg-gray-900">
            <p className="text-gray-500">Select a chat or start a new one.</p>
          </div>
        )}
      </div>
    </main>
  );
}