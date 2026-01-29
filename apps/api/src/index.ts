import "dotenv/config";
import { generateTweet } from "./modules/tweet/generator";
import { scheduleTweets } from "./modules/scheduler/queue";
import { replyToMentions } from "./modules/reply/mentions";

async function bootstrap() {
  try {
    await generateTweet();
  } catch (e) {
    console.error("Immediate tweet error:", e);
  }

  await scheduleTweets();

  setInterval(
    async () => {
      try {
        await replyToMentions();
      } catch (e) {
        console.error("Reply engine error:", e);
      }
    },
    1000 * 60 * 10,
  );

  console.log("AI Twitter bot is live");
}

bootstrap();
