(function(root){'use strict';
const MAP=[
'#####################',
'#o........#........o#',
'#.###.###.#.###.###.#',
'#...................#',
'#.###.#.#####.#.###.#',
'#.....#...#...#.....#',
'#####.###.#.###.#####',
'#......... .........#',
'#.###.#.#####.#.###.#',
'#.....#...G...#.....#',
'#####.#.#...#.#.#####',
'#.........P.........#',
'#.###.###.#.###.###.#',
'#o........#........o#',
'#####################'];
const DIRS={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
const key=(x,y)=>`${x},${y}`;
const same=(a,b)=>a.x===b.x&&a.y===b.y;
function walkable(x,y,map=MAP){return y>=0&&y<map.length&&x>=0&&x<map[y].length&&map[y][x]!=='#';}
function neighbours(p,map=MAP){return Object.entries(DIRS).map(([dir,[dx,dy]])=>({x:p.x+dx,y:p.y+dy,dir})).filter(n=>walkable(n.x,n.y,map));}
// Queue-based BFS: returns the first step on a shortest route.
function shortestStep(start,target,map=MAP){if(same(start,target))return null;const seen=new Set([key(start.x,start.y)]),q=[{...start,first:null}];for(let i=0;i<q.length;i++){const p=q[i];for(const n of neighbours(p,map)){const k=key(n.x,n.y);if(seen.has(k))continue;seen.add(k);const first=p.first||n;if(same(n,target))return first;q.push({...n,first});}}return null;}
function nearest(p,map=MAP){let best=null,d=Infinity;for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++)if(walkable(x,y,map)){let v=Math.abs(x-p.x)+Math.abs(y-p.y);if(v<d){d=v;best={x,y};}}return best;}
const MODES={easy:{step:165,ghostEvery:3,smart:.45,power:48},normal:{step:135,ghostEvery:2,smart:.78,power:50},hard:{step:110,ghostEvery:1,smart:.90,power:60}};
const START={x:10,y:11},SPAWNS=[{x:10,y:9},{x:9,y:9},{x:11,y:9},{x:10,y:7}];
class Game{
 constructor(mode='normal',rng=Math.random){this.mode=MODES[mode]?mode:'normal';this.config=MODES[this.mode];this.rng=rng;this.score=0;this.lives=3;this.level=1;this.status='playing';this.events=[];this.resetLevel();}
 resetLevel(){this.pellets=new Map();MAP.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='.'||c==='o')this.pellets.set(key(x,y),c);}));this.resetPositions();}
 resetPositions(){this.player={...START,dir:'left'};this.wanted='left';this.ghosts=SPAWNS.map((p,i)=>({...p,home:{...p},id:i,delay:i*5}));this.power=0;this.ticks=0;this.grace=12;this.combo=0;}
 setDirection(dir){if(DIRS[dir])this.wanted=dir;}
 ghostStep(g){const opts=neighbours(g);if(!opts.length)return g;let choice;const [dx,dy]=DIRS[this.player.dir]||[0,0];const target=g.id===1?nearest({x:this.player.x+dx*4,y:this.player.y+dy*4}):g.id===2?nearest({x:this.player.x-dx*3,y:this.player.y-dy*3}):this.player;
 if(this.power>0){choice=opts.sort((a,b)=>(Math.abs(b.x-this.player.x)+Math.abs(b.y-this.player.y))-(Math.abs(a.x-this.player.x)+Math.abs(a.y-this.player.y)))[0];}else if(this.rng()<Math.min(.98,this.config.smart+(this.level-1)*.035))choice=shortestStep(g,target);if(!choice)choice=opts[Math.floor(this.rng()*opts.length)];return {...g,x:choice.x,y:choice.y};}
 collide(oldPlayer,oldGhosts){if(this.grace>0)return false;for(let i=0;i<this.ghosts.length;i++){const g=this.ghosts[i];if(g.delay>0)continue;const crossed=same(oldPlayer,g)&&same(this.player,oldGhosts[i]);if(same(this.player,g)||crossed){if(this.power>0){this.combo++;this.score+=200*2**Math.min(3,this.combo-1);this.ghosts[i]={...g,...g.home,delay:18};this.events.push('ghost');}else{this.lives--;this.events.push('hit');if(!this.lives)this.status='lost';else this.resetPositions();return true;}}}return false;}
 tick(){this.events=[];if(this.status!=='playing')return this.events;this.ticks++;if(this.grace>0)this.grace--;if(this.power>0&&--this.power===0)this.combo=0;const oldPlayer={...this.player},oldGhosts=this.ghosts.map(g=>({...g}));const opts=neighbours(this.player);const n=opts.find(v=>v.dir===this.wanted)||opts.find(v=>v.dir===this.player.dir);if(n)this.player=n;
 const k=key(this.player.x,this.player.y),pellet=this.pellets.get(k);if(pellet){this.pellets.delete(k);this.score+=pellet==='o'?50:10;this.events.push(pellet==='o'?'power':'pellet');if(pellet==='o'){this.power=this.config.power;this.combo=0;}}
 // Check collisions before and after ghosts move, including crossing paths.
 if(this.collide(oldPlayer,oldGhosts))return this.events;
 this.ghosts=this.ghosts.map(g=>g.delay>0?{...g,delay:g.delay-1}:this.ticks%this.config.ghostEvery===0?this.ghostStep(g):g);
 if(this.collide(oldPlayer,oldGhosts))return this.events;
 if(this.pellets.size===0){this.level++;this.score+=500;this.events.push('level');this.resetLevel();}return this.events;}
}
const api={MAP,DIRS,MODES,Game,walkable,neighbours,shortestStep,nearest,key};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Maze=api;
})(typeof globalThis!=='undefined'?globalThis:this);
