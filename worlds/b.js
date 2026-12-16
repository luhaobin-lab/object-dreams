import {press} from './b-kit.js'
import {cassette,skate,lemon,fan,telescope} from './b-day.js'
import {pig,comb,flute,key,tin} from './b-dusk.js'
import {hourglass,record,typewriter,zipper,signal} from './b-night.js'
const scenes=[cassette,skate,lemon,fan,telescope,pig,comb,flute,key,tin,hourglass,record,typewriter,zipper,signal]
export function build(scene,spec){return scenes[Number(spec.id.slice(1))-1](press(scene,spec))}
