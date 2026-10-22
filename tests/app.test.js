const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function app({demo=true,blocked=false,history}={}){
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const elements=new Map();
  function element(){return {textContent:'',innerHTML:'',style:{},children:[],handlers:{},classList:{add(){},remove(){},toggle(){}},appendChild(c){this.children.push(c);if(c.id)elements.set(c.id,c)},addEventListener(k,f){this.handlers[k]=f},querySelector(){return element()},getContext(){return {}}}}
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g))elements.set(id,element());
  const data=new Map(history?[['gwf_history',history]]:[]);let clock=10000;
  class Clock extends Date {static now(){return clock}}
  const context={Date:Clock,console,setTimeout(){},requestAnimationFrame(){},window:{WORKOUT_DEMO:demo},navigator:{language:'en-GB'},document:{documentElement:{},createElement:element,addEventListener(){},getElementById(id){assert.ok(elements.has(id),'Unknown ID '+id);return elements.get(id)}},localStorage:{getItem(k){if(blocked)throw Error('blocked');return data.get(k)??null},setItem(k,v){if(blocked)throw Error('blocked');data.set(k,v)},removeItem(k){data.delete(k)}}};
  const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  let source=scripts.at(-1).replace(/\}\)\(\);\s*$/, 'globalThis.api={state,EXERCISES,countRep,analyze,startWorkout,setExercise,saveSession,loadHistory,getTodayStats};})();');
  vm.runInNewContext(source,context);
  return {api:context.api,elements,advance(ms){clock+=ms}};
}
function rep(a,exercise='squat'){
  const ex=a.api.EXERCISES[exercise];
  for(const v of [175,45,175])a.api.countRep({kneeAngle:v,hipAngle:v,elbowAngle:v},ex);
}
test('app and demo initialise with blocked browser storage',()=>{for(const demo of [false,true]){const a=app({demo,blocked:true});assert.equal(a.api.state.reps,0)}});
test('rep requires active workout and initial extended position',()=>{const a=app();rep(a);assert.equal(a.api.state.reps,0);a.api.startWorkout();const ex=a.api.EXERCISES.squat;a.api.countRep({kneeAngle:45},ex);a.api.countRep({kneeAngle:175},ex);assert.equal(a.api.state.reps,0);rep(a);assert.equal(a.api.state.reps,1);a.api.countRep({kneeAngle:175},ex);assert.equal(a.api.state.reps,1)});
test('sets save actual reps and incremental durations once',()=>{const a=app();a.api.startWorkout();rep(a);rep(a);a.advance(3101);a.api.countRep({kneeAngle:175},a.api.EXERCISES.squat);let h=a.api.loadHistory();assert.equal(h.length,1);assert.equal(h[0].reps,2);assert.equal(h[0].sets,1);assert.equal(h[0].duration,3101);a.advance(5000);a.api.countRep({kneeAngle:175},a.api.EXERCISES.squat);assert.equal(a.api.loadHistory().length,1);rep(a);a.advance(3101);a.api.countRep({kneeAngle:175},a.api.EXERCISES.squat);h=a.api.loadHistory();assert.equal(h[1].reps,1);assert.equal(h[1].duration,8101);assert.equal(a.api.getTodayStats().reps,3)});
test('deadlift counts hip cycle with consistently bent knees',()=>{const a=app();a.api.setExercise('deadlift');a.api.startWorkout();for(const hip of [175,100,175])a.api.countRep({hipAngle:hip,kneeAngle:145},a.api.EXERCISES.deadlift);assert.equal(a.api.state.reps,1)});
test('switch saves pending reps and clears plank hold state and display',()=>{const a=app();a.api.startWorkout();rep(a);a.api.setExercise('plank');assert.equal(a.api.loadHistory()[0].exercise,'squat');a.api.countRep({hipAngle:175},a.api.EXERCISES.plank);a.advance(6000);a.api.countRep({hipAngle:150},a.api.EXERCISES.plank);assert.equal(a.api.loadHistory()[1].exercise,'plank');a.api.setExercise('curl');assert.equal(a.api.state.startTime,null);assert.equal(a.elements.get('rep-pill').textContent,'0')});
test('corrupt and unexpected stored history cannot break initialisation',()=>{for(const history of ['null','{}','[null,{}, {"exercise":"<img>","reps":1}]','broken'])assert.equal(app({history}).api.loadHistory().length,0)});
test('demo start, simulated controls and exercise chips run without media APIs',async()=>{const a=app();await a.elements.get('btn-start').handlers.click();for(const id of ['demo-top','demo-bottom','demo-top'])a.elements.get(id).handlers.click();assert.equal(a.api.state.reps,1);a.elements.get('demo-rest').handlers.click();assert.equal(a.api.loadHistory()[0].reps,1);a.elements.get('ex-selector').children.at(-1).onclick();assert.equal(a.api.state.exercise,'curl');assert.equal(a.api.state.workoutsLeft,3)});
test('build generates both pages with existing relative assets and offline demo',()=>{const r=require('node:child_process').spawnSync('node',['scripts/build.js'],{cwd:root,encoding:'utf8'});assert.equal(r.status,0,r.stderr);for(const name of ['index.html','demo.html']){const html=fs.readFileSync(path.join(root,'dist',name),'utf8');assert.match(html,/width=device-width/);assert.match(html,/width:100%;height:100%/);for(const [,url] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)){if(/^(?:[a-z]+:|#)/i.test(url))continue;assert.ok(!url.startsWith('/'),url);assert.ok(fs.existsSync(path.join(root,'dist',url.split(/[?#]/)[0])),url)}}const demo=fs.readFileSync(path.join(root,'dist/demo.html'),'utf8');assert.ok(!/<script[^>]*src=["']https?:/.test(demo));assert.match(demo,/WORKOUT_DEMO=true/);const m=JSON.parse(fs.readFileSync(path.join(root,'dist/manifest.json')));assert.equal(m.start_url,'./');assert.equal(m.scope,'./');assert.ok(!fs.readFileSync(path.join(root,'dist/sw.js'),'utf8').includes("ASSETS=['/'"))});

test('missing and degenerate keypoints reset tracking without counting',()=>{const a=app();a.api.startWorkout();rep(a);const before=a.api.state.reps;a.api.analyze([]);assert.equal(a.api.state.repState,'ready');assert.equal(a.api.state.reps,before);const points=['left_shoulder','left_hip','left_knee','left_ankle'].map(name=>({name,x:1,y:1,score:1}));a.api.analyze(points);assert.equal(a.api.state.repState,'ready');assert.equal(a.api.state.reps,before);assert.equal(a.elements.get('feedback').textContent,'Position body in frame')});
test('back tilt is measured separately from hip joint angle',()=>{const a=app();const points=[['left_shoulder',0,0],['left_hip',1,1],['left_knee',0,2],['left_ankle',1,3]].map(([name,x,y])=>({name,x,y,score:1}));a.api.analyze(points);assert.equal(a.api.state.angleCache.hipAngle,90);assert.equal(a.api.state.angleCache.backAngle,45)});
