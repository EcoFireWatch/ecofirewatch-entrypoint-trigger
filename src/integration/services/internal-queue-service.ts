import { PROPERTIES } from "../../application/config/properties";
import type { IotEvent } from "../../domain/interfaces/IotEvent";
import type { RedisHelper } from "../helpers/redis-helper";

export class InternalQueueService {

    constructor(
        private readonly RedisHelper: RedisHelper
    ) {
    }

    async send(item: IotEvent) {
        try {
            console.log({event: "InternalQueueService.send", detail: "Process Started", item});
            const [first, response] = await Promise.all([
                this.getFirst(),
                this.RedisHelper.set(PROPERTIES.REDIS.KEY, JSON.stringify(item))
            ]);

            const fileTimeLimit =
                first &&
                new Date(first.insertDate).getTime() + PROPERTIES.REDIS.TIME_LIMIT > new Date().getTime()

            const shouldSend = 
                response >= PROPERTIES.REDIS.MAX_QUEUE_SIZE || fileTimeLimit

            console.log({event: "InternalQueueService.send", detail: "Process Finshed", item, shouldSend});
            return shouldSend
        } catch (error) {
            console.error({
                event: "InternalQueueService.send",
                detail: "Process Failed",
                error
            });
            throw error
        }
    }

    private async getFirst(): Promise<any | IotEvent> {
        console.log({event: "InternalQueueService.getFirst", detail: "Process Started"});

        const value = await this.RedisHelper.get(PROPERTIES.REDIS.KEY)

        console.log({event: "InternalQueueService.getFirst", detail: "Process Finished", data: value})
        return value ? JSON.parse(value) : undefined
    }

    async getAll(): Promise<any | undefined> {
        try{
            console.log({event: "InternalQueueService.getAll", detail: "Process Started"})

            const data = await this.RedisHelper.getAll(PROPERTIES.REDIS.KEY)
            const events = data.map((d: string) => JSON.parse(d))

            this.RedisHelper.clear(PROPERTIES.REDIS.KEY)

            console.log({event: "InternalQueueService.getAll", detail: "Process Started", data})
            return events
        }
        catch(error){
            console.error({
                event: "InternalQueueService.getAll",
                detail: "Process Failed",
                error
            });
            throw error
        }
    }

}
