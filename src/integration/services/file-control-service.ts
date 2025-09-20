import { IotEvent } from "../../domain/interfaces/IotEvent";
import { CsvBuilder } from "../builders/csv-builder";
import { S3Helper } from "../helpers/s3-helper";

export class FileControlService {
    constructor(
        private readonly S3Helper: S3Helper
    ){}

    async uploadFile(events: IotEvent[]): Promise<void> {
        try{
            console.log({event: "FileControlService.uploadFile", detail: "Process Started", events});
            const csv = CsvBuilder.build(events);

            await this.S3Helper.upload(`iot-data/events-${events[0].insertDate}.csv`, csv);
            console.log({event: "FileControlService.uploadFile", detail: "Process Finished", events});
        }
        catch(error){
            console.error(error);
        }
    }
}