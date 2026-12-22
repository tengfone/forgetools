// svgo's platform-independent core, imported directly. Its prebuilt browser bundle
// (dist/svgo.browser.js) has an old css-what compiled in, which npm overrides can't patch.
declare module 'svgo/lib/svgo.js' {
  export { optimize } from 'svgo';
}
