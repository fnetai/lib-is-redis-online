# @fnet/is-redis-online

> **New name.** From its next release, this package is published as `@fnet/is-redis-online`. The old name, `@flownet/lib-is-redis-online`, stays on npm (last version 0.1.15) and gets no more updates.

A Flownet node that answers one question: does a Redis server answer at this host and port?

```js
import isRedisOnline from '@fnet/is-redis-online';

await isRedisOnline({ host: '127.0.0.1', port: 6379 }); // true or false
```

It connects, sends `PING`, and closes the connection. It returns `true` when all of that works, and `false` on any error. It never throws. It has no timeout of its own: a server that accepts the connection but never answers makes it wait.

| Input | Default |
|---|---|
| `host` | `127.0.0.1` |
| `port` | `6379` (a number or a string) |

## Build and test

```sh
fnode build
bun test test
```

The test checks the `false` answer on a port where nothing listens. Where `redis-server` is installed, it also starts one on port 8792 and checks the `true` answer.
