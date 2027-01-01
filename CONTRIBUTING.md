# Contributing

## Requirements

* A `darwin` or `linux` operating system
* Node.js and npm, at the versions set in [`package.json`](package.json)
* `ruby` to build, it already comes with macOS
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

## Code style

* Styles: [BEM](https://en.bem.info/methodology/)
