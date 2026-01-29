import { twitter } from "../x/client";
import { generateAI } from "../ai/ollama";
import { safe } from "../safety/filter";

const USER_ID = process.env.TWITTER_USER_ID!;

export async function replyToMentions() {
  const mentions = await twitter.v2.userMentionTimeline(USER_ID, {
    max_results: 10,
  });

  for (const tweet of mentions.data?.data || []) {
    const reply = await generateAI(
      `Reply intelligently and politely:\n\n${tweet.text}`,
    );

    if (!safe(reply)) continue;

    await twitter.v2.reply(reply, tweet.id);

    console.log("💬 Replied:", reply);
  }
}
