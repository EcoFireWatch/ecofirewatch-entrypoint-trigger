import { FileControlService } from "../../integration/services/file-control-service";
import type { InternalQueueService } from "../../integration/services/internal-queue-service";
import type { IotEvent } from "../interfaces/IotEvent";

export class ProcessUseCase {
    constructor(
        private readonly internalQueueService: InternalQueueService,
        private readonly fileControlService: FileControlService
    ){}

    async execute(data: IotEvent): Promise<any> {
        try {
            console.log({event: "ProcessUseCase.execute", detail: "Process Started", data});
            const shouldSendFile = await this.internalQueueService.send(data);

            if(shouldSendFile) {
                const events: IotEvent[] =
                    await this.internalQueueService.getAll();

                await this.fileControlService.uploadFile(events);
            }

            console.log({event: "ProcessUseCase.execute", detail: "Process Finished", data});

            return {
                status: 200,
                message: "Event Send",
                data
            }
        }
        catch (error) {
            console.log({
                event: "ProcessUseCase.execute",
                detail: "Process Finished",
                error
            });

            return {
                status: 500,
                message: "Fail to send event",
                error
            }
        }
    }
}