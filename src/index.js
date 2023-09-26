
import redis from 'redis';

export default async ({ host = '127.0.0.1', port = '6379' }) => {
    try {
        const client = redis.createClient({
            socket: {
                host,
                port
            }
        });
        await client.connect();
        await client.ping();
        await client.quit();
        return true;
    }
    catch (error) {
        return false;
    }
};