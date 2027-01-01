# Contribute

Redwatch is open source under the Apache License 2.0. [Report a problem or send a change on GitHub](https://github.com/NotTesfamichael/redwatch).

A report helps most with the output of `--log-level debug`, and your Docker version. Remove anything private first.

## Build it

With [Blood](https://blood-lang.org) 0.0.30:

```sh
git clone https://github.com/NotTesfamichael/redwatch && cd redwatch
blood check && blood lint && blood test
blood build redwatch.main -o build/redwatch
```

`README.md` lists what each source file holds.

## Work on these pages

```sh
cd docs && npm install && npm run dev
```

The list of options is generated from the source. Run `npm run options` after you change one.
