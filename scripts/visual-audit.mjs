import { writeFile } from "node:fs/promises";

const targets = await fetch("http://127.0.0.1:9226/json/list").then((response) => response.json());
const page = targets.find((target) => target.type === "page" && target.url.includes("127.0.0.1:3100"));

if (!page) throw new Error("Página Korventi não encontrada no Chrome de auditoria.");

const socket = new WebSocket(page.webSocketDebuggerUrl);
const pending = new Map();
let sequence = 0;

socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

const evaluate = async (expression) => {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return result.result.value;
};

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const capture = async (name, y) => {
  await evaluate(`window.scrollTo({ top: ${y}, behavior: "instant" })`);
  await wait(900);
  const result = await send("Page.captureScreenshot", {
    format: "jpeg",
    quality: 48,
    fromSurface: true,
    captureBeyondViewport: false,
  });
  await writeFile(`/tmp/${name}.jpg`, Buffer.from(result.data, "base64"));
};

await send("Page.enable");
await send("Runtime.enable");

const mode = process.argv[2] ?? "desktop";

if (mode === "desktop") {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await capture("korventi-v2-timeline-02", 7800);
  await capture("korventi-v2-timeline-04", 10050);
  await capture("korventi-v2-work-start", 11650);
  await capture("korventi-v2-work-middle", 13650);
  await capture("korventi-v2-mosaic", 16250);
  await capture("korventi-v2-closing", 17480);

  await evaluate('window.scrollTo({ top: 0, behavior: "instant" }); document.querySelector(".menu-trigger")?.click()');
  await wait(1000);
  const menu = await send("Page.captureScreenshot", {
    format: "jpeg",
    quality: 48,
    fromSurface: true,
    captureBeyondViewport: false,
  });
  await writeFile("/tmp/korventi-v2-menu.jpg", Buffer.from(menu.data, "base64"));
} else {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
    screenWidth: 390,
    screenHeight: 844,
  });
  await send("Page.reload", { ignoreCache: true });
  await wait(2800);
  const measurements = await evaluate(`(() => ({
    viewport: [innerWidth, innerHeight],
    document: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
    overflow: document.documentElement.scrollWidth - innerWidth,
    sections: [...document.querySelectorAll("main > section")].map((section) => ({
      id: section.id || section.className,
      top: Math.round(section.getBoundingClientRect().top + scrollY),
      height: Math.round(section.getBoundingClientRect().height),
    })),
  }))()`);
  console.log(JSON.stringify(measurements, null, 2));
  await capture("korventi-v2-mobile-hero", 0);
  await capture("korventi-v2-mobile-manifest", measurements.sections[0].top + 230);
  await capture("korventi-v2-mobile-capabilities", measurements.sections[1].top + 310);
  await capture("korventi-v2-mobile-story", measurements.sections[2].top + 620);
  await capture("korventi-v2-mobile-work", measurements.sections[3].top + 260);
  await capture("korventi-v2-mobile-closing", measurements.sections[5].top + 40);
}

socket.close();
