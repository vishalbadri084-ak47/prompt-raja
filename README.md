# Prompt Raja

An AI prompt generator by Badri Vishal ([Brilliant Benius](https://brilliantbenius.online)). Pick a task, describe what you need, and get a ready-to-use prompt.

Live app: https://prompt-raja.vishalbadri084.workers.dev

## License

Source-available under the [Business Source License 1.1](LICENSE). Copyright (c) 2026 Badri Vishal. All rights reserved.

You can read the code, learn from it, modify it and run it for your own personal, non-commercial use. **Commercial use needs written permission from the author**, including offering it (or a copy of it) to others as a product or service, or using it to earn revenue. Copies and derivative works must keep this license and the copyright notice. On 2030-12-03 the license changes to GPL v2.0 or later.

For a commercial license, contact contact@brilliantbenius.online.

Copying this project in violation of the license may be reported to GitHub under the DMCA.

## Running your own copy (personal use)

Set these environment variables (never commit them):

- `GOOGLE_GENERATIVE_AI_API_KEY`: your own Gemini API key
- `KV_REST_API_URL` and `KV_REST_API_TOKEN`: your own Upstash Redis REST credentials, used for the rate limit

Then `pnpm install` and `pnpm dev`.
