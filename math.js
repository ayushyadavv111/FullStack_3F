function add(a, b) {
    return a + b;
}
export default add;

import { add } from './math.js';

console.log(add(10, 20));

export function add(a, b) {
    return a + b;
}