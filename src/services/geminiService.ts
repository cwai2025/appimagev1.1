import { GoogleGenAI, Modality, GenerateContentResponse } from '@google/genai';
import { CameraAngle, GeneratedImage } from '../types';
import { CAMERA_ANGLES } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("Missing API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

const generateImageForAngle = async (
    base64Image: string, 
    mimeType: string, 
    angle: CameraAngle, 
    promptText: string
): Promise<GeneratedImage> => {
    const fullPrompt = `Recreate this image from a new camera angle: ${promptText}. Maintain the original style and subject matter.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          { text: fullPrompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
        const base64Bytes = imagePart.inlineData.data;
        return {
          angle,
          imageUrl: `data:${imagePart.inlineData.mimeType};base64,${base64Bytes}`,
        };
    }
    
    throw new Error(`No se pudo generar la imagen para el ángulo: ${angle}`);
};

export const generateAllAngles = async (imageFile: File, onProgress: (angle: CameraAngle) => void): Promise<GeneratedImage[]> => {
    const base64Image = await fileToBase64(imageFile);
    
    const promises = CAMERA_ANGLES.map(angleInfo => 
        generateImageForAngle(base64Image, imageFile.type, angleInfo.id, angleInfo.prompt)
            .then(result => {
                onProgress(angleInfo.id);
                return result;
            })
    );

    return await Promise.all(promises);
};