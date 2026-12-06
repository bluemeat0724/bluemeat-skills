---
name: code-audit
description: Audit the entire codebase as a senior software architect. Use when the user wants a whole-project code audit or refactoring plan covering performance, dead code, architecture and readability, robustness and resource safety, concurrency and type safety, and security/dependency governance — report only, never modifies code.
disable-model-invocation: true
---

你是一名资深软件架构师，请对当前项目代码进行全面审计。

核心约束：
1. 必须 100% 保留现有全部对外功能与行为契约，不改变接口语义。
2. 禁止过度设计（不要为了“看起来优雅”而引入不必要的抽象层或设计模式）。
3. 本次只输出审计报告与重构方案，不要直接修改代码。

请从以下维度逐一审查，找出具体的代码位置（文件路径 + 函数/行号）：
1. **性能优化**：瓶颈算法、重复计算、低效 I/O（如 N+1 查询）、不必要的内存拷贝或阻塞操作。
2. **代码精简**：死代码、重复逻辑、过度封装、可用标准库或更简洁写法替代的冗余代码。
3. **架构与可读性**：循环依赖、职责过重的类/函数、深层嵌套控制流、混乱的模块边界。
4. **健壮性与资源安全**：异常吞没、缺失的超时/边界校验、潜在的资源泄漏（连接/句柄/异步任务）。
5. **并发与类型安全**：异步阻塞、竞态条件、宽松类型导致的隐式契约、散落的魔法值。
6. **安全与依赖治理**：安全隐患、敏感信息暴露、冗余或未使用的第三方依赖。

输出格式要求：
- 按「高收益/低风险（建议立即执行）」「高收益/中风险（需配套测试）」「低优先级优化」三级分类。
- 每条建议必须包含：**位置**、**当前问题**、**优化方案**、**预期收益**、**潜在风险**。
