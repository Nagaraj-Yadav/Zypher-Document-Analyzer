import { createZypherContext, ZypherAgent, OpenAIModelProvider } from "jsr:@corespeed/zypher";

async function main() {
  const context = await createZypherContext(
    "C:/Users/HP/Downloads/zypher-js-doc-analyzer/demo/workspace"
  );

  const provider = new OpenAIModelProvider({
    apiKey: Deno.env.get("OPENAI_API_KEY"),
    model: "gpt-4.1-mini",
  });

  const agent = new ZypherAgent(context, provider);

  const text = await Deno.readTextFile("./sample.txt");

  // Run task
  const task = agent.runTask(`Analyze this document: ${text}`, "gpt-4.1-mini");


  let fullOutput = "";

  task.subscribe({
    next: (event) => {
      if (event.type === "text") {
        fullOutput += event.content; // accumulate text chunks
      }
    },
    error: (err) => console.error("Task error:", err),
    complete: () => {
      console.log("\n=== Final Output ===\n");
      console.log(fullOutput.trim());
      console.log("\n=== Analysis complete ===");
    },
  });
}

main().catch(console.error);
