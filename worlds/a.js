import {atelier} from './a-workshop.js'
import * as spring from './a-spring.js'
import * as morning from './a-morning.js'
import * as noon from './a-noon.js'
import * as afternoon from './a-afternoon.js'
import * as evening from './a-evening.js'
const worlds={...spring,...morning,...noon,...afternoon,...evening}
export function build(scene,spec){
  return worlds[spec.id](atelier(scene,spec))
}
