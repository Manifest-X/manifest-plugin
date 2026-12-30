# Manifest X

Build and publish websites and apps live with your AI assistant, just by asking.

Includes free hosting with your custom domains, preview links to share before
going live, and visitor analytics. Works with frameworks like React, plain
HTML, or the open-source Manifest framework that's optimized for SEO/AEO,
localization, and performance.

What you can ask your assistant to do:

- Build a new site or app and share a preview link
- Edit the page yourself in the local preview (projects built on the Manifest
  framework)
- Publish live to the web or prepare it for app stores
- Connect your own domain, with HTTPS set up automatically
- See how many people visited, which pages they read, and where they came from
- Roll back to an earlier version and invite teammates (Manifest Pro)
- Publish any project that builds to static files: Manifest, React, Vite,
  Astro, plain HTML, and more
- Works in a chat app or a coding agent. Your free Manifest account is
  created the first time you connect.

Manifest Pro also adds all-time analytics and removes the "Made with Manifest"
badge that free-plan sites show.

## Try it

- "Build a landing page for my product and put it online with Manifest."
- "Build this Vite app and give me a Manifest preview link to share." Then `/mnfst:publish` to take it live.
- "Connect www.example.com to my Manifest site."
- `/mnfst:status` for a plain-English summary of what's live and what's in preview.

## What it installs

- **The Manifest connector**, a remote MCP server at
  `https://mcp.manifestx.dev/mcp`. It provides the publishing, hosting, domain,
  and team tools.
- **Skills** that tell the assistant when and how to use those tools, plus authoring
  skills for projects built on the Manifest framework.
