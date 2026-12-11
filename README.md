# Neutral Language

A small programming language whose core is WebAssembly opcode numbers. Every human language, English included, is only a display layer loaded from a word list in `goi/*.json`.

**Try it in the browser, nothing to install:** https://claude.ai/artifact/7t1q7YN46MWqavi6k1SwxH
(the same page is in this repo as `choi-thu.html`, and it works offline).
It opens in English; pick another language and the whole page, the samples, their names and the error messages switch to it.

The full documentation is in Vietnamese in `README.txt`. This page is a short English introduction.

## The idea

Each meaning ("get a local", "set", "add", "if") is a WebAssembly opcode number. There is no source language to translate from. `gán` (Vietnamese), `set` (English) and `置く` (Japanese) all point straight at opcode 33.

So:

- **The same program in any of 13 languages compiles to the same bytes.** The tests check this byte for byte.
- **Machine code reads back into any language.** Paste the bytes and read them as Vietnamese, Arabic, Hindi or any other pack.
- **A missing word is never borrowed from another language.** If a pack has no word for a meaning, it shows as a neutral name: `@` plus the opcode, such as `@33`. You can write a whole program in `@` names with no pack at all.

The same function in three of the 13 languages:

```
fn fib(n) {
  local a = 0; local b = 1; local i = 0
  while (i < n) { local t = a + b; a = b; b = t; i = i + 1 }
  return a
}
```

```
hàm fib(n) {
  biến a = 0; biến b = 1; biến i = 0
  khi (i < n) { biến t = a + b; a = b; b = t; i = i + 1 }
  trả_về a
}
```

```
関数 fib(n) {
  変数 a = 0; 変数 b = 1; 変数 i = 0
  間 (i < n) { 変数 t = a + b; a = b; b = t; i = i + 1 }
  返す a
}
```

Function and variable names belong to the writer, not to any pack.

## Languages

English, Tiếng Việt, 中文, العربية, हिन्दी, Русский, 日本語, 한국어, Bahasa Indonesia, Português (Brasil), Français, Deutsch, Español.

The words were chosen from common programming teaching material and are surely not always natural. **Native speakers are very welcome to correct them**: each language is one small JSON file.

## Run it

Needs Node.js 18 or later. No dependencies.

```
node chay.js vi-du/giai-thua-fib.en.cau fib 10      # fib(10) = 55
node chay.js vi-du/lon-nhat.vi.lenh --may           # print the machine code (hex and bits)
node chay.js vi-du/lon-nhat.vi.lenh --doc @         # read it back with opcode numbers only
node chay-tat-ca.js                                 # all tests (or: npm test)
```

## What works now

- Functions, parameters, local variables with block scope, recursion
- `if` / `else` (also as an expression), `while`
- `+ - * / %` and comparisons, on 32-bit signed integers (wrapping; division by zero is reported as an error)
- Reading any WebAssembly module of this kind back into any pack
- A randomized test that checks the compiled code against a JavaScript reference (about 75,000 cases across several seeds)

Not yet: strings, arrays, floating point, printing to the screen.

## Status

This is a first draft for learning. It is not meant to replace any language or tool.

## A note from the author

Most people probably know all of this already. I built it in my spare time, mostly to learn, so some parts may be more than needed. Honestly, taking it further would be hard and tiring, because the heavy part is libraries, documentation and community, not keywords. All in all, English is still wonderful.

Most of us share the same feeling, don't we:

> "If I have seen further, it is by standing on the shoulders of giants."
> (Isaac Newton, letter to Robert Hooke, 1675)

## Related projects

The wish to code in your own language is old, and many people have built it well, each in their own way. This project differs mainly in its method: words map directly to WebAssembly opcodes, with no intermediate language, and machine code reads back into any pack.

- [multilingualprogramming](https://multilingualprogramming.github.io/): 17 languages share one core syntax tree; Python-based, with optional WebAssembly output.
- [Zuse](https://dev.to/z_language/i-built-a-programming-language-that-speaks-8-human-languages-jco): 8 languages; JSON keyword maps, compiles to Python, JavaScript, Java, C# and WebAssembly.
- [Hedy](https://hedy.org/): a gradual teaching language available in many languages.
- Citrine, 易语言, 文言 (wenyan-lang), قلب (Qalb), எழில் (Ezhil), Portugol, PSeInt, and Scratch's translated blocks.

Thanks to all of them, and to WebAssembly, Unicode and Node.js, which this project stands on.

## License

MIT
