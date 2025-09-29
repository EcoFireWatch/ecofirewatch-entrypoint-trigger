import { ProcessUseCase } from "../../domain/usecases/process-use-case";
import { RedisHelper } from "../../integration/helpers/redis-helper";
import { S3Helper } from "../../integration/helpers/s3-helper";
import { FileControlService } from "../../integration/services/file-control-service";
import { InternalQueueService } from "../../integration/services/internal-queue-service";

export class ApplicationInjection {

    get redisHelper() {
        return new RedisHelper()
    }

    get S3Helper() {
        return new S3Helper()
    }

    get internalQueueService() {
        return new InternalQueueService(
            this.redisHelper
        )
    }

    get fileControlService() {
        return new FileControlService(
            this.S3Helper
        )
    }

    get processUseCase() {
        return new ProcessUseCase(
            this.internalQueueService,
            this.fileControlService
        )
    }
}