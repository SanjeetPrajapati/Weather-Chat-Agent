// lib/api.ts
import { Message } from '@/types';

// The updated and correct URL from the curl command email
const API_URL = 'https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream';

interface FetchWeatherStreamParams {
  message: string;
  threadId: string;
  onData: (chunk: string) => void;
  onComplete: () => void;
  onError: (error: Error) => void;
}

export async function fetchWeatherStream({
  message,
  threadId,
  onData,
  onComplete,
  onError,
}: FetchWeatherStreamParams) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      // Headers updated to match the PDF specification exactly
      headers: {
        'Accept': '*/*',
        'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
        'Connection': 'keep-alive',
        'Content-Type': 'application/json',
        'x-mastra-dev-playground': 'true',
      },
      // Body structure aligned with the PDF/curl command
      body: JSON.stringify({
        messages: [{ role: 'user', content: message }],
        runId: "weatherAgent",
        maxRetries: 2,
        maxSteps: 5,
        temperature: 0.5,
        topP: 1,
        runtimeContext: {},
        threadId: threadId,
        resourceId: "weatherAgent"
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "An API error occurred");
    }

    if (!response.body) {
      throw new Error("The response from the API is missing a body.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    // Loop with parsing logic to handle API stream data
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('0:')) {
          try {
            const jsonPart = line.substring(2);
            const content = JSON.parse(jsonPart);
            onData(content);
          } catch (e) {
            console.warn("Could not parse stream chunk:", line);
          }
        }
      }
    }

    onComplete();
  } catch (error) {
    onError(error instanceof Error ? error : new Error('An unknown error occurred'));
  }
}