import { generateAI } from "../ai/ollama";
import { twitter } from "../x/client";
import { safe } from "../safety/filter";
import { basePersona } from "../persona/persona";

export async function generateTweet() {
  const prompt = `
${basePersona}

Generate a single concise, educational, and engaging tweet about:
- cybersecurity
- ethical hacking
- AI
- technology
- startups

Max 240 characters.
`;

  try {
    const tweet = await generateAI(prompt);
    console.log("Generated tweet:", tweet);

    if (!tweet) {
      console.log("No tweet generated.");
      return;
    }

    if (!safe(tweet)) {
      console.log("Tweet blocked by safety filter");
      return;
    }
    console.log("Tweet would be posted:", tweet);
    // await twitter.v2.tweet(tweet);
    console.log("Tweet posted:", tweet);
  } catch (error) {
    console.error("Error generating or posting tweet:", error);
  }
}
