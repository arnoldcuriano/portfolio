const inbox = "arnoldcuriano84@gmail.com";
const sender = "contact@arnoldcuriano.com";
const allowedHosts = new Set(["arnoldcuriano.com", "www.arnoldcuriano.com"]);

function json(message, status) {
  return new Response(JSON.stringify({ message }), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function field(form, name, max) {
  const value = form.get(name);
  if (typeof value !== "string") return "";
  const text = value.trim();
  return text.length <= max ? text : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return json("Not found.", 404);
    if (request.method !== "POST") return json("Method not allowed.", 405);
    if (
      !allowedHosts.has(url.hostname) ||
      request.headers.get("origin") !== url.origin
    )
      return json("Request not allowed.", 403);
    if (!request.headers.get("content-type")?.includes("multipart/form-data"))
      return json("Invalid form submission.", 415);
    if (Number(request.headers.get("content-length")) > 16000)
      return json("The message is too long.", 413);

    let form;
    try {
      form = await request.formData();
    } catch {
      return json("Invalid form submission.", 400);
    }

    const name = field(form, "name", 120);
    const email = field(form, "email", 254);
    const company = field(form, "company", 120);
    const inquiry = field(form, "inquiry", 80);
    const topic = field(form, "topic", 160);
    const timeline = field(form, "timeline", 80);
    const budget = field(form, "budget", 80);
    const details = field(form, "details", 4000);
    const token = field(form, "cf-turnstile-response", 2048);

    if (
      !name ||
      !email ||
      !details ||
      !token ||
      [company, inquiry, topic, timeline, budget].some(
        (value) => value === null,
      ) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )
      return json(
        "Check the required fields and verification, then try again.",
        400,
      );

    let result;
    try {
      const verification = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: token,
            remoteip: request.headers.get("cf-connecting-ip") ?? "",
          }),
        },
      );
      if (!verification.ok)
        return json("Verification is unavailable. Please try again.", 503);
      result = await verification.json();
    } catch {
      return json("Verification is unavailable. Please try again.", 503);
    }
    if (
      !result?.success ||
      result.action !== "contact" ||
      result.hostname !== url.hostname
    )
      return json("Verification expired or failed. Please try again.", 400);

    const lines = [
      ["Name", name],
      ["Email", email],
      ["Company", company],
      ["Inquiry", inquiry],
      ["Topic", topic],
      ["Ideal timeline", timeline],
      ["Budget", budget],
      ["Project details", details],
    ].filter(([, value]) => value);

    try {
      await env.EMAIL.send({
        to: inbox,
        from: sender,
        replyTo: email,
        subject: "Portfolio inquiry",
        text: lines.map(([label, value]) => `${label}: ${value}`).join("\n\n"),
      });
    } catch (error) {
      console.error(
        "Contact email failed",
        error instanceof Error ? error.message : error,
      );
      return json(
        "Message could not be sent. Please use the email link instead.",
        503,
      );
    }
    return json("Message sent.", 200);
  },
};
