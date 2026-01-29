import { Queue, Worker } from "bullmq";
import { redis } from "../../lib/redis";
import { generateTweet } from "../tweet/generator";

export const tweetQueue = new Queue("tweets", {
  connection: redis,
});

// Worker runs jobs
export const worker = new Worker(
  "tweets",
  async () => {
    console.log("🧠 Generating tweet...");
    await generateTweet();
  },
  { connection: redis },
);

// Scheduler
export async function scheduleTweets() {
  await tweetQueue.add(
    "tweet-job",
    {},
    {
      repeat: { every: 1000 * 60 * 60 * 4 }, // every 4 hours
      removeOnComplete: true,
      removeOnFail: true,
    },
  );

  console.log("⏰ Tweet scheduler started (every 4h)");
}
