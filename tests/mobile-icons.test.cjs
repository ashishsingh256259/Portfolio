const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
test('hero CTA icons have intrinsic dimensions and cannot flex-grow',()=>{
 const app=readFileSync('src/App.jsx','utf8');
 const hero=app.slice(app.indexOf('<div className="hero-btns">'),app.indexOf('<div className="hero-social">'));
 const icons=hero.match(/<svg\b[^>]*>/g)||[];
 assert.equal(icons.length,3);
 for(const icon of icons){assert.match(icon,/width="18"/);assert.match(icon,/height="18"/);assert.match(icon,/aria-hidden="true"/);}
 const css=readFileSync('src/styles.css','utf8');
 const rule=css.match(/\.hero-btns > a > svg\s*\{([^}]+)\}/);
 assert.ok(rule);assert.match(rule[1],/width:\s*18px/);assert.match(rule[1],/height:\s*18px/);assert.match(rule[1],/flex:\s*0 0 18px/);
});
