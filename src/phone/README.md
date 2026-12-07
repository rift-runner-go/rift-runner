# Phone signer bundle

`gnophone.js` (loaded by the game only when a phone key is used) is the official
`@gnolang/gno-js-client` + `@gnolang/tm2-js-client` bundled with esbuild from `entry.mjs`:

    npm i @gnolang/tm2-js-client @gnolang/gno-js-client esbuild
    echo "export default {}; export const randomBytes=n=>globalThis.crypto.getRandomValues(new Uint8Array(n));" > cshim.mjs
    npx esbuild entry.mjs --bundle --format=iife --global-name=GnoPhone --platform=browser --minify --alias:crypto=./cshim.mjs --outfile=gnophone.js

The game fetches the bundle, checks its SHA-256 (`GP_SHA` in `src/blocks/roundZ8_block.js`) and only then runs it.
