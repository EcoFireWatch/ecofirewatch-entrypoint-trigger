import { ApplicationInjection } from "./application/config/application-injection";

export const handler = async (event: any) => {
  const application = new ApplicationInjection();

  try{

    
    console.log({event: "Entrypoint.handler", data: event});
    const result = await application.processUseCase.execute(event.body ? JSON.parse(event.body) : event);
    console.log(result);
  }
  catch(error){
    console.error(error);
  }
};
