import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const output='website-test-results';
await mkdir(output,{recursive:true});
const browser=await chromium.launch();
const errors=[];
try {
  const context=await browser.newContext({
    viewport:{width:1440,height:1000},deviceScaleFactor:1,reducedMotion:'reduce',
    locale:'en-US',permissions:['clipboard-read','clipboard-write']
  });
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
  page.on('response',response=>{if(response.status()>=400)errors.push(`${response.status()} ${response.url()}`)});
  await page.goto('http://127.0.0.1:4173/.github/',{waitUntil:'networkidle'});
  await page.locator('#main').waitFor();

  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'desktop horizontal overflow');

  assert.deepEqual(await page.locator('img[src]').evaluateAll(async images=>{
    await Promise.all(images.map(image=>{image.loading='eager';return image.decode().catch(()=>{})}));
    return images.filter(image=>!image.complete||!image.naturalWidth).map(image=>image.src);
  }),[],'broken images');

  assert.deepEqual(await page.locator('a[href^="#"]').evaluateAll(links=>links.map(link=>link.getAttribute('href')).filter(href=>href!=='#'&&!document.getElementById(href.slice(1)))),[],'missing section anchors');

  assert.equal(await page.locator('#apps + #more + #compat').count(),1);
  assert.equal(await page.locator('#apps .shot-real > img').count(),9);
  assert.equal(await page.locator('.compat-panel .compat-cols li').count(),6,'the compatibility panel lists six distribution entries');
  assert.ok(await page.locator('#guide-link').isVisible());
  assert.match(await page.locator('.compat-panel-title').innerText(), /NextKDE 0\.2\.0/);
  assert.equal(await page.locator('#desktop.themes').count(),1);

  // The main navigation scrolls away with the page. Footer anchors still work.
  assert.equal(await page.locator('body > nav').count(),0);
  await page.locator('.nav-links a[href="#apps"]').click();
  assert.ok(Math.abs((await page.locator('#apps').boundingBox()).y)<8);
  const suite = page.locator('.themes + #apps .suite-track');
  const appSources = await suite.locator('figure').evaluateAll(figures => figures.map(figure => [
    figure.querySelector('img').getAttribute('src').split('/').pop().split('.')[0],
    figure.querySelector('figcaption a').href
  ]));
  const github = 'https://github.com/NextKde/';
  const shared = `${github}kos-apps/tree/main/apps/org.nextks.`;
  assert.deepEqual(appSources, [
    ['notes', `${github}NkNotes`], ['photos', `${github}NkPhotos`], ['music', `${github}NkMusic`],
    ['calendar', `${shared}calendar`], ['todo', `${shared}calendar`], ['calculator', `${shared}calculator`],
    ['weather', `${shared}weather`], ['mail', `${github}NkMail`], ['shot', `${github}NkShot`]
  ], 'each screenshot links to its source');
  const alternateGuide = page.locator('[data-i18n="fOtherGuide"]');
  assert.match(await alternateGuide.getAttribute('href'), /GettingStarted\.zh-CN\.md$/);
  const localizedLinks = page.locator('a[data-en-href]');
  assert.ok(await localizedLinks.evaluateAll(links => links.every(a => a.getAttribute('href') === a.dataset.enHref)));
  await page.locator('.suite-controls button').last().click();
  assert.ok(await suite.evaluate(el=>el.scrollLeft>0));
  await suite.press('Home');
  assert.equal(await suite.evaluate(el=>el.scrollLeft),0);
  await page.locator('.footer a[href="#compat"]').click();
  assert.ok(Math.abs((await page.locator('#compat').boundingBox()).y)<8);

  // With reduced motion, the posters should work before loading any video.
  await page.evaluate(()=>scrollTo(0,0));
  const reel=page.locator('.reel');
  const dots=page.locator('.dot');
  const clips=reel.locator('video');
  const toggle=page.locator('.reel-toggle');
  assert.equal(await dots.count(),8);
  assert.deepEqual(await clips.evaluateAll(nodes=>nodes.map(v=>v.dataset.src.split('/').pop().split('?')[0])),[
    'Widgets.mp4','Wallpaper-Preview.mp4','Fullscreen.mp4','Stage-Manager.mp4',
    'Dock.mp4','Control-Center.mp4','Launcher.mp4','Spatial-Wallpaper.mp4'
  ]);
  assert.equal(await clips.evaluateAll(nodes=>nodes.every(v=>v.paused&&!v.currentSrc&&v.muted)),true);
  await clips.evaluateAll(nodes=>Promise.all(nodes.map(v=>{
    const poster=new Image();
    poster.src=v.poster;
    return poster.decode();
  })));
  await dots.nth(2).click();
  assert.equal(await dots.nth(2).getAttribute('aria-current'),'true');
  const selected=await reel.locator('.clip').nth(2).boundingBox();
  const track=await reel.boundingBox();
  assert.ok(Math.abs(selected.x+selected.width/2-track.x-track.width/2)<1,'selected slide is centred');
  await page.keyboard.press('ArrowRight');
  assert.equal(await dots.nth(3).getAttribute('aria-current'),'true');
  await page.keyboard.press('Home');
  assert.equal(await dots.first().getAttribute('aria-current'),'true');
  assert.equal(await page.locator('.dot[aria-current]').count(),1);
  assert.equal(await toggle.getAttribute('aria-label'),'Play videos');
  await toggle.click();
  await page.waitForFunction(()=>document.querySelector('.reel video').currentTime>0);
  assert.equal(await toggle.getAttribute('aria-label'),'Pause videos');
  await toggle.click();
  assert.equal(await clips.first().evaluate(video=>video.paused),true);

  // The primary UI language decides the page language, exactly as the
  // desktop does: en-US here, so English is the start-up copy.
  assert.equal(await page.locator('html').getAttribute('lang'),'en','an English system starts in English');
  assert.match(await page.locator('h1').innerText(),/Explore what’s new for NextKDE/);
  assert.match(await page.locator('.clip figcaption').first().innerText(),/Add a music widget/);
  assert.equal(await page.locator('html').getAttribute('data-lang-pending'),null,'the language gate must clear');

  // Compare real desktops and settings at the same divider position.
  const divider=page.locator('.theme-stage');
  const settings=page.locator('.theme-modes [data-view="settings"]');
  await divider.scrollIntoViewIfNeeded();
  assert.equal(await divider.getAttribute('aria-valuenow'),'50');
  assert.equal(await divider.locator('img').count(),4);
  await divider.press('Shift+ArrowLeft');
  assert.equal(await divider.getAttribute('aria-valuenow'),'40');
  await settings.click();
  assert.equal(await settings.getAttribute('aria-pressed'),'true');
  assert.equal(await divider.getAttribute('aria-valuenow'),'40');
  assert.equal(await divider.locator('.theme-settings').first().evaluate(el=>getComputedStyle(el).opacity),'1');
  await page.locator('.themes [data-split="100"]').click();
  assert.equal(await divider.getAttribute('aria-valuenow'),'100');
  await divider.press('Escape');
  assert.equal(await divider.getAttribute('aria-valuenow'),'50');
  await page.locator('.theme-modes [data-view="desktop"]').click();

  // Copy button writes the command
  await page.locator('#copy-install').click();
  assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/kosctl update/,'copy button must put the install command on the clipboard');

  // Switching to Chinese rewrites the page and its links
  await page.locator('#language').click();
  assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
  assert.match(await page.locator('h1').innerText(),/探索 NextKDE 新功能/);
  assert.match(await page.locator('.clip figcaption').first().innerText(),/添加音乐组件/);
  assert.ok((await page.locator('#install-link').getAttribute('href')).endsWith('GettingStarted.zh-CN.md'));
  assert.ok((await page.locator('#guide-link').getAttribute('href')).endsWith('GettingStarted.zh-CN.md'));
  assert.match(await alternateGuide.getAttribute('href'), /GettingStarted\.md$/);
  assert.ok(await localizedLinks.evaluateAll(links => links.every(a => a.getAttribute('href') !== a.dataset.enHref)));

  // The choice is remembered across a reload
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN','an explicit choice survives a reload');
  assert.equal(await page.locator('html').getAttribute('data-lang-pending'),null);
  await page.locator('#language').click();
  assert.ok((await page.locator('#install-link').getAttribute('href')).endsWith('GettingStarted.md'));

  await page.evaluate(()=>scrollTo(0,0));
  await page.screenshot({path:`${output}/desktop.png`,fullPage:true});

  // White slides give the recording one full dimension and the caption the rest.
  for (const [width,height,axis] of [[1920,1080,'width'],[1366,768,'height'],[390,844,'width']]) {
    await page.setViewportSize({width,height});
    for (const name of ['widgets','fullscreen','stage']) {
      const card=reel.locator(`.clip-${name}`);
      const box=await card.boundingBox();
      const media=await card.locator(name==='fullscreen'?'.ipad-frame':'video').boundingBox();
      const caption=await card.locator('figcaption').boundingBox();
      assert.ok(box.width<=1260.1,'large screen slide width');
      assert.ok(Math.abs(box[axis]-media[axis])<=(name==='fullscreen'?33:1),`${name} fills ${axis}`);
      assert.ok(media.x+media.width<=caption.x+1||media.y+media.height<=caption.y+1,`${name} caption clears video`);
    }
  }
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'mobile horizontal overflow');
  assert.equal(await reel.locator('.clip').first().evaluate(el=>getComputedStyle(el).borderRadius),'28px');
  assert.ok((await reel.locator('.clip').nth(1).boundingBox()).x<390,'peek of next clip');
  await page.locator('.nav-menu').click();
  assert.ok(await page.locator('.nav-links').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(!await page.locator('.nav-links').isVisible());
  await page.evaluate(()=>scrollTo(0,0));
  await page.screenshot({path:`${output}/mobile.png`,fullPage:true});

  assert.deepEqual(errors,[],'browser errors');
  console.log('PASS: assets, anchors, app screenshots, anchor offsets, video reel (posters, keyboard, dots, playback), install copy, OS-language default with a remembered switch, and desktop/mobile layout');
} catch(error) {
  await writeFile(`${output}/failure.txt`,`${error.stack}\n${errors.join('\n')}`);
  throw error;
} finally {
  await browser.close();
}
