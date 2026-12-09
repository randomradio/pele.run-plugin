const MAX_CODE_LENGTH = 128000;
const MAX_TITLE_LENGTH = 200;

function stripMermaidFence(input) {
  const trimmed = input.trim();
  const match = trimmed.match(/^(`{3,}|~{3,})[ \t]*mermaid\b[^\n]*\r?\n([\s\S]*?)\r?\n\1[ \t]*$/i);
  return match ? match[2].trim() : trimmed;
}

cindy.onHostMessage((msg) => {
  if (!msg || msg.type !== 'tool-call') return;

  if (msg.tool !== 'render_mermaid') {
    cindy.send({
      type: 'tool-result',
      callId: msg.callId,
      ok: true,
      result: {
        isError: true,
        content: [{ type: 'text', text: `Unknown tool: ${String(msg.tool)}` }],
      },
    });
    return;
  }

  const args = msg.args && typeof msg.args === 'object' ? msg.args : {};
  if (typeof args.code !== 'string' || !args.code.trim()) {
    cindy.send({
      type: 'tool-result',
      callId: msg.callId,
      ok: true,
      result: {
        isError: true,
        content: [{ type: 'text', text: 'Parameter "code" must be a non-empty Mermaid diagram string.' }],
      },
    });
    return;
  }

  if (args.code.length > MAX_CODE_LENGTH) {
    cindy.send({
      type: 'tool-result',
      callId: msg.callId,
      ok: true,
      result: {
        isError: true,
        content: [{ type: 'text', text: `Mermaid source exceeds maximum length of ${MAX_CODE_LENGTH} characters.` }],
      },
    });
    return;
  }

  const title = typeof args.title === 'string' ? args.title.trim().slice(0, MAX_TITLE_LENGTH) : '';
  const code = stripMermaidFence(args.code);

  cindy.send({
    type: 'tool-result',
    callId: msg.callId,
    ok: true,
    result: {
      content: [
        {
          type: 'text',
          text: title
            ? `Rendered Mermaid diagram "${title}" with Pele.`
            : 'Rendered Mermaid diagram with Pele.',
        },
      ],
      _meta: {
        mode: 'tool',
        code,
        title,
      },
    },
  });
});
