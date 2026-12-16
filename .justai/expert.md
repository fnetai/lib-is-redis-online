---
tags:
  - is-redis-online
  - flownet
  - index
  - node
  - redis

summary: |
  The index for `fnetai/lib-is-redis-online` (`@fnet/is-redis-online`, formerly
  `@flownet/lib-is-redis-online`): a Flownet node that answers true or false to "does a Redis
  server answer at this host and port?". `@fnet/node-express` uses it to choose its session
  store.

queries:
  # Questions
  - "What is @fnet/is-redis-online?"
  - "How do I check if Redis is running from a Flownet node?"
  - "What happened to @flownet/lib-is-redis-online?"

  # Noun/keyword phrases
  - "is-redis-online"
  - "redis online check"

  # Imperative/task forms
  - "Check whether a Redis server is reachable before using it"
---

# `@fnet/is-redis-online`

A Flownet node that asks a Redis server for `PING` and answers `true` or `false`. It never
throws. A flow or a program uses it to decide between Redis and a fallback.

| Document | What it answers |
|---|---|
| [reference/is-redis-online.md](expert/reference/is-redis-online.md) | What it answers, the input, who uses it, how to build and test it, and the move from `@flownet/lib-is-redis-online` to `@fnet/is-redis-online`. |

Sources synced with it: `src/` (the node).
