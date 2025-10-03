import type { ApiConfig } from '../types';

const extractCode = (text: string): string => {
    const match = text.match(/```(?:tsx|typescript|javascript)\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
        return match[1].trim();
    }
    return text.trim();
};

export const generateAppCode = async (prompt: string, config: ApiConfig): Promise<string> => {
    const systemInstruction = `You are a world-class senior frontend engineer specializing in React, TypeScript, and Tailwind CSS.
Your task is to generate a single, complete, self-contained, and production-ready React component file (TSX).
The component should be smart, feature-rich, and adhere to the user's prompt precisely.
Follow these rules:
1. Use modern React hooks (useState, useEffect, useCallback, etc.). Do not use class components.
2. Ensure the code is accessible (use ARIA attributes and semantic HTML where appropriate).
3. Add JSDoc comments to explain props and complex logic.
4. Structure the code cleanly and readably.
5. Only output the raw TSX code inside a single markdown block. Do not include any explanation, introductory text, or surrounding text.`;

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (config.key) {
        headers['Authorization'] = `Bearer ${config.key}`;
    }

    try {
        const response = await fetch(config.url, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                model: "local-model", // Often ignored by local servers but good practice
                messages: [
                    {
                        role: "system",
                        content: systemInstruction,
                    },
                    {
                        role: "user",
                        content: `Generate a React component based on the following prompt: "${prompt}"`,
                    }
                ],
                stream: false,
                temperature: 0.1,
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`API request failed with status ${response.status}: ${errorBody}`);
        }

        const result = await response.json();

        const content = result.choices?.[0]?.message?.content;
        if (!content) {
            console.error("Invalid response structure from local AI:", result);
            throw new Error("Invalid response structure from local AI model. Check the server logs.");
        }

        return extractCode(content);

    } catch (error) {
        console.error("Error calling local AI model:", error);
        if (error instanceof TypeError) { // Catches network errors
             throw new Error(`Connection failed. Please check the following:\n1. Is the AI server running at ${config.url}?\n2. Have you enabled CORS in your local server's settings (e.g., LM Studio, Ollama)?`);
        }
        throw new Error(error instanceof Error ? error.message : "Failed to generate application code from the local model.");
    }
};