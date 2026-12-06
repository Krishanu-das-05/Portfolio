/** Source: design/prototypes/EventLoop.dc.html (V); labels from design/reference-source/site.src.html. */
export type Variant = { key: string; label: string; code: string; accent: 'ac' | 'ac2'; note: string };

export const variants: Variant[] = [
  {
    key: "block",
    label: "BLOCKING SDK CALL",
    code: "sdk.complete(q)  # sync call",
    accent: "ac2",
    note: "A synchronous call inside async def never yields. The event loop is a single thread, so while one request waits ~200 ms on the network, the other three cannot even start. Latency stacks up: the last user waits four times as long, and the server looks idle while it does."
  },
  {
    key: "wait",
    label: "AWAIT AN ASYNC CLIENT",
    code: "await client.complete(q)",
    accent: "ac",
    note: "await hands control back to the loop while the network is busy. All four requests wait on I/O at the same time and finish together, in about the time of one."
  },
  {
    key: "thread",
    label: "OFFLOAD TO A THREAD",
    code: "await asyncio.to_thread(sdk.complete, q)",
    accent: "ac",
    note: "When the SDK has no async version, asyncio.to_thread moves the blocking call onto a worker thread, and the loop stays free. Same timeline as await, without rewriting the SDK."
  }
];

export const eventLoop = {
  label: 'FROM MY ASYNC NOTES · THE BLOCKING CALL',
  code: { head: '@app.get("/answer")\nasync def answer(q: str):\n    reply = ', tail: '\n    return reply' },
  timeline: '4 REQUESTS ARRIVE TOGETHER · ONE EVENT LOOP · 0 → 900 MS',
  req: 'req',
  ms: 'ms',
  /** Each request needs ~210 ms of network time; the timeline spans 900 ms. */
  callMs: 210,
  spanMs: 900,
};
