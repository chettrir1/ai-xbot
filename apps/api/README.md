# AI X-Bot

An **AI-powered Twitter bot** that generates educational and engaging tweets about technology, cybersecurity, AI, and startups. The bot also replies intelligently to mentions. Built strictly for **learning, testing, and experimentation purposes**, with no commercial usage.

Powered by **Ollama LLaMA**, **Prisma + PostgreSQL**, **Redis + BullMQ**, and **Twitter API v2**.

---

## Features

- Generate concise, educational tweets every 4 hours
- Reply intelligently to mentions every 10 minutes
- Safety filter to block offensive content
- Configurable persona and tweet style
- Ready for extension to other platforms (Facebook, TikTok, LinkedIn)

---

## Requirements

- Node.js / Bun
- Docker (for PostgreSQL, Redis, Ollama LLaMA)
- Twitter Developer account (for API keys)
- `.env` file with credentials

---

## Quick Start

Follow these steps to get the bot running from scratch:

```bash
# 1. Clone repository
git clone https://github.com/yourusername/ai-xbot.git
cd ai-xbot

# 2. Install dependencies
bun install

# 3. Start Docker containers
docker compose up -d

# 4. Generate Prisma client and push schema
bunx prisma generate
bunx prisma db push

# 5. Run the bot
bun run apps/api/src/index.ts
```
