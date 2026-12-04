import type {Page} from 'playwright';
type GalleryContext=Pick<Page,'locator'|'evaluate'|'waitForFunction'>;
export async function selectedCategory(page:GalleryContext):Promise<string|null>{const root=page.locator('#category-jump');if(!await root.count())return null;return root.evaluate(el=>el.tagName==='SELECT'?(el as HTMLSelectElement).value:(el as HTMLElement).dataset.value??null);}
export async function selectCategory(page:GalleryContext,id:string,waitForReady=true):Promise<void>{
 const root=page.locator('#category-jump');
 if(await root.evaluate(el=>el.tagName==='SELECT'))await root.selectOption(id);
 else if(await root.getAttribute('data-value')!==id){const trigger=root.locator('.sop-select-trigger');if(await trigger.getAttribute('aria-expanded')!=='true')await trigger.click();await root.locator('.sop-select-popup [role=option][data-value="'+id+'"]').click();}
 if(waitForReady)await galleryReady(page);
}
export async function galleryReady(page: GalleryContext, expandAll = false): Promise<void> {
 // These are DOM state flags, not animation assertions. Poll on a timer so
 // background/unpainted contexts and busy material frames cannot starve readiness.
 // Category readiness includes cold Vite imports of up to 50 previews. Give it
 // the startup budget; individual input/ARIA assertions keep their shorter limit.
 await page.waitForFunction(() => {
  // A navigation can briefly remove the grid; absence is not a ready gallery.
  const grid=document.querySelector('#part-grid');
  return grid?.getAttribute('aria-busy') === 'false';
 }, undefined, {polling:100,timeout:120000});
 await page.waitForFunction(() => {
  if (!location.hash.startsWith('#part=')) return true;
  let id: string; try {id = decodeURIComponent(location.hash.slice(6));} catch {return true;}
  return [...document.querySelectorAll('#part-details[open] [data-preview-part]')].some(e => (e as HTMLElement).dataset.previewPart === id);
 }, undefined, {polling:100,timeout:120000});
 if (expandAll && !await page.evaluate(() => location.hash.startsWith('#part=')) && !await page.locator('#part-details[open]').count() && await page.locator('#category-jump').count() && await selectedCategory(page) === 'all') {
  // This helper verifies the complete collection. Real pointer pagination and
  // retained control state are covered by lazy-loading.browser.ts. Avoid scrolling
  // through every animated preview merely to prepare a count/source assertion.
  while (await page.locator('#load-more').isVisible()) {
   await page.locator('#load-more').evaluate(button=>(button as HTMLButtonElement).click());
   await galleryReady(page);
  }
 }
}
