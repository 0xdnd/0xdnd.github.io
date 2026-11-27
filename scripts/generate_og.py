import asyncio
import os
import struct
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_PATH = ROOT / "og.png"

OG_HTML = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #070d18;
    color: #f1f5fb;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .card {
    position: relative;
    width: 1200px;
    height: 630px;
    padding: 56px 64px 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: #070d18;
    background-image:
      linear-gradient(to right, rgba(88, 180, 255, 0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(88, 180, 255, 0.06) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(90deg, #58b4ff 0%, #34d399 100%);
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .mark {
    width: 52px;
    height: 52px;
    border-radius: 10px;
    background: rgba(88, 180, 255, 0.14);
    border: 1.5px solid #4d6f9e;
    color: #58b4ff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 22px;
    font-weight: 700;
  }
  .handle {
    font-family: "Consolas", "Courier New", monospace;
    font-size: 20px;
    font-weight: 600;
    color: #b8c7dc;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 9px 18px;
    border-radius: 8px;
    background: #0c1526;
    border: 1px solid #203454;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 16px;
    font-weight: 600;
    color: #dbe6f5;
  }
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #34d399;
  }
  .hero {
    display: flex;
    flex-direction: column;
    gap: 14px;
    max-width: 1020px;
  }
  .name {
    font-size: 62px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.04;
    color: #f1f5fb;
  }
  .role {
    font-size: 27px;
    font-weight: 600;
    color: #58b4ff;
    letter-spacing: -0.01em;
  }
  .tagline {
    font-size: 23px;
    color: #b8c7dc;
    line-height: 1.4;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border: 1px solid #1e314d;
    border-radius: 12px;
    background: #0c1526;
    overflow: hidden;
  }
  .stat {
    padding: 20px 24px;
    border-right: 1px solid #1e314d;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .stat:last-child { border-right: 0; }
  .val {
    font-size: 32px;
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #f1f5fb;
    font-variant-numeric: tabular-nums;
  }
  .lbl {
    font-size: 15px;
    font-weight: 600;
    color: #b8c7dc;
  }
  .sub {
    font-family: "Consolas", "Courier New", monospace;
    font-size: 13px;
    color: #8fa5c2;
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 16px;
    color: #8fa5c2;
  }
  .foot-links {
    display: flex;
    gap: 28px;
  }
  .foot-links span { color: #b8c7dc; }
</style>
</head>
<body>
  <div class="card">
    <div class="top">
      <div class="brand">
        <div class="mark">&gt;_</div>
        <span class="handle">0xdnd.github.io</span>
      </div>
      <div class="badge"><span class="dot"></span>Open to Junior SOC &amp; Pentest roles</div>
    </div>

    <div class="hero">
      <div class="name">Daniel Dayan</div>
      <div class="role">Junior SOC Analyst &amp; Junior Penetration Tester</div>
      <div class="tagline">Defender by training. Breaks things out of curiosity.</div>
    </div>

    <div class="stats">
      <div class="stat">
        <div class="val">20,000+</div>
        <div class="lbl">ZeroBox visitors</div>
        <div class="sub">ctftracker.com v2.6.0</div>
      </div>
      <div class="stat">
        <div class="val">650 hrs</div>
        <div class="lbl">ITQ College lab</div>
        <div class="sub">Cisco, FortiGate, QRadar</div>
      </div>
      <div class="stat">
        <div class="val">60+</div>
        <div class="lbl">Machines rooted</div>
        <div class="sub">HTB, THM &amp; picoCTF</div>
      </div>
      <div class="stat">
        <div class="val">32</div>
        <div class="lbl">HTB Academy</div>
        <div class="sub">262 targets, Top 5%</div>
      </div>
    </div>

    <div class="foot">
      <div class="foot-links">
        <span>ctftracker.com</span>
        <span>github.com/0xdnd</span>
        <span>0xdnd.github.io</span>
      </div>
      <span>Central Israel</span>
    </div>
  </div>
</body>
</html>
"""


async def render_og() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1200, "height": 630})
        await page.set_content(OG_HTML, wait_until="load")
        await page.screenshot(path=str(OUTPUT_PATH), type="png")
        await browser.close()


def verify_png(path: Path) -> None:
    raw = path.read_bytes()
    if raw[:8] != b"\x89PNG\r\n\x1a\n":
        raise RuntimeError("Generated og.png is not a valid binary PNG")
    width, height = struct.unpack(">II", raw[16:24])
    if (width, height) != (1200, 630):
        raise RuntimeError(f"Expected 1200x630 PNG, got {width}x{height}")
    print(f"OG PNG generated: {path} ({width}x{height}, {len(raw)} bytes)")


if __name__ == "__main__":
    asyncio.run(render_og())
    verify_png(OUTPUT_PATH)
