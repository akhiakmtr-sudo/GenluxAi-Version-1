import { GoogleGenAI } from "@google/genai";
import type { AspectRatio, VideoResolution } from '../types';

const getAiClient = () => {
    // A new instance is created for each call, using the API key from the environment.
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const ai = getAiClient();
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation failed: No images were returned.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please check the console for details.");
    }
};

export const generateVideo = async (
    prompt?: string, 
    imageBase64?: string, 
    aspectRatio: AspectRatio = '16:9', 
    resolution: VideoResolution = '720p'
): Promise<{ blobUrl: string; blob: Blob }> => {
    try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
             // This check is important for the final fetch call
            throw new Error("API key is not available in the environment.");
        }
        
        const ai = getAiClient();

        const requestPayload: any = {
            model: 'veo-3.1-fast-generate-preview',
            config: {
                numberOfVideos: 1,
                resolution: resolution,
                aspectRatio: aspectRatio,
            }
        };

        if (prompt) {
            requestPayload.prompt = prompt;
        }

        if (imageBase64) {
            requestPayload.image = {
                imageBytes: imageBase64,
                mimeType: 'image/jpeg', // Assuming jpeg, adjust if needed
            };
        }

        let operation = await ai.models.generateVideos(requestPayload);

        // Polling for the result
        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds between polls
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            throw new Error("Video generation completed, but no download link was found.");
        }

        const videoResponse = await fetch(`${downloadLink}&key=${apiKey}`);
        if (!videoResponse.ok) {
            const errorBody = await videoResponse.text();
            console.error("Video download failed with status:", videoResponse.status, "and body:", errorBody);
            if (errorBody.includes("Requested entity was not found")) {
                 throw new Error("Video generation failed. This can sometimes happen with an invalid API key. Please ensure your project API key is correctly configured.");
            }
            throw new Error(`Failed to download video: ${videoResponse.statusText}`);
        }

        const videoBlob = await videoResponse.blob();
        return {
            blobUrl: URL.createObjectURL(videoBlob),
            blob: videoBlob
        };

    } catch (error) {
        console.error("Error generating video:", error);
        if(error instanceof Error && error.message.includes("API key not valid")){
            throw new Error("Your API key is not valid. Please check your project configuration. Original error: " + error.message);
        }
        throw new Error(error instanceof Error ? error.message : "An unknown error occurred during video generation.");
    }
};