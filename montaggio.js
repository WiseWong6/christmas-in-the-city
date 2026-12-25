// 24 fps frame numbers are shared by the renderer, the viewer and the edit.
// All OUT points are exclusive.
const Score=(()=>{
 const movements=[
  [0,0,'大教堂广场'],
  [117,1,'水巷石桥'],
  [194,2,'雪山村镇'],
  [322,3,'拱廊商街'],
  [413,4,'老城石宫'],
  [528,5,'阶梯广场'],
  [605,6,'圣诞夜市'],
  [813,7,'玻璃长廊 · 入口'],
  [839,7,'玻璃长廊 · 穹顶'],
  [890,5,'阶梯广场 · 起稿与上色'],
  [1018,3,'拱廊商街 · 步行'],
  [1091,1,'水巷石桥 · 随船'],
  [1160,2,'雪山村镇 · 雪橇'],
  [1224,0,'大教堂广场 · 环绕'],
  [1326,0,'全城 · 入夜']
 ]
 const end=1435,fps=24
 const cuts=[...movements.map(x=>x[0]),end]
 const shots=movements.map(([start,site,title],i)=>({start,out:cuts[i+1],site,title}))
 const section=frame=>shots.findIndex(s=>frame<s.out)
 return {fps,end,shots,cuts,section}
})()
if(typeof module!=='undefined')module.exports=Score
