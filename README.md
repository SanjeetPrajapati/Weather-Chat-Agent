# Frontend Assignment: Weather Chat Agent

This project is a chat application built with Next.js and React that interacts with a mock weather agent. It features a responsive UI, state management using React hooks, and a multi-threaded chat history.

## Features

-   **Multi-Threaded Chat:** Users can start and switch between multiple chat sessions.
-   **Streaming Responses:** The agent's responses are displayed as they are streamed.
-   **User-Friendly Interface:** The UI is designed for intuitive use with a clear layout.
-   **Clear Chat Functionality:** Users can clear the messages within the active chat thread.

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone [your-repo-url]
    cd [your-repo-folder]
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

-   `app/page.tsx`: The main application page that manages state and renders the primary components.
-   `components/ChatWindow.tsx`: The chat interface for displaying messages and the input field.
-   `components/MessageBubble.tsx`: A reusable component for rendering a single chat message.
-   `components/ThreadSidebar.tsx`: A sidebar for managing different chat threads.
-   `components/ChatInput.tsx`: The input field for sending messages.
-   `hooks/useWeatherAgent.ts`: A custom hook for managing chat state, API calls, and chat history.
-   `types.ts`: TypeScript type definitions for the project's data structures.
-   `lib/api.ts`: A library for handling API calls to the weather agent.

## Optional Deliverables

-   **Live Demo:** Not provided.
-   **Video Walkthrough:** Not provided.