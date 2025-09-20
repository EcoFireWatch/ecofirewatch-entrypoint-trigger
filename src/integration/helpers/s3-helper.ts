import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { PROPERTIES } from '../../application/config/properties';

export class S3Helper {
    constructor(
        private readonly s3Client = new S3Client({ region: PROPERTIES.AWS.S3.REGION})
    ){}

    async upload(key: string, body: Buffer | Uint8Array | Blob | string): Promise<any> {
        console.log({event: "S3Helper.upload", detail: "Process Started"});
        const s3Response = await this.s3Client.send(new PutObjectCommand({
            Bucket: PROPERTIES.AWS.S3.BUCKET_NAME,
            Key: key,
            Body: body
        }))

        console.log({event: "S3Helper.upload", detail: "Process Finished", s3Response});
        return s3Response
    }
}