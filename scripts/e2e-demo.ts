import { spawn } from "node:child_process";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { constants } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const demoUrl = pathToFileURL(path.join(root, "docs/index.html")).href;
const packageJson = JSON.parse(
  await readFile(path.join(root, "package.json"), "utf8"),
);

async function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      await access(candidate, constants.X_OK);
      return candidate;
    } catch {}
  }

  if (process.env.E2E_ALLOW_MISSING_CHROME === "1") return null;
  throw new Error(
    "Chrome or Chromium was not found. Set CHROME_PATH to a Chrome executable, " +
      "or set E2E_ALLOW_MISSING_CHROME=1 to skip the real-browser test.",
  );
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForFile(file, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      return await readFile(file, "utf8");
    } catch {
      await sleep(50);
    }
  }
  throw new Error(`Timed out waiting for ${file}`);
}

async function waitForPage(port, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (response.ok) {
        const targets = await response.json();
        const page = targets.find(
          (target) => target.type === "page" && target.url.startsWith("file:"),
        );
        if (page?.webSocketDebuggerUrl) return page;
      }
    } catch {}
    await sleep(100);
  }
  throw new Error("Timed out waiting for the Chrome page target");
}

class CdpClient {
  url: string;
  nextId = 1;
  pending = new Map();
  events: any[] = [];
  ws: WebSocket | null = null;

  constructor(url: string) {
    this.url = url;
  }

  async connect() {
    this.ws = new WebSocket(this.url);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener(
        "error",
        () => reject(new Error("CDP WebSocket connection failed")),
        { once: true },
      );
    });
    this.ws.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data));
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error)
          pending.reject(
            new Error(`${message.error.message} (${pending.method})`),
          );
        else pending.resolve(message.result);
      } else {
        this.events.push(message);
      }
    });
  }

  send(method: string, params: Record<string, unknown> = {}): Promise<any> {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression: string): Promise<any> {
    const result: any = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      const detail =
        result.exceptionDetails.exception?.description ||
        result.exceptionDetails.text;
      throw new Error(
        `Page evaluation failed: ${detail}\nExpression: ${expression}`,
      );
    }
    return result.result.value;
  }

  close() {
    try {
      this.ws?.close();
    } catch {}
  }
}

const chromePath = await findChrome();
if (!chromePath) {
  console.log("Skipping demo E2E: Chrome/Chromium not available");
  process.exit(0);
}

