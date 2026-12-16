import {entries as a} from './worlds/a-meta.js'
import {entries as b} from './worlds/b-meta.js'
import {entries as c} from './worlds/c-meta.js'

const legacy=[
 ['camera','相机','云端全家福','一直想给一家人拍张合照。','按快门，让餐厅飞向相片。',871,'open'],
 ['shell','海螺','涨潮','开窗时小心，海会涨上来。','推开窗户，让鲸鱼游过公寓。',951,'room'],
 ['school','退格键','留级','删掉一个字，就能再小一岁。','退格会把学生变小。',789,'hall'],
 ['clock','闹钟','昨日夜车','我不想再叫醒任何人。','把列车往回拨九分钟。',742,'tunnel'],
 ['phone','电话','凌晨百货','只有背过身时，橱窗才肯挪动。','移开视线，模特就会换位置。',629,'city']
].map(([id,subject,subtitle,story,rule,seed,space])=>({id,subject,title:subject+'的'+subtitle+'梦',story,rule,seed,space}))
const [cam,shell,school,clock,phone]=legacy
const all=[cam,...a.slice(0,8),shell,...a.slice(8),...b.slice(0,5),school,...b.slice(5,11),clock,...b.slice(11),...c.slice(0,4),phone,...c.slice(4)]
export const ids=[],specs=new Map(),titles=Object.create(null)
export function register(spec){
  if(specs.has(spec.id))return
  ids.push(spec.id)
  specs.set(spec.id,spec)
  titles[spec.id]=spec.title
}
all.forEach((s,i)=>register({...s,intensity:Math.round(100*i/(all.length-1)),num:i+1}))

