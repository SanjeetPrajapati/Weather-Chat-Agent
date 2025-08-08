// components/MessageBubble.tsx
import { Message } from '@/types';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <>
      <div className={`messageContainer ${isUser ? 'user' : 'agent'}`}>
        <div className={`bubble ${isUser ? 'bubbleUser' : 'bubbleAgent'}`}>
          <p className="content">{message.content}</p>
          <p className="timestamp">{message.timestamp}</p>
        </div>
      </div>
      <style jsx>{`
        .messageContainer {
          display: flex;
          width: 100%;
        }
        .user {
          justify-content: flex-end; /* Pushes user message to the right */
        }
        .agent {
          justify-content: flex-start; /* Keeps agent message on the left */
        }
        .bubble {
          max-width: 70%;
          border-radius: 0.5rem;
          padding: 0.5rem 1rem;
          word-wrap: break-word;
        }
        .bubbleUser {
          background-color: #f5f5f5; /* This is the only line that changed */
          color: var(--accent-text-color);
        }
        .bubbleAgent {
          background-color: var(--bubble-agent-background);
          color: var(--text-primary);
        }
        .content {
          margin: 0;
        }
        .timestamp {
          font-size: 0.75rem;
          margin-top: 0.25rem;
          text-align: right;
          opacity: 0.75;
          margin: 0;
        }
      `}</style>
    </>
  );
}