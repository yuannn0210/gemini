import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";
import readline from "readline";

// Initialize Gemini client with API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Setup terminal input interface to read user prompt from console
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function run() {
  // Ask user to enter a prompt
  rl.question("Enter your prompt: ", async (userPrompt) => {
    try {
      // Get the generative model instance
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      // Generate content from the user input prompt
      const result = await model.generateContent(userPrompt);
      
      // Print the AI-generated response to the console
      console.log("\nAI Response:\n", result.response.text());
    } catch (err) {
      // Log any errors that occur during the generation process
      console.error(err);
    } finally {
      // Close the readline interface after processing
      rl.close();
    }
  });
}

// Run the async function and catch unexpected errors
run().catch(console.error);
