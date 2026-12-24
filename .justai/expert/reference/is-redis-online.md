---
tags:
  - is-redis-online
  - reference
  - redis
  - node

summary: |
  The reference for `@fnet/is-redis-online`: a Flownet node that connects to a Redis server,
  sends PING, closes, and returns true; on any error it returns false and never throws. Covers
  the input (host, port), what it returns, who composes it (@fnet/node-express picks a
  RedisStore or a MemoryStore with it), how to build and test it, and the npm name: the old
  @flownet/lib-is-redis-online stays on npm and gets no updates.

queries:
  # Questions
  - "How does @fnet/node-express decide between Redis and MemoryStore?"
  - "Does is-redis-online throw when Redis is down?"
  - "What are the default host and port of is-redis-online?"
  - "Should I use @flownet/lib-is-redis-online or @fnet/is-redis-online?"
  - "How do I test is-redis-online without Redis?"

  # Noun/keyword phrases
  - "isRedisOnline host port"
  - "redis PING check node"

  # Imperative/task forms
  - "Fall back to a memory store when Redis is offline"
---

# `@fnet/is-redis-online`

## What it is for

Some programs can use Redis but can also work without it. Before they set Redis up, they ask
this node whether a server answers. The node answers with a boolean. The caller then chooses
Redis or its fallback. The question and the answer are all the node does, so any flow or
program can use it the same way.

## Input

| Field | Default | |
|---|---|---|
| `host` | `127.0.0.1` | the Redis host |
| `port` | `6379` | the Redis port, a number or a string |

There is no password, database or TLS option. The check is for a plain Redis on a host and
port.

## What it returns

```js
import isRedisOnline from '@fnet/is-redis-online';

await isRedisOnline({ host: '127.0.0.1', port: 6379 }); // true or false
```

- `true`: it connected, `PING` was answered, and the connection was closed.
- `false`: any of those failed. A refused connection, or a server that answers with something
  that is not Redis, gives `false` at once. The error itself is not returned.

It does not throw. It opens its own connection and closes it; it does not hand a client back.

## Who composes it

- **`@fnet/node-express`** (`fnetai/node-express`, `src/useSession.js`): before it sets up
  sessions it asks this node with `REDIS_HOST`/`REDIS_PORT` (or its `redis_host`/`redis_port`
  arguments). With `true` it uses a `RedisStore` (`connect-redis`); with `false` it warns and
  uses express-session's `MemoryStore`.
- **The Flownet CLI** lists `@flownet/lib-is-redis-online` among its `dependencies` in
  `package.json`, but no file under `src/` imports it today.

## The npm name

The node was published as `@flownet/lib-is-redis-online` (last version 0.1.15). From its
next release it is published as `@fnet/is-redis-online`. The old name stays on npm and gets
no more updates. Code that imports the old name keeps working with 0.1.15; move to the new
name to get new versions.

The deploy target (`fnet/targets.yaml`, `npm-publish`) carries the version on: the first
`@fnet/is-redis-online` release is 0.1.16.

## Build, test and run

```sh
fnode build          # builds .workspace/bun/dist (esm and cjs)
bun test test        # test/is-redis-online.test.js
```

- The test asks port 1 on the loopback, where nothing listens, and expects `false` at once.
- Where `redis-server` is installed, it also starts one on port 8792 and expects `true` (with
  the port as a number and as a string). On a runner without `redis-server` that test is
  skipped.

The build picks the Redis client: `redis` at the newest major, `^6.4` today (0.1.15 was built
with `^4.7`). `connect`, `ping` and `quit` behave the same in both.

The runtime is node (no `runtime:` in `fnode.yml`); a move to bun is step 2 of fnetai/cli#196.

## Limits

- **No timeout of its own.** A server that accepts the connection but never answers makes
  the call wait (seen waiting more than 15 s). A caller that cannot wait should race it
  against a timer.
- **One check, one connection.** It does not keep the connection for the caller, who connects
  again (as `@fnet/node-express` does).
