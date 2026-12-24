from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
with sync_playwright() as p:
    browser=p.chromium.launch(**({'executable_path':os.environ['BROWSER_PATH']} if 'BROWSER_PATH' in os.environ else {}))
    page=browser.new_page(viewport={'width':1200,'height':900})
    requests=[]
    page.on('request',lambda r: requests.append(r.url))
    page.goto((root/'index.html').as_uri())
    def expect_state(label):
        assert page.locator('#status').inner_text()==label, page.locator('#status').inner_text()
    page.click('#exampleCorrect'); expect_state('Declared sheet size matches')
    page.click('#examplePx'); expect_state('Declared sheet size differs'); assert '75%' in page.locator('#ratio').inner_text()
    page.select_option('#dpi','72');expect_state('Declared sheet size matches')
    page.click('#exampleUnknown');expect_state('More evidence needed')
    page.set_input_files('#file',str(root/'examples/one-inch.svg'));page.wait_for_function("document.querySelector('#status').textContent==='Declared sheet size matches'")
    page.fill('#expectedW','2');expect_state('Declared sheet size differs')
    page.fill('#expectedW','');expect_state('More evidence needed')
    page.click('#exampleCorrect');page.fill('#tolerance','-1');expect_state('More evidence needed')
    page.fill('#tolerance','0.1')
    checks=page.evaluate("""() => {const svg=(attrs,body='')=>'<svg xmlns="http://www.w3.org/2000/svg" '+attrs+'>'+body+'</svg>';const test=(x,y)=>JSON.stringify(x)===JSON.stringify(y);return [
      test(lengthMm('72pt',96),25.4),test(lengthMm('96px',96),25.4),test(lengthMm('1in',96),25.4),
      test(lengthMm('1e-500in',96),null),test(lengthMm('Infinityin',96),null),test(lengthMm('100%',96),null),
      test(lengthMm('-1in',96),null),test(lengthMm('0in',96),null),
      Boolean(inspect('<svg>',96).error),Boolean(inspect('<!DOCTYPE svg>'+svg('width="1in" height="1in"'),96).error),
      Boolean(inspect(svg('width="1in" height="1in" style="width:2in"'),96).error),
      Boolean(inspect(svg('width="1in" height="1in"','<style>svg{width:2in}</style>'),96).error),
      Boolean(inspect(svg('width="1in" height="1in" viewBox="0 0 0 72"'),96).error),
      inspect(svg('width="2in" height="1in" viewBox="0 0 72 72"'),96).warnings.some(x=>x.includes('aspect ratios')),
      inspect(svg('width="1in" height="1in"','<script>window.pwned=true</script>'),96).width===25.4&&!window.pwned,
      evaluate(inspect(svg('width="1in" height="1in"'),96),25.4,25.4,0).state==='match',
      evaluate(inspect(svg('width="1in" height="1in"'),96),NaN,25.4,0).state==='unknown'
    ]}""")
    assert all(checks),checks
    page.click('#examplePx')
    page.screenshot(path=str(root.parent/'cutcheck-preview.png'),full_page=True)
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.screenshot(path=str(root.parent/'cutcheck-mobile.png'),full_page=True)
    assert not any(u.startswith(('http:','https:')) for u in requests),requests
    print('PASS: 17 core assertions, 8 interactive assertions, mobile overflow and zero HTTP requests.')
    browser.close()
