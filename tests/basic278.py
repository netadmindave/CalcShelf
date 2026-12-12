from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':412,'height':860}); pg=c.new_page()
    pg.goto('http://localhost:8091/index.html'); pg.wait_for_timeout(2500)
    pg.evaluate("App.addPage('basic')"); pg.wait_for_timeout(300)
    pg.keyboard.type('12*3-4/8'); pg.keyboard.press('Enter'); pg.wait_for_timeout(1500)
    print(pg.inner_text('.bc-expr'))
    pg.reload(); pg.wait_for_timeout(3000)
    print([x.inner_text() for x in pg.query_selector_all('.tab')], pg.evaluate("App.pages.map(p=>p.kind)"), pg.inner_text('.bc-tape'))
