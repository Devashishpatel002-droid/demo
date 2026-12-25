# TextUtils

Extract the ZIP and open the folder containing package.json in VS Code.
Use Node.js 22.12+ or 24 LTS. In Terminal → New Terminal, run:

    npm install
    npm run dev

Open the Local URL printed by Vite. To stop the server, press Ctrl+C.

## Production

Run `npm run build` and then `npm run preview` for a local check.
For static hosting, publish the contents of dist. The relative asset paths
and hash routes (e.g. #/about) support hosting under a repository subfolder.

## Notes

Bootstrap CSS is installed through npm. The mobile menu uses React state.
No Bootstrap CDN or additional script is needed. The editor keeps text when
you visit About, and refreshing clears it. Clipboard access requires browser
permission and HTTPS or localhost. If copying fails, use the manual copy shortcut.
