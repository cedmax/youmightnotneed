### [youmightnotneed.com](https://youmightnotneed.com)

You might not need \* is a collection of `You might not need ${something}` resources.

Currently working on [Lodash](./src/content/lodash-missing.md) and [date-fns](./src/content/date-fns-missing.md) but any suggestion is more than welcome.

Please read [how to contribute](./src/content/how-to-contribute.md) if you want to add any implementation.

## Development

Use Node.js 24 LTS (`nvm use`) and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn start                 # Astro development server on port 3000
yarn test --runInBand       # Existing executable example tests, with linting
yarn build                 # Static site in dist/
yarn check:static          # Validate generated routes, examples, links and assets
yarn preview               # Serve the production build on port 3000
```

The website uses Astro with static output, Astro presentation components, CSS custom properties and small vanilla JavaScript enhancements. Shiki highlights examples at build time; no client framework or highlighter is shipped. Netlify publishes `dist/` using the checked-in build configuration. CI runs linting, all example tests, the production build and static-output checks.

The four files under each `src/content/{library}/{section}/{method}/` directory remain the single source for examples and tests. `src/helpers/content.mjs` reads and sorts the existing filesystem at build time, renders notes, and removes test exports from displayed code. No example code executes during the website build. `modules/` retains the contribution CLI, contributor updates and CodeSandbox generation; the two CodeSandbox JSON reference files remain unchanged.

See [the migration report](./docs/migration/README.md) for measurements and validation details.

## Contributors

[//]: contributor-faces
<a href="https://github.com/cedmax"><img src="https://avatars.githubusercontent.com/u/415593?v=4" title="cedmax" width="80" height="80"></a>
<a href="https://github.com/102"><img src="https://avatars.githubusercontent.com/u/5839225?v=4" title="102" width="80" height="80"></a>
<a href="https://github.com/sirLisko"><img src="https://avatars.githubusercontent.com/u/435399?v=4" title="sirLisko" width="80" height="80"></a>
<a href="https://github.com/codedbypaul"><img src="https://avatars.githubusercontent.com/u/4680439?v=4" title="codedbypaul" width="80" height="80"></a>
<a href="https://github.com/haykam821"><img src="https://avatars.githubusercontent.com/u/24855774?v=4" title="haykam821" width="80" height="80"></a>
<a href="https://github.com/tombiju"><img src="https://avatars.githubusercontent.com/u/11186044?v=4" title="tombiju" width="80" height="80"></a>
<a href="https://github.com/shubhamV123"><img src="https://avatars.githubusercontent.com/u/29898106?v=4" title="shubhamV123" width="80" height="80"></a>
<a href="https://github.com/ryanosaur"><img src="https://avatars.githubusercontent.com/u/5642293?v=4" title="ryanosaur" width="80" height="80"></a>
<a href="https://github.com/SgtPooki"><img src="https://avatars.githubusercontent.com/u/1173416?v=4" title="SgtPooki" width="80" height="80"></a>
<a href="https://github.com/rouanw"><img src="https://avatars.githubusercontent.com/u/2362668?v=4" title="rouanw" width="80" height="80"></a>
<a href="https://github.com/martingjaldbaek"><img src="https://avatars.githubusercontent.com/u/752617?v=4" title="martingjaldbaek" width="80" height="80"></a>
<a href="https://github.com/jpbriggs408"><img src="https://avatars.githubusercontent.com/u/8880358?v=4" title="jpbriggs408" width="80" height="80"></a>
<a href="https://github.com/jeromelachaud"><img src="https://avatars.githubusercontent.com/u/456474?v=4" title="jeromelachaud" width="80" height="80"></a>
<a href="https://github.com/harshit-sinha-developer"><img src="https://avatars.githubusercontent.com/u/12970743?v=4" title="harshit-sinha-developer" width="80" height="80"></a>
<a href="https://github.com/friederbluemle"><img src="https://avatars.githubusercontent.com/u/743291?v=4" title="friederbluemle" width="80" height="80"></a>
<a href="https://github.com/fgandellini"><img src="https://avatars.githubusercontent.com/u/971375?v=4" title="fgandellini" width="80" height="80"></a>
<a href="https://github.com/ColinRTaylor"><img src="https://avatars.githubusercontent.com/u/11527179?v=4" title="ColinRTaylor" width="80" height="80"></a>
<a href="https://github.com/BrettMerri"><img src="https://avatars.githubusercontent.com/u/4353965?v=4" title="BrettMerri" width="80" height="80"></a>
<a href="https://github.com/slimcandy"><img src="https://avatars.githubusercontent.com/u/91788772?v=4" title="slimcandy" width="80" height="80"></a>
<a href="https://github.com/ajitfawade"><img src="https://avatars.githubusercontent.com/u/16475300?v=4" title="ajitfawade" width="80" height="80"></a>
<a href="https://github.com/Adrian-Benavente"><img src="https://avatars.githubusercontent.com/u/11258517?v=4" title="Adrian-Benavente" width="80" height="80"></a>
<a href="https://github.com/doydoy44"><img src="https://avatars.githubusercontent.com/u/6697165?v=4" title="doydoy44" width="80" height="80"></a>

[//]: contributor-faces
