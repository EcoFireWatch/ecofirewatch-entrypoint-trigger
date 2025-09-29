import 'dotenv/config'

export const PROPERTIES = {
    REDIS: {
        KEY: process.env.REDIS_KEY!,
        URL: process.env.REDIS_URL,
        TIME_LIMIT: Number(process.env.REDIS_TIME_LIMIT),
        MAX_QUEUE_SIZE: Number(process.env.REDIS_MAX_QUEUE_SIZE)
    },
    AWS: {
        S3: {
            BUCKET_NAME: process.env.S3_BUCKET_NAME,
            REGION: process.env.S3_REGION
        }
    }
};