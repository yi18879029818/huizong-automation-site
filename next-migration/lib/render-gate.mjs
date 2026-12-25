const maxWaitMs = 3000;
const leaseMs = 8000;
let generation = 0;
let activeUntil = 0;

export function needsRenderSlot(request) {
  if (!["GET", "HEAD"].includes(request.method)) return false;
  const path = new URL(request.url).pathname;
  if (path === "/sitemap.xml") return true;
  return !/\.[a-z0-9]+$/i.test(path) &&
    !/^\/(?:api|_next|assets|studio|images|videos|downloads)(?:\/|$)/.test(path);
}

function trackedResponse(response, release) {
  if (!response.body) {
    release();
    return response;
  }
  const reader = response.body.getReader();
  const body = new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          release();
          controller.close();
        } else {
          controller.enqueue(value);
        }
      } catch (error) {
        release();
        controller.error(error);
      }
    },
    async cancel(reason) {
      release();
      await reader.cancel(reason);
    }
  });
  return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
}

export async function renderWithGate(request, render, waitMs = maxWaitMs) {
  if (!needsRenderSlot(request)) return render();
  const deadline = Date.now() + waitMs;
  const waited = activeUntil > Date.now();
  while (activeUntil > Date.now() && Date.now() < deadline && !request.signal?.aborted) {
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  if (activeUntil > Date.now()) return render(waited);

  const token = ++generation;
  activeUntil = Date.now() + leaseMs;
  const release = () => {
    if (token === generation) activeUntil = 0;
  };
  try {
    return trackedResponse(await render(waited), release);
  } catch (error) {
    release();
    throw error;
  }
}
