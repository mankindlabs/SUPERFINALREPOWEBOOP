<!-- PROJECT LOGO -->
<p align="center">
  <a href="https://mankindresearch.org">
    <img src="static/img/mankind/dark.png" alt="Logo" width="180">
  </a>

  <h2 align="center">Mankind Research Documentation</h3>

  <p align="center">
    Comprehensive documentation for Mankind Research's AI and ML research suites.
    <br />
    <a href="https://mankindresearch.org"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://mankindresearch.org">Visit Website</a>
    ·
    <a href="https://github.com/mankindlabs/MANKINDSITE/issues">Report Bug</a>
    ·
    <a href="https://github.com/mankindlabs/MANKINDSITE/issues">Request Feature</a>
  </p>
</p>

<!-- TABLE OF CONTENTS -->

## Table of Contents

- [About the Project](#about-the-project)
  - [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Version History](#version-history)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Support](#support)
- [License](#license)
- [About](#about)

<!-- ABOUT THE PROJECT -->

## About The Project

The Mankind Research Documentation site provides comprehensive information about our AI and ML research suites. Built on [Docusaurus](https://docusaurus.io/), this site features a unique overlapping hero card layout that showcases our various research areas in an organic, visually appealing way.

Our documentation covers multiple research domains including:

- AI Research
- Computer Science Research
- Data Science
- Generative AI
- Neural Networks
- And more to come!

### Built With

- [Docusaurus](https://docusaurus.io/)
- [React](https://reactjs.org/)
- [Tailwind](https://tailwindcss.com/)

<!-- USAGE EXAMPLES -->

## Usage

<!-- In usage, mention how to edit the docs, how to update versions, etc. -->

### Writing Documentation

To just edit older documentation, go to the specified versioned folder for a section, for example, you want to edit documentation for React SDK v0.25.x, open up [react_versioned_docs/version-0.25.x](./react_versioned_docs/version-0.25.x) and edit the required files there.

To create a new version inside a section, for example, flutter. Make your changes in [docs/flutter](./docs/flutter). The `./docs` folder consists of the `next` version, which is unpublished, and is where you add your newer or _next_ version of documentation.

After your changes are done, to create a version, run the following command:

```sh
npm run docusaurus docs:version:flutter 1.2.3
```

This will create a new version `1.2.3` for flutter.

Reference: https://docusaurus.io/docs/versioning

### To add new sections

Create a new section in docusaurus by adding a new plugin entry in [docusaurus.config.js](./docusaurus.config.js).

If you're adding a new section, just add new section to `SECTIONS[]` array with the `defineSection()` utility easily.

Now, run `npm start` and you can access your Go docs at http://localhost:3000/go/introduction

Then, you can create versions and edit older versions as mentioned above.

### Adding new docs to the Context Switcher

To add a newly created section to the Sections Menu, edit [./src/sections.js](src/sections.js).

For example, for a section go, you will add:

```jsx
import { GoIcon } from '../assets/icons';

const SECTIONS = [
  // ...
  {
    id: 'go',
    name: 'Go',
    icon: GoIcon,
    section: false, // if it shouldn't have a sections menu
  },
];
```

You'll need to create a GoIcon component too.

That is it!

<!-- CHANGELOG -->

## Version History

See [CHANGELOG](./CHANGELOG.md).

<!-- ROADMAP -->

## Roadmap

See the [open issues](https://github.com/dyte-io/docs/issues) for a list of proposed features (and known issues).

<!-- CONTRIBUTING -->

## Contributing

Contributions are what make the open source community such an amazing place to be learn, inspire, and create. Any contributions you make are **greatly appreciated**. Sincere thanks to all our contributors. Thank you, [contributors](https://github.com/dyte-io/docs/graphs/contributors)!

You are requested to follow the contribution guidelines specified in [CONTRIBUTING.md](./CONTRIBUTING.md) and code of conduct at [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) while contributing to the project :smile:.

## Support

Contributions, issues, and feature requests are welcome!
Give a ⭐️ if you like this project!

<!-- LICENSE -->

## License

Distributed under the Apache License, Version 2.0. See [`LICENSE`](./LICENSE) for more information.

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

## About

`Mankind_Main_Site` is created & maintained by Mankind Research Labs. Our mission is to advance AI research and provide professional-grade tools for researchers and enterprises in the field of artificial intelligence, machine learning, and data science.

The names and logos for Mankind Research are trademarks of Mankind Research Labs.

Advancing AI Research with Professional Tools! See [our other projects](https://github.com/mankindlabs) and [our products](https://mankindresearch.org).