let client: CdpClient | undefined;

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(
      `${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function waitForEqual(expression, expected, message, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  let actual;
  while (Date.now() < deadline) {
    actual = await client.evaluate(expression);
    if (actual === expected) return;
    await sleep(25);
  }
  assertEqual(actual, expected, `${message} (after ${timeoutMs}ms)`);
}

async function waitForCondition(expression, message, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  let ok = false;
  while (Date.now() < deadline) {
    ok = await client.evaluate(expression);
    if (ok) return;
    await sleep(25);
  }
  assert(ok, `${message} (after ${timeoutMs}ms)`);
}

async function keySpec(character) {
  if (character === " ")
    return { key: " ", code: "Space", keyCode: 32, text: " " };
  if (character === ".")
    return { key: ".", code: "Period", keyCode: 190, text: "." };
  if (character === "=")
    return { key: "=", code: "Equal", keyCode: 187, text: "=" };
  if (/[a-z]/i.test(character)) {
    const upper = character.toUpperCase();
    return {
      key: character,
      code: `Key${upper}`,
      keyCode: upper.charCodeAt(0),
      text: character,
    };
  }
  if (/[0-9]/.test(character)) {
    return {
      key: character,
      code: `Digit${character}`,
      keyCode: character.charCodeAt(0),
      text: character,
    };
  }
  return { key: character, code: "", keyCode: 0, text: character };
}

async function pressKey(spec) {
  await client.send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: spec.key,
    code: spec.code,
    windowsVirtualKeyCode: spec.keyCode,
    nativeVirtualKeyCode: spec.keyCode,
    text: spec.text,
  });
  await client.send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: spec.key,
    code: spec.code,
    windowsVirtualKeyCode: spec.keyCode,
    nativeVirtualKeyCode: spec.keyCode,
  });
}

async function typeText(text) {
  for (const character of text) await pressKey(await keySpec(character));
}

async function pressNamed(key, code, keyCode) {
  await pressKey({ key, code, keyCode });
}

async function stopChrome(proc) {
  if (!proc || proc.exitCode !== null || proc.signalCode !== null) return;
  await new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      try {
        proc.kill("SIGKILL");
      } catch {}
    }, 1500);
    proc.once("exit", () => {
      clearTimeout(timer);
      resolve();
    });
    try {
      proc.kill("SIGTERM");
    } catch {
      clearTimeout(timer);
      resolve();
    }
  });
}

async function runScenario() {
  const userDataDir = await mkdtemp(
    path.join(os.tmpdir(), "nepali-keyboard-e2e-"),
  );
  let chrome;
  try {
    chrome = spawn(
      chromePath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--disable-extensions",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-background-networking",
        "--remote-debugging-port=0",
        `--user-data-dir=${userDataDir}`,
        "--window-size=1280,900",
        demoUrl,
      ],
      { stdio: "ignore" },
    );

    const portFile = path.join(userDataDir, "DevToolsActivePort");
    const portContent = await waitForFile(portFile, 20000);
    const port = Number(portContent.split(/\r?\n/)[0]);
    if (!port)
      throw new Error(`Invalid DevToolsActivePort content: ${portContent}`);

    const page = await waitForPage(port, 15000);
    client = new CdpClient(page.webSocketDebuggerUrl);
    await client.connect();
    await client.send("Runtime.enable");
    await client.send("Page.enable");

    const deadline = Date.now() + 15000;
    let ready = false;
    while (Date.now() < deadline) {
      ready = await client.evaluate(
        `document.readyState === 'complete' && typeof window.NepaliKeyboard === 'object' && !!document.getElementById('demoSingleInput')`,
      );
      if (ready) break;
      await sleep(50);
    }
    assert(ready, "demo page and bundle did not finish loading");

    const versionTag = await client.evaluate(
      `document.querySelector('.version-tag').textContent.trim()`,
    );
    assertEqual(
      versionTag,
      `v${packageJson.version}`,
      "demo version tag matches package.json",
    );

    // Romanized typing + conversion.
    await client.evaluate(`(() => {
      const field = document.getElementById('demoSingleInput');
      field.focus();
      field.value = '';
      field.setSelectionRange(0, 0);
      return true;
    })()`);
    await typeText("namaste ");
    await waitForEqual(
      `document.getElementById('demoSingleInput').value`,
      "नमस्ते ",
      "Romanized word converts on space",
    );

    // Suggestion popup, keyboard navigation and Enter acceptance.
    await client.evaluate(`(() => {
      const field = document.getElementById('demoSingleInput');
      field.focus();
      field.value = '';
      field.setSelectionRange(0, 0);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()`);
    await typeText("k");
    await waitForCondition(
      `(() => {
        const popup = document.querySelector('.nepali-input-suggestion');
        const options = popup ? popup.querySelectorAll('[data-nepali-suggestion]') : [];
        return !!popup && popup.style.display !== 'none' && options.length >= 2 && options[0].getAttribute('aria-selected') === 'true';
      })()`,
      "suggestion popup should be visible while typing",
    );
    const suggestionState = await client.evaluate(`(() => {
      const popup = document.querySelector('.nepali-input-suggestion');
      const options = popup ? Array.from(popup.querySelectorAll('[data-nepali-suggestion]')) : [];
      return {
        visible: !!popup && popup.style.display !== 'none',
        role: popup ? popup.getAttribute('role') : null,
        suggestions: options.map((option) => option.getAttribute('data-nepali-suggestion')),
        selected: options.map((option) => option.getAttribute('aria-selected'))
      };
    })()`);
    assert(
      suggestionState.visible,
      "suggestion popup should be visible while typing",
    );
    assertEqual(
      suggestionState.role,
      "listbox",
      "suggestion popup exposes listbox role",
    );
    assert(
      suggestionState.suggestions.length >= 2,
      "suggestion popup should list multiple suggestions",
    );
    assertEqual(
      suggestionState.selected[0],
      "true",
      "first suggestion is initially selected",
    );
    await pressNamed("ArrowDown", "ArrowDown", 40);
    await waitForEqual(
      `document.querySelector('.nepali-input-suggestion [aria-selected="true"]')?.getAttribute('data-nepali-suggestion') ?? null`,
      suggestionState.suggestions[1],
      "ArrowDown selects the second suggestion",
    );
    await pressNamed("Enter", "Enter", 13);
    await waitForEqual(
      `document.getElementById('demoSingleInput').value`,
      suggestionState.suggestions[1],
      "Enter accepts the active suggestion",
    );

    // Period handling in a URL-ish token and normal word.
    await client.evaluate(`(() => {
      const field = document.getElementById('demoSingleInput');
      field.focus();
      field.value = 'example';
      field.setSelectionRange(7, 7);
      return true;
    })()`);
    await typeText(".");
    await waitForEqual(
      `document.getElementById('demoSingleInput').value`,
      "example.",
      "period stays literal in a bare domain",
    );

    // Mode toggle and traditional layout.
    await client.evaluate(`document.getElementById('toggleModeBtn').click()`);
    await waitForEqual(
      `document.getElementById('statusPill').textContent.trim()`,
      "Mode: Traditional",
      "mode button updates status",
    );
    await waitForEqual(
      `(window.NepaliInput || window.NepaliKeyboard.nepaliInput).getMode()`,
      "traditional",
      "mode button switches manager mode",
    );
    await client.evaluate(`(() => {
      const field = document.getElementById('demoSingleInput');
      field.focus();
      field.value = '';
      field.setSelectionRange(0, 0);
      return true;
    })()`);
    await typeText("=.");
    await waitForEqual(
      `document.getElementById('demoSingleInput').value`,
      "।र",
      "traditional mode maps = to danda and . to ra",
    );

    // Disable/enable toggle.
    await client.evaluate(`document.getElementById('toggleEnableBtn').click()`);
    await waitForEqual(
      `document.getElementById('statusPill').textContent.trim()`,
      "Input: Disabled",
      "enable button updates status",
    );
    await waitForEqual(
      `(window.NepaliInput || window.NepaliKeyboard.nepaliInput).isEnabled()`,
      false,
      "enable button disables manager",
    );
    await client.evaluate(`document.getElementById('toggleEnableBtn').click()`);
    await waitForEqual(
      `(window.NepaliInput || window.NepaliKeyboard.nepaliInput).isEnabled()`,
      true,
      "enable button re-enables manager",
    );

    // Preeti tab conversion.
    await client.evaluate(
      `document.querySelector('[data-tab="preetiTab"]').click()`,
    );
    await waitForEqual(
      `document.getElementById('preetiTab').classList.contains('active')`,
      true,
      "Preeti tab activates",
    );
    await waitForEqual(
      `document.getElementById('preetiResult').value`,
      "नेपाल",
      "Preeti converter runs on load",
    );
    await client.evaluate(`(() => {
      const source = document.getElementById('preetiSource');
      source.value = 'k|m';
      source.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()`);
    await waitForEqual(
      `document.getElementById('preetiResult').value`,
      "फ्र",
      "Preeti converter updates on input",
    );

    // Mobile layout and core section anchors should stay usable.
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    const mobileDeadline = Date.now() + 3000;
    let mobile = null;
    while (Date.now() < mobileDeadline) {
      mobile = await client.evaluate(`(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const install = document.querySelector('[data-section="install"]');
        const features = document.querySelector('[data-section="features"]');
        return { overflow, install: !!install, features: !!features };
      })()`);
      if (mobile.overflow <= 1 && mobile.install && mobile.features) break;
      await sleep(50);
    }
    assert(
      mobile.overflow <= 1,
      `mobile layout overflows horizontally by ${mobile.overflow}px`,
    );
    assert(mobile.install && mobile.features, "mobile sections render");
    await client.send("Emulation.clearDeviceMetricsOverride");

    // Theme toggle configures the singleton and updates the demo UI.
    const beforeTheme = await client.evaluate(
      `document.body.getAttribute('data-theme')`,
    );
    await client.evaluate(`document.getElementById('themeToggleBtn').click()`);
    await waitForCondition(
      `document.body.getAttribute('data-theme') !== ${JSON.stringify(beforeTheme)}`,
      "theme toggle changes the demo theme",
    );

    const exceptions = client.events.filter(
      (event) => event.method === "Runtime.exceptionThrown",
    );
    assert(
      exceptions.length === 0,
      `page threw ${exceptions.length} uncaught exception(s): ${JSON.stringify(exceptions.slice(0, 2))}`,
    );
  } finally {
    client?.close();
    client = undefined;
    await stopChrome(chrome);
    await rm(userDataDir, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 100,
    }).catch(() => {});
  }
}

const attempts = 3;
let lastError;
for (let attempt = 1; attempt <= attempts; attempt++) {
  try {
    await runScenario();
    lastError = undefined;
    break;
  } catch (error) {
    lastError = error;
    const detail = error instanceof Error ? error.message : String(error);
    if (attempt < attempts) {
      console.error(
        `Demo E2E attempt ${attempt}/${attempts} failed: ${detail}. Retrying...`,
      );
      await sleep(250);
    } else {
      console.error(
        `Demo E2E attempt ${attempt}/${attempts} failed: ${detail}`,
      );
    }
  }
}

if (lastError) throw lastError;

console.log(
  "Demo E2E passed (Chrome headless): romanized, suggestions/ARIA, periods, traditional, toggle, Preeti, theme",
);
