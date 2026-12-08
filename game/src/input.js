export function createInput(canvas){
 const keys=new Set();let pressed=new Set(),pointer=null;
 window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(!keys.has(e.code))pressed.add(e.code);keys.add(e.code)});
 window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
 canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*640}});
 canvas.addEventListener('pointerdown',()=>{pressed.add('Enter')});
 return {held:k=>keys.has(k),take:k=>{const v=pressed.has(k);pressed.delete(k);return v},move(){return {x:(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0),y:(keys.has('ArrowDown')||keys.has('KeyS')?1:0)-(keys.has('ArrowUp')||keys.has('KeyW')?1:0)}},aim:()=>pointer,clear:()=>{pressed.clear()}};
}
