# Co-Code

A clean version of agentic coding tool. The command is `coco`.

Co-Code runs in your terminal, reads and edits code in your project, runs commands, and works with any model served over an Anthropic, OpenAI or Gemini compatible API.

## Requirements

- [Bun](https://bun.sh) 1.3.5 or later (the CLI runs directly on Bun)
- An API key for a supported model provider

## Install

From npm:

```sh
bun add -g @ai-ql/coco
```

From source:

```sh
git clone https://github.com/AI-QL/co-code.git
cd co-code
bun install
bun link
```

`bun link` points the global `coco` command at your checkout, so local changes take effect without reinstalling.

Check the install:

```sh
coco --version
```

## Quick start

Run `coco` inside a project directory:

```sh
cd your-project
coco
```

On first launch, add a provider and pick a model from inside the session (see below). Then describe what you want done in plain language.

For a one-off, non-interactive run, use print mode:

```sh
coco -p "explain what src/main.tsx does"
```

## Providers and models

Co-Code can save several API providers and switch between them. Each provider has a type: `anthropic`, `openai` or `gemini`.

| Command | What it does |
|---|---|
| `/provider` | List saved providers (`*` marks the current one) |
| `/provider add [name] [anthropic\|openai\|gemini]` | Add a provider |
| `/provider use <number>` | Switch to a provider |
| `/provider info` | Show the current provider, base URL and model |
| `/provider rename <number> <new-name>` | Rename a provider |
| `/provider remove <number>` | Remove a provider |
| `/model-selection` | Pick the model for the current provider |
| `/add-model [provider-number] <model-id>` | Save a model id to a provider's list |
| `/remove-model [provider-number] <model-id>` | Remove a saved model id |

A model id can end with a context window size suffix, for example `my-model[128k]` or `my-model[1m]`.

### Environment variables

Instead of saving a provider, you can configure the API through the environment. These are used when no provider is saved:

| Variable | Purpose |
|---|---|
| `LLM_API_KEY` | API key |
| `ANTHROPIC_BASE_URL` | API base URL |
| `ANTHROPIC_MODEL` | Model id |
| `CLAUDE_CONFIG_DIR` | Config directory (default `~/.coco`) |

## Project instructions

Put project-specific guidance for the agent in an `AGENTS.md` file at the repository root. Co-Code reads it at the start of each session.

## Development

```sh
bun install       # install dependencies and local shim packages
bun run dev       # start the CLI from source
bun run version   # check that the CLI boots and prints its version
```

Source lives in `src/`. Local package shims are in `shims/` and `packages/`, and restored compatibility code is in `vendor/`. See [AGENTS.md](AGENTS.md) for layout, coding style and contribution notes.

This is a reconstructed source tree. Some modules were restored with fallbacks or shims, so prefer small, auditable changes.
