# Contributing

## Scope

The goal is to list files and get you to them with the keyboard, nothing else. Before requesting a feature, please consider whether:

* The browser or the operating system already provides it
* It's a personal preference, in which case `superbindex.xslt` is a single file that's easy to make your own

Bug reports are always welcome!

## Requirements

* A `darwin` or `linux` operating system
* Node.js and npm, at the versions set in [`package.json`](package.json)
* `xsltproc` to run the tests, it already comes with macOS
* `nginx` to use `make watch`, see the [README](README.md#requirements)

## Structure

```tree
.
├── client .......... source folder
│   ├── scripts ..... JS files
│   ├── styles ...... SCSS files
│   └── templates ... XSLT files
├── docs ............ README demo files
├── public .......... distribution folder
├── tasks ........... project tasks
└── tests ........... test scripts
```

## Setup

After cloning the project, install dependencies with:

```bash
make install
```

## Task runner

Check available tasks with:

```bash
make help
```

## Build

To manually build the project, run:

```bash
make build
```

You may also point the `xslt_stylesheet` directive to `public/superbindex.xslt` and automatically build and reload nginx with:

```bash
make watch
```

## Test

Tests run against the built file, so build first:

```bash
make build test
```

## Code style

* Styles: [BEM](https://en.bem.info/methodology/)
