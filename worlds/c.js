import {make} from './c-kit.js'
import * as early from './c-neighbourhood.js'

import * as middle from './c-strange.js'

import * as last from './c-last.js'
const designs={...early,...middle,...last}
export function build(scene,spec){
  return designs[spec.id](make(scene,spec))
}
