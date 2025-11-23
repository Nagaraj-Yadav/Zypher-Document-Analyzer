# Zypher Document Analyzer

A simple AI agent built with CoreSpeed's Zypher framework.

## Project Description

This AI agent reads a text document, summarizes key points, highlights implications, and provides insights.  
It demonstrates practical usage of Zypher agents, showing:

- Context creation
- OpenAI LLM integration
- Task execution
- Observable streaming results

**Model Used:** OpenAI GPT-4.1-mini


## Features
- Reads text files
- Generates a clean, concise summary
- Highlights actionable insights and key points
- Demonstrates Zypher agent workflow
- Works with Zypher supported OpenAI models
  - gpt-5, gpt-5-mini, gpt-4.1, gpt-4.1-mini, gpt-4o, gpt-4o-mini, o3, o1

## Setup Instructions

1. **Install Deno**:  
   Follow the instructions [here](https://docs.deno.com/runtime/getting_started/installation/).
2. **Add Zypher package**:
   ```bash
   deno add jsr:@corespeed/zypher
   deno add npm:rxjs-for-await
   ```
3. **Set your OpenAI API key**:
   ```bash
   $env:OPENAI_API_KEY="your_openai_key_here"
   ```

4. **Run the Agent**:
   ```bash
   deno run -A demo/main.ts
   ```

5. The agent will read sample.txt and print the analysis to the console.





