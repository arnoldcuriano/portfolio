import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.mjs";

function request(fields = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: "Visitor",
    email: "visitor@example.com",
    details: "A project inquiry",
    "cf-turnstile-response": "valid-token",
    ...fields,
  }))
    form.set(key, value);
  return new Request("https://arnoldcuriano.com/api/contact", {
    method: "POST",
    headers: { origin: "https://arnoldcuriano.com" },
    body: form,
  });
}

test("valid verified inquiry sends one plain-text email", async () => {
  const originalFetch = globalThis.fetch;
  let sent;
  globalThis.fetch = async () =>
    Response.json({
      success: true,
      action: "contact",
      hostname: "arnoldcuriano.com",
    });
  try {
    const response = await worker.fetch(request(), {
      TURNSTILE_SECRET: "test-secret",
      EMAIL: {
        send: async (message) => {
          sent = message;
        },
      },
    });
    assert.equal(response.status, 200);
    assert.equal(sent.to, "arnoldcuriano84@gmail.com");
    assert.equal(sent.replyTo, "visitor@example.com");
    assert.match(sent.text, /Project details: A project inquiry/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("invalid fields do not call verification or email", async () => {
  const response = await worker.fetch(request({ email: "bad-email" }), {});
  assert.equal(response.status, 400);
});

test("failed verification does not send email", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ success: false });
  try {
    const response = await worker.fetch(request(), {
      TURNSTILE_SECRET: "test-secret",
      EMAIL: {
        send: () => {
          throw new Error("must not send");
        },
      },
    });
    assert.equal(response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
