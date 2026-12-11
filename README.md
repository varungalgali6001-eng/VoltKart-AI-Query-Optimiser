# VoltKart — AI-Based Customer Query Response Optimiser

Case Study 22 · AI Tools & Prompt Engineering

A multi-brand electronics support demonstration featuring product-specific responses, initial and optimised reply comparison, continuing conversations, ticket tracking, simulated escalation and feedback.

## Run the prototype
Open `index.html` in a browser. No installation, API key or model is needed. This is a **rule-based demonstration**, not live AI. Use fictional order IDs. Product prices and policies are illustrative. No actual order verification, refunds or human notifications occur.

## Source files
- `index.html`: exact final prototype, with embedded HTML, CSS and JavaScript.
- `prompts.py`: shared policy, classification, generation, improvement and follow-up prompts, plus V1–V3 worked comparison templates.
- `server.py`: optional local LLM adapter retained for reference; not required for the demonstration. If independently configured with Ollama, it can serve live model responses. This mode has not been live-verified.

## Demo sequence
Select Google Pixel 9, raise a charging query, follow up with the result of trying another cable, provide fictional order ID VK10245, and inspect the ticket. Only mark solved when the customer confirms resolution. Try a refund dispute and a price enquiry separately.

## Key concepts
Structured prompting, context and constraints, prompt chaining, prompt refinement, output validation, automation, conversation history and human-in-the-loop review. The website illustrates the AI workflow with rules. Browser storage depends on browser permissions. No real payment or inventory system is connected.
