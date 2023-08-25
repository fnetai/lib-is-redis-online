
import redis from 'redis';

export default ({ host = '127.0.0.1', port = 6379 }) => {
    return new Promise((resolve) => {
        const client = redis.createClient({
            host,
            port
        });

        // Event triggered when successfully connected to Redis
        client.on('connect', () => {
            client.ping((err, result) => {
                client.quit();

                if (err) {
                    console.error('Error occurred while pinging Redis:', err);
                    resolve(false);
                } else if (result !== 'PONG') {
                    console.error('Unexpected response from Redis:', result);
                    resolve(false);
                } else {
                    resolve(true); // If the server responds with "PONG", then it's online
                }
            });
        });

        // Event triggered when there's an error connecting to Redis
        client.on('error', (err) => {
            console.error('Error occurred while connecting to Redis:', err);
            client.quit();
            resolve(false); // If there's an error connecting, consider it as offline
        });
    });
};