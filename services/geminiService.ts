import { GoogleGenAI } from "@google/genai";

// This check is to prevent client-side crashes if the API key is not set.
// In a real application, this would be handled by a secure backend or environment management.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const codeGenerationModel = 'gemini-2.5-flash';
const imageGenerationModel = 'imagen-4.0-generate-001';

const extractCode = (text: string): string => {
    const match = text.match(/```(?:tsx|typescript|javascript)\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
        return match[1].trim();
    }
    if (text.trim().startsWith('<')) {
        return text.trim();
    }
    return text;
};


export const generateApp = async (prompt: string): Promise<{ code: string; imageUrl: string }> => {
    try {
        const codeSystemInstruction = `You are a world-class senior frontend engineer specializing in React, TypeScript, and Tailwind CSS.
Your primary task is to generate a single, complete, self-contained, and production-ready React component file (TSX).
The component should be smart, feature-rich, and adhere to the user's prompt precisely.
Follow these rules:
1. Use modern React hooks (useState, useEffect, useCallback, etc.). Do not use class components.
2. Ensure the code is accessible (use ARIA attributes and semantic HTML where appropriate).
3. Add JSDoc comments to explain props and complex logic.
4. After the code block, on a new line, add "IMAGE_PROMPT:" followed by a DALL-E 3 / Midjourney style prompt that visually describes the generated UI. This prompt should be detailed, focusing on aesthetics, layout, colors, and components. Example: "IMAGE_PROMPT: A sleek, modern login form UI for a dark-mode dashboard. Features include fields for username and password with a vibrant blue submit button. Clean, minimalist design with soft shadows."
5. Only output the raw TSX code inside a single markdown block, followed by the image prompt. Do not include any other explanation or surrounding text.`;

        const codeResponse = await ai.models.generateContent({
            model: codeGenerationModel,
            contents: [{ parts: [{ text: `Generate a React component for this prompt: "${prompt}"` }] }],
            config: {
                systemInstruction: codeSystemInstruction,
                temperature: 0.1,
            },
        });

        const responseText = codeResponse.text;
        
        if (!responseText) {
            throw new Error("AI response was empty.");
        }

        const parts = responseText.split('IMAGE_PROMPT:');
        const generatedCode = extractCode(parts[0]);
        const imagePrompt = parts.length > 1 ? parts[1].trim() : `A UI for: ${prompt}`;

        if (!generatedCode) {
            throw new Error("Failed to extract code from the AI response.");
        }

        const imageResponse = await ai.models.generateImages({
            model: imageGenerationModel,
            prompt: `Generate a high-fidelity, visually appealing UI mockup based on the following description. The style should be modern, clean, and professional. Description: ${imagePrompt}`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9'
            },
        });
        
        const base64ImageBytes = imageResponse.generatedImages[0]?.image?.imageBytes;
        if (!base64ImageBytes) {
            throw new Error("Failed to generate image preview.");
        }
        
        const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

        return { code: generatedCode, imageUrl };

    } catch (error) {
        console.error("Error generating application:", error);
        if (error instanceof Error && error.message.includes('API key not valid')) {
            throw new Error("Invalid API Key. Please ensure your Google AI API key is configured correctly.");
        }
        throw new Error("An error occurred while communicating with the AI. Please check the console for details.");
    }
};
