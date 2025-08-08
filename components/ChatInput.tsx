// components/ChatInput.tsx
import { useState, KeyboardEvent, forwardRef } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput = forwardRef<HTMLInputElement, ChatInputProps>(
  ({ onSendMessage, isLoading }, ref) => {
    const [input, setInput] = useState('');
    const handleSend = () => { if (input.trim() && !isLoading) { onSendMessage(input); setInput(''); } };
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => { if (event.key === 'Enter') { handleSend(); } };

    return (
      <>
        <div className="inputAreaWrapper">
          <div className="inputArea">
            <input
              ref={ref}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="textInput"
              disabled={isLoading}
              aria-label="Chat message input"
            />
            <button 
              onClick={handleSend} 
              disabled={isLoading} 
              className="sendButton"
              aria-label="Send message"
            >
              {/* Upward Arrow Icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5L12 19M12 5L6 11M12 5L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <style jsx>{`
          .inputAreaWrapper {
            padding: 1rem 2rem;
            width: 100%;
            max-width: 800px;
            margin: 0 auto;
            background-color: var(--background-primary);
          }
          .inputArea {
            position: relative;
            display: flex;
            align-items: center;
          }
          .textInput {
            width: 100%;          
            padding: 1rem;
            padding-right: 3.5rem; /* Make space for the button */
            border: 1px solid var(--border-color);
            border-radius: 0.75rem; /* <-- Added rounded corners */
            box-shadow: 0 0 15px rgba(0,0,0,0.07);
          }
          .textInput:focus {
            outline: none;
            border-color: #9d9d9d;
          }
          .sendButton {
            position: absolute;
            right: 0.5rem;
            width: 32px; /* <-- Set width */
            height: 32px; /* <-- Set height */
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #171717; /* <-- Dark background color */
            color: white; /* <-- White arrow color */
            border: none;
            border-radius: 0.5rem; /* <-- Rounded corners for the button */
            cursor: pointer;
          }
          .sendButton:hover {
            opacity: 0.8;
          }
          .sendButton:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        `}</style>
      </>
    );
  }
);
ChatInput.displayName = 'ChatInput';
export default ChatInput;