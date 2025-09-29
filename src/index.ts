import { ApplicationInjection } from "./application/config/application-config";

export const handler = async (event: any) => {
	const application = new ApplicationInjection();

	try {
		console.log({ event: "IotEntrypointTrigger.handler", detail: "Process Started", data: event });
		const result = await application.processUseCase.execute(event.body ? JSON.parse(event.body) : event);

		console.log({ event: "IotEntrypointTrigger.handler", detail: "Process Finished", response: result });
		return result
	}
	catch (error) {
		throw error
	}
};
