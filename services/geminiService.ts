
import { GoogleGenAI, Type } from "@google/genai";

// Ensure the API key is available, but do not hardcode it.
if (!process.env.API_KEY) {
  // In a real app, this might be handled more gracefully.
  // For this context, we assume the environment variable is set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Generates a fun "vibe check" for a given study location.
 */
export const getVibeCheck = async (locationName: string): Promise<string> => {
  try {
    const prompt = `You are a friendly Augustana College student. Generate a short, fun, and slightly quirky "vibe check" for studying at "${locationName}". Keep it under 50 words and use a friendly, student-focused tone. For example, for the library, you might say "Total focus mode activated! It's so quiet you can hear your brain cells working. Perfect for cramming before that big exam. 🧠✨".`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // For faster responses
        temperature: 0.8,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error getting vibe check:", error);
    return "Oops! The vibe is a mystery right now. Please try again later.";
  }
};

/**
 * Processes a student's suggestion for a new study spot.
 */
export const submitNewSpot = async (spotName: string, spotDescription: string) => {
  try {
    const prompt = `A student at Augustana College suggested a new study spot.
    Spot Name: "${spotName}"
    Description: "${spotDescription}"
    
    Based on this, do two things:
    1. Generate a brief, encouraging confirmation message for the student (e.g., "Awesome suggestion! We'll check out...").
    2. Analyze the description and suggest up to 4 relevant tags from this list: ["Quiet Zone", "Group Study", "Coffee Nearby", "Power Outlets", "Comfy Seating", "Computers Available", "Good Views", "Printing Available"].
    
    Return the response as a JSON object.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            confirmationMessage: {
              type: Type.STRING,
              description: "A brief, encouraging confirmation message for the student."
            },
            suggestedTags: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "A list of relevant tags based on the description."
            }
          },
          propertyOrdering: ["confirmationMessage", "suggestedTags"]
        }
      }
    });
    
    const jsonString = response.text;
    return JSON.parse(jsonString);

  } catch (error) {
    console.error("Error submitting new spot:", error);
    return {
      confirmationMessage: "There was an error submitting your suggestion. Please try again.",
      suggestedTags: [],
    };
  }
};
