import 'dotenv/config';

export const PROPERTIES = {
    REDIS: {
        KEY: process.env.REDIS_KEY || 'IotDataQueue',
        URL: process.env.REDIS_URL || 'redis://ec2-52-205-253-61.compute-1.amazonaws.com:6379',
        TIME_LIMIT: Number(process.env.REDIS_TIME_LIMIT)   || 60 * 10,
        MAX_QUEUE_SIZE: Number(process.env.REDIS_MAX_QUEUE_SIZE) || 3
    },
    AWS: {
        S3: {
            BUCKET_NAME: process.env.S3_BUCKET_NAME || 'my-default-bucket',
            REGION: process.env.S3_REGION || 'us-east-1'
        }
    }
};