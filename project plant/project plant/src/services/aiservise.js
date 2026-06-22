import { plantDatabase } from '../data/plantdatabase';

/**
 * Simulates an AI image identification request.
 * Replace with actual API call (e.g., Gemini Vision) for production.
 */
export const identifyPlant = async (imageFile) => {
  return new Promise((resolve) => {
    // Simulate network and processing delay
    setTimeout(() => {
      // Pick a random plant from our mock database for the demo
      const randomIndex = Math.floor(Math.random() * plantDatabase.length);
      const matchedPlant = plantDatabase[randomIndex];
      
      resolve({
        success: true,
        confidenceScore: 100,
        plantData: matchedPlant
      });
    }, 2500);
  });
};
