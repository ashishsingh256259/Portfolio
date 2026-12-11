import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let server;
test.beforeAll(async()=>{server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173/')).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw new Error('Preview failed to start');});
test.afterAll(()=>server?.kill());
test('desktop renders, filters and resume works',async({page,request})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:4173/');await expect(page.getByRole('heading',{level:1})).toContainText('Ashish Singh');await expect(page.locator('#projects .project-card')).toHaveCount(9);await expect(page.locator('#featured-projects-grid .project-card')).toHaveCount(6);await expect(page.locator('#featured-projects-grid .project-card').first()).toContainText('UrbanPulse');await expect(page.locator('#additional-projects-grid .project-card')).toHaveCount(3);const pdf=await request.get('http://127.0.0.1:4173/Ashish_Singh_Resume.pdf');expect(pdf.ok()).toBeTruthy();expect((await pdf.body()).subarray(0,4).toString()).toBe('%PDF');expect(errors).toEqual([]);});
test('mobile menu and layout',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:4173/');await page.getByRole('button',{name:'Open menu',exact:true}).click();await expect(page.getByRole('dialog',{name:'Mobile navigation'})).toBeVisible();await page.getByRole('dialog',{name:'Mobile navigation'}).getByRole('link',{name:'Skills',exact:true}).click();await expect(page.locator('#mobileMenu')).toBeHidden();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();});


test('project search and scope filters work',async({page})=>{
 await page.goto('http://127.0.0.1:4173/');
 await page.getByRole('button',{name:'Additional',exact:true}).click();
 await expect(page.locator('#projects .project-card')).toHaveCount(3);
 await page.getByRole('searchbox',{name:'Search projects'}).fill('CouponDS');
 await expect(page.locator('#projects .project-card')).toHaveCount(1);
 await expect(page.locator('#projects .project-card')).toContainText('CouponDS');
 await page.getByRole('searchbox',{name:'Search projects'}).fill('no-such-project-xyz');
 await expect(page.getByText('No matching projects.')).toBeVisible();
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('#projects .project-card')).toHaveCount(9);
});
test('hero icons remain bounded at small and desktop widths',async({page})=>{
 for(const width of [320,360,390,768,1440]){
  await page.setViewportSize({width,height:844});
  await page.goto('http://127.0.0.1:4173/');
  const icons=await page.locator('.hero-btns > a > svg').evaluateAll(nodes=>nodes.map(n=>({width:n.getBoundingClientRect().width,height:n.getBoundingClientRect().height})));
  expect(icons).toHaveLength(3);for(const icon of icons){expect(icon.width).toBeLessThanOrEqual(18);expect(icon.height).toBeLessThanOrEqual(18);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  await expect(page.locator('.hero-showcase')).toBeVisible();
 }
});

test('Student OS appears in featured projects with correct links',async({page})=>{await page.goto('http://127.0.0.1:4173/');const card=page.locator('#featured-projects-grid .project-card').filter({hasText:'The Student OS'});await expect(card).toHaveCount(1);await expect(card.locator('.project-btn.live')).toHaveAttribute('href','https://the-student-os-seven.vercel.app/');await expect(card.locator('.project-btn.code')).toHaveAttribute('href','https://github.com/ashishsingh256259/the-student-os');});

test('cinematic doors open and reveal actual project links',async({page})=>{
 await page.goto('http://127.0.0.1:4173/');
 const door=page.locator('.world-door').filter({hasText:'Student experience'});
 await expect(door).toHaveAttribute('aria-expanded','false');
 await door.click();await expect(door).toHaveAttribute('aria-expanded','true');
 const detail=page.locator('#world-detail');
 await expect(detail.getByRole('link',{name:/The Student OS/})).toHaveAttribute('href','https://the-student-os-seven.vercel.app/');
 await expect(detail.getByRole('link',{name:/UniConnect/})).toBeVisible();
 await door.click();await expect(detail).toBeHidden();
});
test('showcase, timeline, role selection and theme are interactive',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('http://127.0.0.1:4173/');
 await page.getByRole('button',{name:'AI/ML student',exact:true}).click();
 await expect(page.locator('.role-paper strong')).toHaveText('AI/ML student');
 await page.getByRole('group',{name:'Choose project showcase'}).getByRole('button',{name:/FORGE/}).click();
 await expect(page.locator('.spotlight-copy h3')).toHaveText('FORGE');
 await expect(page.locator('.spotlight-actions').getByRole('link',{name:/Open project/})).toHaveAttribute('href','https://forgee-mentor.vercel.app/');
 await page.getByRole('button',{name:'2027–29',exact:true}).click();
 await expect(page.locator('.year-display')).toContainText('PLANNED / FUTURE');
 await page.getByRole('button',{name:'Switch to light theme'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-portfolio-theme','light');
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-portfolio-theme','light');
 await page.getByRole('button',{name:'Switch to dark theme'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-portfolio-theme','dark');
});
test('interactive door is usable by keyboard on mobile',async({page})=>{
 await page.setViewportSize({width:320,height:760});await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:4173/');
 const door=page.locator('.world-door').filter({hasText:'AI & intelligence'});
 await door.focus();await page.keyboard.press('Enter');
 await expect(door).toHaveAttribute('aria-expanded','true');
 await expect(page.locator('#world-detail').getByRole('link',{name:/UrbanPulse/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
