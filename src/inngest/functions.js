// src/inngest/functions.ts
import { inngest } from "./client";
import { gemini, createAgent } from "@inngest/agent-kit";

export const processTask = inngest.createFunction(
    { id: "process-task", triggers: { event: "agent/hello" } },
    async ({ event, step }) => {
        // const result = await step.run("handle-task", async () => {
        //     return { processed: true, id: event.data.id };
        // });

        // await step.sleep("pause", "1s");

        // return { message: `Task ${event.data.id} complete`, result };
        const helloAgent = createAgent({
            name: "hello-agent",
            description: "A simple agent that say hello",
            system: "You are a helpful assitant. Always greet with enthusiasm",
            model: gemini({ model: "gemini-3.5-flash" })
        })

        const { output } = await helloAgent.run("Say Hello to the user!");

        return {
            message: output[0].content
        }
    }
);