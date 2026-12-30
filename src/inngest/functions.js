// src/inngest/functions.ts
import { inngest } from "./client";
import { gemini, createAgent } from "@inngest/agent-kit";
// import Sandbox from "@sandbox/sdk";
import Sandbox from "@e2b/code-interpreter";

export const processTask = inngest.createFunction(
    { id: "process-task", triggers: { event: "agent/hello" } },
    async ({ event, step }) => {
        // const result = await step.run("handle-task", async () => {
        //     return { processed: true, id: event.data.id };
        // });

        // await step.sleep("pause", "1s");

        // return { message: `Task ${event.data.id} complete`, result };
        const sandboxId = await step.run("get-sandbox-id", async () => {
            const sandbox = await Sandbox.create("ahmads-default-team-d745/v0-build-01-dev");
            return sandbox.sandboxId;
        });

        const helloAgent = createAgent({
            name: "hello-agent",
            description: "A simple agent that say hello",
            system: "You are a helpful assitant. Always greet with enthusiasm",
            model: gemini({ model: "gemini-3.5-flash" })
        })

        const { output } = await helloAgent.run("Say Hello to the user!");

        const sandboxUrl = await step.run("get-sandbox-url", async () => {
            const sandbox = await Sandbox.connect(sandboxId);
            const host = sandbox.getHost(3000);
            return `http://${host}`;
        });

        return {
            message: output[0].content
        }
    }
);