# Basic Calculator tab: touch taps register on touch-down (fast and sliding taps too), sums, state kept on reload
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); c = b.new_context(viewport={'width': 384, 'height': 790}, has_touch=True, is_mobile=True, device_scale_factor=2); pg = c.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://localhost:8091/index.html'); pg.wait_for_timeout(2500)
    pg.evaluate("App.addPage('basic')"); pg.wait_for_timeout(300)
    for k in '1250×3+7.5': pg.tap(f".page.basic .bc-k[aria-label='{k}']")
    # very fast repeated taps, and a finger that slides off the key before lifting
    pg.evaluate("""() => { const b = [...document.querySelectorAll('.page.basic .bc-k')].find(x => x.textContent === '+');
      const d = [...document.querySelectorAll('.page.basic .bc-k')].find(x => x.textContent === '1');
      const r = d.getBoundingClientRect(); const o = { bubbles: true, pointerType: 'touch', isPrimary: true, clientX: r.x + 5, clientY: r.y + 5 };
      b.dispatchEvent(new PointerEvent('pointerdown', o)); b.dispatchEvent(new PointerEvent('pointerup', o));
      for (let i = 0; i < 3; i++) { d.dispatchEvent(new PointerEvent('pointerdown', o)); d.dispatchEvent(new PointerEvent('pointerleave', o)); } }""")
    print('typed', pg.inner_text('.bc-expr'))
    pg.tap('.page.basic .bc-k.eq'); pg.wait_for_timeout(200)
    got = pg.inner_text('.bc-expr'); print('answer', got); assert got == '3,868.5', got
    pg.screenshot(path='/tmp/basic_touch.png')
    # AC, ( ), % : (2+3)×4 = 20, then 50+10% = 55
    def keys(seq):
        for k in seq: pg.tap(f".page.basic .bc-k[aria-label='{k}']")
    keys(['AC', 'brackets', '2', '+', '3', 'brackets', '×', '4']); pg.tap('.page.basic .bc-k.eq')
    got = pg.inner_text('.bc-expr'); print('brackets', got); assert got == '20', got
    keys(['AC', '5', '0', '+', '1', '0', '%']); pg.tap('.page.basic .bc-k.eq')
    got = pg.inner_text('.bc-expr'); print('percent', got); assert got == '55', got
    pg.wait_for_timeout(1200)
    pg.reload(); pg.wait_for_timeout(3000)
    print(pg.evaluate("App.pages.map(p=>p.kind)"), pg.inner_text('.bc-tape'))
    print('errors', errs); assert not errs