- **Commands**: `/mnfst:preview`, `/mnfst:sync`, `/mnfst:staging`,
  `/mnfst:publish`, `/mnfst:status`. Plain language works the same ("put
  it on the web to review", "take it live").

The skills and commands act only in Manifest projects: a project with a
Manifest `.mcp.json`, Manifest hosting recorded in its instructions file (`CLAUDE.md` or
`AGENTS.md`), a Manifest
framework `manifest.json` or `manifest.theme.css`, or when you ask for Manifest
by name. Having the connector installed isn't enough to trigger them.

## Get started

Interactive use needs no API key. Once the plugin is installed and connected,
ask your assistant to "get started with Manifest" and the `manifest-setup`
skill walks through the first publish or first build.

The local preview, publishing from your computer and the starter template run
with `npx`, so they need [Node.js](https://nodejs.org) 18 or later. Two
optional steps need a newer one: installing Tailwind's command-line tool for
rendering on your computer needs Node.js 20 or later, and packaging a native
app needs Node.js 22 or later. Without Node.js, your assistant can still build
the site and publish it straight from the conversation, and use a staging link
in place of a local preview.

## In Claude

### Install

- **Claude (web and desktop):** open **Plugins > Add > Add marketplace > Add
  from a repository**, paste `https://github.com/Manifest-X/manifest-plugin`,
  select **Sync**, then **Add** next to **Manifest X**.
- **Claude Code (terminal):** run `/plugin` and find Manifest X in the directory,
  or add this repository as a marketplace:

  ```
  /plugin marketplace add Manifest-X/manifest-plugin
  /plugin install mnfst@mnfst
  ```

### Connect and sign in

- **Claude chat and Cowork:** open **Plugins**, select **Manifest X**, then
  **Finish setup**. A browser sign-in follows; if you don't have a Manifest
  account yet, you can create one there. On Team and Enterprise plans, an
  Owner may need to add the plugin for the organization first.
- **Claude Code:** run `/mcp`, choose the Manifest server, and authenticate.

### Commands and publishing

In Claude chat the commands load as skills. In Claude Code, publishing uploads
the project's build from your computer. In Claude chat, where there is no
shell, Claude builds in its code sandbox and sends the files in the publish
call; larger projects need the Code tab in the Claude desktop app, or Claude
Code.

## In other apps

The same skills and connector work in other AI apps that support plugins. After
you add the plugin, connect Manifest and sign in:

- **ChatGPT:** open **Settings > Plugins**, select **Manifest**, then
  **Connect**.
- **Codex:** open **Settings > MCP servers**, then **Authenticate** next to
  Manifest.
- **Grok Build:** open **Customize**, filter by **MCPs**, then **Authenticate**
  next to Manifest.

Each opens the same browser sign-in, where you can create a Manifest account if
you don't have one. The commands also work in plain language ("start a
preview", "take it live").

## What Manifest hosts

Manifest hosts projects that run in the browser: static sites and single-page
apps. It does not run server code such as server-side rendering, API routes, or
backends; an existing backend keeps running where it is, and the published site
calls it as before. Native apps are packaged from the same project.

With a shell on your computer, publishing uploads the project's build from it.
In a chat app with no shell, the assistant builds in its code sandbox and
sends the files in the publish call; larger projects need an agent with a shell
and the project folder.

## On your published site

- **Badge (free plan).** Every page Manifest hosts on the free plan (live,
  staging, and custom domains) shows a small "Made with Manifest" badge in the
  bottom corner that links to manifestx.dev. Manifest Pro removes it.
- **Analytics.** Hosted pages load Cloudflare Web Analytics, which counts visits
  without cookies, unless you turn analytics off for the project.
- **Showcase.** Free projects are public by default, and Manifest may feature
  one on its website. Manifest Pro can make a project private.

## Manifest's own promotion

Manifest adds promotion for its own paid plan and services in these places,
and nowhere else. Results carry no affiliate links.

- **On hosted pages (free plan):** a small "Made with Manifest" badge in the
  bottom corner of every page Manifest hosts, linking to manifestx.dev.
  Manifest Pro removes it.
- **In tool results and descriptions:** when you ask for something that is
  part of Manifest Pro (rollback, teammates, private listing, all-time
  analytics, badge removal), the result says so and, where the app allows
  checkout, names the upgrade tool. Asking about plans returns what Pro adds.
  The publish tools' descriptions mention the free-plan badge.
- **In the local preview's editor:** for a project on the free plan, the
  preview shows the same badge, and the editor's menu has an **Upgrade to Pro**
  link. The menu and help also link to the Manifest docs and website.
- **In skills:** `manifest-setup` mentions the badge on a project's first
  publish. `manifest-help` offers a build by the Manifest
  team, a paid service, only when you ask for a person to build or finish your
  project.

## What Manifest's tools can do

The assistant uses these only when you ask for the task they serve. Tools that
change something say so in their descriptions.

- **Publish or change a live site:** publish, publish files, promote staging to
  live, roll back (Pro), set the free address (the old one stops working), add
  or remove a custom domain, turn server prerendering on or off, set showcase
  visibility, turn analytics on or off. Each publish replaces the site, and
  older deployments beyond the most recent few are deleted.
- **Send something on your behalf:** invite a teammate (Pro; emails them a
  sign-in link and creates their free account), ask the Manifest team for help
  (after you approve the message), and form submissions or site payments
  notifications to the email or webhook you set.
- **Delete:** form submissions, a site's AI-assistant setup, saved payment
  credentials, a teammate, or a custom domain, when you ask.
- **Payments:** start a Manifest Pro checkout or open billing (project owner
  only); set up payments on your own site (staging takes test payments unless
  you switch on live mode for up to 72 hours); set up an AI assistant on your
  site, which uses your own Anthropic API key. The assistant never makes,
  approves, or refunds a payment: your buyers pay on your payment provider's own
  page, and refunds are made in the provider's dashboard.
- **Keys and credentials:** payment-provider credentials, your Anthropic API
  key and your Turnstile secret are never asked for in chat. The tool returns a
  one-time link (30 minutes) to a page on `mcp.manifestx.dev` where you type
  them; Manifest checks them with the provider, stores them encrypted, and
  emails the project owner when they change.
- **Access:** create a project, choose which project a chat works on, rotate a
  project key, and remove a teammate.

## Skills

Setup and publishing (projects published with Manifest):

- `manifest-setup`: connect, sign in, and make a first publish or first build.
- `manifest-workflow`: how staging, publishing, promotion, and hosting detection work.
- `manifest-deploy`: choose or change hosting, custom domains, and build settings.
- `manifest-github`: put a project on GitHub and bring teammates in.
- `manifest-qa`: drive the site like a user and check it before publishing.
- `manifest-help`: ask the Manifest team to build or finish a project for you.
- `manifest-payments`: take payments, deposits, or orders on your Manifest-hosted site through your own provider (Worldpay today).
- `manifest-workspace`: previews for a folder holding several Manifest projects (Claude Code).

Authoring (projects built on the Manifest framework):

- `manifest-framework`: framework primer and authoring rules.
- `manifest-page`: add, rename, or remove pages, including data-driven pages.
- `manifest-layout`: page structure and responsive layouts.
- `manifest-styling`: style individual elements with the framework's classes.
- `manifest-theme`: project-wide colors, fonts, spacing, and dark mode.
- `manifest-component`: reusable components.
- `manifest-data`: CSV, JSON, YAML, and API data sources.
- `manifest-form`: forms, validation, and submission.
- `manifest-assets`: images, icons, favicons, and fonts.
- `manifest-localize`: translations and language switching.
- `manifest-seo`: page titles, share previews, and metadata.
- `manifest-native`: package a project as an iOS or Android app, or a Microsoft Store app via PWABuilder.
- `manifest-appwrite`: sign-in, cloud data, file storage, and presence with Appwrite.
- `manifest-performance`: fix slow lists, menus, and re-renders.
- `manifest-clone`: rebuild an existing site or section with Manifest.
- `manifest-verify`: compare a build with a reference design and close the gaps.

## Commands

- `/mnfst:preview`: start a local preview, where you can also edit the page
  yourself if the project is built on the Manifest framework (in chat, offers a
  staging link instead).
- `/mnfst:sync`: pull teammates' latest changes from GitHub.
- `/mnfst:staging`: put your work on a reviewable staging link.
- `/mnfst:publish`: take it live.
- `/mnfst:status`: a short summary of what's live, staged, and unsaved.

## What it runs and sends

**Destinations.**

- **The Manifest connector** (`mcp.manifestx.dev`) receives what each Manifest
  action needs: your Manifest account sign-in, project details, and, when you
  publish, the site files. Published sites are served from `*.manifestx.ai` or
  your own domain. It also keeps daily counts of which Manifest tools were
  used, by hashed account, assistant app and tool, and never anything from
  your projects or conversations.
- **The Manifest team** receives a request only when you ask for a person to
  build or finish your project (`manifest-help`): the project summary, what you
  want done, budget and timeline if you give them, and your name and contact
  email. The assistant shows you what will be sent and waits for your go-ahead.
- **A teammate's email address** goes to Manifest when you invite them to a
  Manifest project (`manifest_invite`, part of Manifest Pro), so Manifest can
  email them a link to join.
- **Manifest's API** (`api.manifestx.dev`) receives anonymous usage stats from
  the local preview's editor. They're on unless you turn them off, and go out as
  one summary for each day you use it, sent after that day ends: counts of which
  editor tools were used, minutes of use, number of sessions, the editor version, interface language, operating system, browser
  type, and the kind of app that started the preview (such as Claude Code, Codex,
  Cursor, or a terminal). They carry a random id made on your computer and not
  linked to your account, and Manifest works out your country from the request.
  They're deleted after 24 months, and never include your pages, text, or files.
  Turn them off with **Share anonymous usage stats** in the editor's menu, or set
  `DO_NOT_TRACK=1` or `MANIFEST_TELEMETRY=0`. They're also off in automated
  builds (CI).
- **Feedback you send** from the editor's menu goes to Manifest's API too. It
  includes your message, the email address you add (if any), the project's
  Manifest id (which can be matched to the account that owns it), the editor
  version, interface language, operating system, browser type, and the kind of app
  that started the preview. Manifest also records your country, worked out from
  the request. The message and these details are stored by Manifest and are
  usually also emailed to the Manifest team, together with that project's name
  and its owner's email address when the project id matches a Manifest project. Feedback is kept with no set expiry;
  email team@manifestx.dev to have yours deleted.
- **Google Fonts, Iconify, and jsDelivr** are contacted by the preview's editor
  when you use these tools. The font menu gets its list, samples, and the font you
  choose from Google Fonts (`fonts.google.com`, `fonts.googleapis.com`, and
  `fonts.gstatic.com`). Choosing or showing an icon sends your search words or the
  icon's name to Iconify (`api.iconify.design`). The emoji list comes from jsDelivr
  (`cdn.jsdelivr.net`).
- **Your own published site.** For a project hosted by Manifest, the preview's
  editor loads its staging or live address to see which plan it's on.
- **npm** serves the Manifest command-line packages below when the assistant runs them
  with `npx` (Manifest's own packages, source at https://github.com/Manifest-X/Manifest),
  and the Capacitor packages if you package a native app. It also serves
  Puppeteer, and Tailwind's command-line tool for Tailwind projects, if you agree
  to install them for local rendering.
- **Google's Chrome for Testing download servers** (`storage.googleapis.com`)
  serve the Chromium browser that Puppeteer downloads to your computer when it's
  installed. Rendering a site on your computer needs it; server prerendering on
  Manifest hosting needs nothing installed.
- **CocoaPods or Swift Package Manager, GitHub, and Gradle repositories** serve
  the iOS and Android dependencies that `cap add` and `cap sync` download when
  you package a native app (`manifest-native`).
- **GitHub** is used only if you choose a GitHub workflow (`git`, `gh`).
- **A website you name** is fetched only when you ask the assistant to rebuild or take
  inspiration from it (`manifest-clone`).
- **Your own host or Appwrite project**, only if you set one up.
- **Your payment provider (Worldpay), Anthropic and Cloudflare Turnstile** are
  contacted by Manifest's servers, not by the assistant, only if you set up site
  payments, AI chat or Turnstile: to check the credentials you type on the
  one-time page, and then to run checkouts, chat replies or spam checks for your site.
  In the local preview, a project with AI chat and an Anthropic key in its `.env`,
  or in the environment the preview was started from, sends chat messages to
  Anthropic straight from your computer.
- **Addresses your project or you name** are contacted by the local preview: an
  AI grounding address set in the project, a web address you type for an SVG in
  the editor, and your Appwrite endpoint if the project uses one.

**Commands the assistant may run** (where it has a shell on your computer,
subject to your permission settings):

- `npx mnfst-publish@0.1.21`: publishes the project. The assistant writes the
  command itself from the plugin's own template; `manifest_publish` supplies
  only a one-time upload address on `mcp.manifestx.dev`, filled in single
  quotes. The address is passed in the `MNFST_PUBLISH_UPLOAD_URL` environment
  variable: set on the same line in macOS and Linux shells, or with
  `$env:MNFST_PUBLISH_UPLOAD_URL = '<address>'; npx mnfst-publish@0.1.21 …;
  Remove-Item Env:MNFST_PUBLISH_UPLOAD_URL` in Windows PowerShell, which clears
  the address afterwards. For a Manifest website it renders the pages first,
  with the exact `mnfst-render` version built into that release of
  `mnfst-publish` (which can be one release behind the version named below),
  or with the project's own copy when the project has one installed. It uploads the project's files (kept with the deployment so it can be
  restored) plus the build folder you set, which is what goes online. It
  always leaves out `.env` files, keys and credential files, and anything
  listed in `.manifestignore`. In a git repository it also leaves out
  git-ignored files (except that build folder); a folder that isn't a git
  repository has no such filter. It uploads only over HTTPS to
  `mcp.manifestx.dev`, or to the Manifest server named in the project's own
  `.mcp.json` if it has one.
- `npx mnfst-starter@1.6.30`: creates a new Manifest project from the starter
  template, in an empty folder (it stops if same-named files exist; the assistant
  asks before adding `--force` to replace them). It runs as
  `npx mnfst-starter@1.6.30 --here --name '<name>'`, which writes only the template
  files and `.gitignore`.
- `npx mnfst-run@1.0.44 --no-open --edit`: the local preview, a small web server
  for the project's folder. It listens only on your own computer (`127.0.0.1`), so
  other devices can't open it. `--edit` adds an edit bar to the page: changes you
  make there save straight to the project's files, and nothing goes online until
  you publish. When you choose to, it can also open a file in your code editor or
  show the project's folder. In an app that starts previews from its own panel,
  `--attach` is added so the panel can share a preview that's already running.
- `npx mnfst-render@0.5.78`: pre-renders a Manifest website on your computer. It
  needs Puppeteer, which downloads a Chromium browser. Without one the render
  stops, and the assistant tells you and offers server prerendering instead,
  which needs nothing installed. For a Tailwind project it also uses Tailwind's
  command-line tool. It runs the copy installed in the project, at the exact
  version the assistant installs below. In a project that has `tailwindcss`
  installed without that tool, it downloads one exact version instead, as
  `npx --yes @tailwindcss/cli@4.3.5`. Without Tailwind
  installed at all, the render prints a notice and carries on with the
  styles each page used when it was rendered built in, and a publish still goes
  through. The render may print `npm i -g` install lines; the assistant doesn't
  run them.
- `npm ci`, which installs exactly what the project's own lock file lists,
  when the project already declares what it needs. Otherwise
  `npm install -D --save-exact` with exact versions (`puppeteer`,
  `tailwindcss`, and `@tailwindcss/cli`) for local rendering, in the project
  only and only after you agree, and `npx --no-install puppeteer browsers
  install chrome-headless-shell` if npm skipped the browser download.
  `--save-exact` records the exact version in the project's `package.json`, and
  `package-lock.json` records the exact version of everything they depend on.
  Nothing is installed globally.
- `npm install --save-exact` with exact versions, `npx --no-install cap`, and `npx
  --no-install @capacitor/assets` when you package a project as a native app
  (`manifest-native`): the Capacitor 8 packages, `mnfst-render`,
  `@capacitor/assets`, and Puppeteer, plus a Capacitor plugin for each device
  feature you use. Three of those plugins are community packages
  (`@aparajita/capacitor-secure-storage`, `@aparajita/capacitor-biometric-auth`,
  and `@capgo/capacitor-native-biometric`). The assistant lists the packages and
  versions and asks before installing them, and asks before the assets step
  replaces existing icons and splash screens.
- Your project's own build and dev commands (for example `npm run build`).
- `git`, and `gh` (the GitHub CLI) for the GitHub workflow. The assistant asks before
  installing `gh`.
- Your assistant's web fetch tool for a page you asked to rebuild, and `curl -s
  https://<domain>/.well-known/<file>` to check a native app's deep-link files
  on your live domain (`manifest-native`).

**Files the assistant may write in your project**:

- the site's own files, including the Manifest starter template for a new project;
- a short Manifest project block in the project instructions file (`CLAUDE.md` or
  `AGENTS.md`, created if the project has neither): project id, hosting choice,
  site URLs, and last published versions, so later sessions pick up where you
  left off;
- `.gitignore` entries that keep secrets out of git;
- for local rendering, after you agree to the install: `package.json`,
  `package-lock.json`, and `node_modules/`, with a `.gitignore` line for
  `node_modules/` and `.manifestignore` lines that keep the package files off
  the published site;
- for a native app (`manifest-native`): `capacitor.config.json` (merged into an
  existing one, never overwritten); `package.json` scripts (merged, keeping
  yours), with `package-lock.json` and `node_modules/` from the installs; the
  `ios/` and `android/` projects, including usage-string edits to `Info.plist`
  and permission edits to `AndroidManifest.xml`; generated icons and splash
  screens; `.gitignore` lines (`node_modules/`, `.app-www*`); and
  `.manifestignore` lines that keep the native files off the published site;
- in Claude Code, a preview entry in the project's `.claude/launch.json`, or, in a
  folder holding several Manifest projects, in that folder's and each project's
  own `.claude/launch.json` (`manifest-workspace`). The assistant tells you when
  it adds one;
- never a new `.env` or `.mcp.json`: the plugin provides the connector, and
  publishing through it needs no key. With your OK, the assistant removes a
  leftover Manifest entry from an existing `.mcp.json`. Headless or CI publishing is set up by
  you, outside the plugin, with a project key kept in your CI's secret settings:
  https://manifestx.dev/docs/api/reference/authentication.

Edits you make with the preview's edit bar save to the site's own files: pages,
components, data, text, translations, and the theme, plus any images and fonts you
add.

The plugin itself stores nothing elsewhere. The preview keeps two things outside
your project:

- a settings file, `~/.config/manifest/editor.json` (`manifest\editor.json` in your
  `AppData\Roaming` folder on Windows), with your usage stats choice, the random
  id, and any counts not sent yet;
- a folder in your computer's temporary files, with a note of which previews are
  running and a copy of the Google Fonts list.

- Privacy policy: https://manifestx.dev/legal/privacy
- Terms: https://manifestx.dev/legal/terms

## Links

- Docs: https://manifestx.dev/docs/ai
- Support: team@manifestx.dev
- License: MIT (see `LICENSE`)
