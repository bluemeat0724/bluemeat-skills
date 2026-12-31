---
name: langchain-dev-guide
description: Troubleshoot LangChain, LangGraph, and Deep Agents. Covers structured output, model providers, middleware, streaming, and multi-agent patterns.
---

# LangChain Dev Guide

Match the symptom to a reference below and read the relevant section. Check the project's installed versions before applying a version-specific workaround.

When a reference calls for a user choice, prefer built-in user-input tools exposed by the current agent runtime — e.g., `request_user_input`, `ask_user_question`, `ask_user`, `AskUserQuestion`.

| Symptom or task | Reference |
| --- | --- |
| Deep Agents model selection, filesystem and permissions, default subagent, persistent memory, or `SKILL.md` truncated at 100 lines | [Deep Agents](reference/deepagents.md) |
| `with_structured_output` returns `None`, `tool_choice` causes a 400, or choosing a `create_agent` response strategy | [Structured output](reference/structured-output.md) |
| `ChatOpenAI` compatibility or lost `reasoning_content` | [OpenAI-compatible models](reference/model-integration.md) |
| DeepSeek, Qwen, GLM, or Moonshot adapter setup | [Chinese model providers](reference/cn-models/README.md) |
| Middleware order, `state_schema`, HITL `resume`, or state writes in `wrap_model_call` | [Middleware](reference/middleware.md) |
| Streaming API choice, token sources, disabling streaming, or missing progress events | [Streaming](reference/streaming.md) |
| Subagents vs handoffs, dispatch, interrupt state, or wrapper boilerplate | [Multi-agent orchestration](reference/multi-agent.md) |
| Tool artifacts and state updates, MCP runtime context, `invalid_tool_calls`, or prompt placeholders | [Common issues](reference/common-issues.md) |
| ContextSeek memory, auditing, retrieval, or DataPlug | [Use cases](reference/contextseek-middleware.md) and [configuration](reference/contextseek-params.md) |
