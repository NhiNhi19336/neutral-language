# Neutral Language

A small programming language whose core is WebAssembly opcode numbers. Every human language, English included, is only a display layer loaded from a word list in `goi/*.json`.

**Try it in the browser, nothing to install:** https://claude.ai/artifact/7t1q7YN46MWqavi6k1SwxH
(the same page is in this repo as `choi-thu.html`, and it works offline).
It opens in English; pick another language and the whole page, the samples, their names and the error messages switch to it.

The full documentation is in Vietnamese in `README.txt`. This page is a short English introduction.

## The idea

Each meaning ("get a local", "set", "add", "if") is a WebAssembly opcode number. There is no source language to translate from. `gán` (Vietnamese), `set` (English) and `置く` (Japanese) all point straight at opcode 33.

So:

- **Any language can be added.** The 13 in this repo are samples; a new language is one small JSON file, with no change to the compiler.
- **The same program in any of 13 languages compiles to the same machine instructions.** Only the names the writer chose (function and variable names) can differ; with the same names, the bytes are identical. The tests check this.
- **Machine code reads back into any language.** Paste the bytes and read them as Vietnamese, Arabic, Hindi or any other pack.
- **A missing word is never borrowed from another language.** If a pack has no word for a meaning, it shows as a neutral name: `@` plus the opcode, such as `@33`. You can write a whole program in `@` names with no pack at all.
- If you're bored with life and choose violence, we even support: @96 _() { @15 1214849313 }


The same function in three of the 13 languages:

```
fn fibonacci(number) {
  local previous = 0; local current = 1; local count = 0
  while (count < number) { local sum = previous + current; previous = current; current = sum; count = count + 1 }
  return previous
}
```

```
hàm fibonacci(số) {
  biến trước = 0; biến sau = 1; biến đếm = 0
  khi (đếm < số) { biến tổng = trước + sau; trước = sau; sau = tổng; đếm = đếm + 1 }
  trả_về trước
}
```

```
関数 フィボナッチ(入力) {
  変数 前 = 0; 変数 今 = 1; 変数 回数 = 0
  間 (回数 < 入力) { 変数 和 = 前 + 今; 前 = 今; 今 = 和; 回数 = 回数 + 1 }
  返す 前
}
```

Function and variable names belong to the writer, not to any pack.

## Languages

These 13 are only samples, not a limit. Any human language can be added the same way: one JSON file that gives a word to each opcode number. The compiler does not change.

The samples: English, Tiếng Việt, 中文, العربية, हिन्दी, Русский, 日本語, 한국어, Bahasa Indonesia, Português (Brasil), Français, Deutsch, Español.

The words were chosen from common programming teaching material and are surely not always natural. **Native speakers are very welcome to correct them**: each language is one small JSON file.

## Run it

Needs Node.js 18 or later. No dependencies.

```
node chay.js vi-du/giai-thua-fib.en.cau fibonacci 10      # fibonacci(10) = 55
node chay.js vi-du/lon-nhat.vi.lenh --may           # print the machine code (hex and bits)
node chay.js vi-du/lon-nhat.vi.lenh --doc @         # read it back with opcode numbers only
node chay-tat-ca.js                                 # all tests (or: npm test)
```

## What works now

- Functions, parameters, local variables with block scope, recursion
- `if` / `else` (also as an expression), `while`
- `+ - * / %` and comparisons, on 32-bit signed integers (wrapping; division by zero is reported as an error)
- Reading any WebAssembly module of this kind back into any pack
- A randomized test (`node thu-ngau-nhien.js`) that checks the compiled code against a JavaScript reference: about 12,600 cases from a fixed seed, so every run is the same

Not yet: strings, arrays, floating point, printing to the screen.

## Status

This is a first draft for learning. It is not meant to replace any language or tool.

## A note from the author

Most people probably know all of this already. I built it in my spare time, mostly to learn, so some parts may be more than needed. Honestly, taking it further would be hard and tiring, because the heavy part is libraries, documentation and community, not keywords. All in all, English is still wonderful.

Most of us share the same feeling, don't we:

> "If I have seen further, it is by standing on the shoulders of giants."
> (Isaac Newton, letter to Robert Hooke, 1675)
​Sorry if u think me crazy :((
> @96 _() { @15 1214849313 } (that's "Hi!!" in pure @opcode)
​Can you help me make my dream come true? Imagine decoupling code logic from human text: AI writes ultra-compact @opcode with zero syntax errors, while any human on Earth inspects it in their native language
## Related projects

The wish to code in your own language is old, and many people have built it well, each in their own way. This project differs mainly in its method: words map directly to WebAssembly opcodes, with no intermediate language, and machine code reads back into any pack.

- [multilingualprogramming](https://multilingualprogramming.github.io/): 17 languages share one core syntax tree; Python-based, with optional WebAssembly output.
- [Zuse](https://dev.to/z_language/i-built-a-programming-language-that-speaks-8-human-languages-jco): 8 languages; JSON keyword maps, compiles to Python, JavaScript, Java, C# and WebAssembly.
- [Hedy](https://hedy.org/): a gradual teaching language available in many languages.
- Citrine, 易语言, 文言 (wenyan-lang), قلب (Qalb), எழில் (Ezhil), Portugol, PSeInt, and Scratch's translated blocks.

Thanks to all of them, and to WebAssembly, Unicode and Node.js, which this project stands on.

## License

MIT
