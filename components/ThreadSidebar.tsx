// components/ThreadSidebar.tsx
interface ThreadSidebarProps {
  threads: Record<string, { id: string; title: string }>;
  activeThreadId: string | null;
  onSelectThread: (threadId: string) => void;
  onNewChat: () => void;
}

export default function ThreadSidebar({ threads, activeThreadId, onSelectThread, onNewChat }: ThreadSidebarProps) {
  return (
    <>
      <div className="sidebar">
        <button onClick={onNewChat} className="newChatButton">
          + New Chat
        </button>
        <div className="threadList">
          {Object.values(threads).map(thread => (
            <div
              key={thread.id}
              onClick={() => onSelectThread(thread.id)}
              className={`threadItem ${activeThreadId === thread.id ? 'activeThread' : ''}`}
            >
              <p>{thread.title}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 0.75rem;
          gap: 0.75rem;
          background-color: var(--sidebar-background);
          color: var(--sidebar-text-primary);
        }
        .newChatButton {
          width: 100%;
          padding: 0.75rem;
          background-color: transparent;
          color: var(--sidebar-text-primary);
          border-radius: 0.375rem;
          border: 1px solid #4d4d4d;
          font-weight: 500;
          cursor: pointer;
          text-align: left;
        }
        .newChatButton:hover {
          background-color: var(--sidebar-hover-background);
        }
        .threadList {
          flex-grow: 1;
          overflow-y: auto;
        }
        .threadItem {
          padding: 0.75rem;
          border-radius: 0.375rem;
          cursor: pointer;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .threadItem:hover {
          background-color: var(--sidebar-hover-background);
        }
        .activeThread {
          background-color: var(--sidebar-active-background);
        }
        .threadItem p {
          margin: 0;
        }
      `}</style>
    </>
  );
}