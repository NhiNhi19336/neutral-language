<img align="right" width="96" src="docs/mat-cuoi.svg" alt="smiley">

<h1 align="center">Neutral Language</h1>

<p align="center">
  <a href="https://github.com/NhiNhi19336/neutral-language/actions/workflows/node-18.yml"><img src="https://github.com/NhiNhi19336/neutral-language/actions/workflows/node-18.yml/badge.svg" alt="Node 18"></a>
  <a href="https://github.com/NhiNhi19336/neutral-language/actions/workflows/node-22.yml"><img src="https://github.com/NhiNhi19336/neutral-language/actions/workflows/node-22.yml/badge.svg" alt="Node 22"></a>
  <a href="https://github.com/NhiNhi19336/neutral-language/actions/workflows/same-bytes.yml"><img src="https://github.com/NhiNhi19336/neutral-language/actions/workflows/same-bytes.yml/badge.svg" alt="13 languages, same bytes"></a>
  <a href="https://github.com/NhiNhi19336/neutral-language/actions/workflows/zero-deps.yml"><img src="https://github.com/NhiNhi19336/neutral-language/actions/workflows/zero-deps.yml/badge.svg" alt="0 dependencies"></a>
</p>

<p align="justify">
A small programming language whose core is WebAssembly opcode numbers. Every human language, English included, is only a display layer loaded from a word list in <code>goi/*.json</code>. No language is the source that the others are translated from; all of them stand side by side.
</p>

<p align="justify">
<i>Một ngôn ngữ lập trình nhỏ, lõi là số hiệu lệnh WebAssembly. Mọi tiếng người, kể cả tiếng Anh, chỉ là một lớp hiển thị nạp từ danh sách từ trong <code>goi/*.json</code>. Không tiếng nào là gốc để dịch; tiếng nào cũng ngang hàng. Tài liệu đầy đủ bằng tiếng Việt nằm trong <code>README.txt</code>.</i>
</p>

## Try it

<p align="justify">
<b>In the browser, nothing to install:</b> <a href="https://claude.ai/artifact/7t1q7YN46MWqavi6k1SwxH">claude.ai/artifact/7t1q7YN46MWqavi6k1SwxH</a>. The same page is in this repo as <code>choi-thu.html</code> and works offline. It opens in English; pick another language and the whole page, the samples, their names and the error messages switch to it.
</p>

## The idea

<p align="justify">
Each meaning ("get a local", "set", "add", "if") is a WebAssembly opcode number. There is no source language to translate from. <code>gán</code> (Vietnamese), <code>set</code> (English) and <code>置く</code> (Japanese) all point straight at opcode 33. So:
</p>

- <p align="justify"><b>Any language can be added.</b> The 13 in this repo are samples; a new language is one small JSON file, with no change to the compiler.</p>
- <p align="justify"><b>The same program in any of the 13 languages compiles to the same machine instructions.</b> Only the names the writer chose (function and variable names) can differ; with the same names, the bytes are identical. The tests check this.</p>
- <p align="justify"><b>Machine code reads back into any language.</b> Paste the bytes and read them as Vietnamese, Arabic, Hindi or any other pack.</p>
- <p align="justify"><b>A missing word is never borrowed from another language.</b> If a pack has no word for a meaning, it shows as a neutral name: <code>@</code> plus the opcode, such as <code>@33</code>. You can write a whole program in <code>@</code> names with no pack at all.</p>
- <p align="justify">If you're bored with life and choose violence, we even support: <code>@96 _() { @15 1214849313 }</code></p>

The same function in three of the 13+ languages when u free:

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

<p align="justify">
Function and variable names belong to the writer, not to any pack.
</p>

## Run it

<p align="justify">
Needs Node.js 18 or later. No dependencies.
</p>

```
node chay.js vi-du/giai-thua-fib.en.cau fibonacci 10   # fibonacci(10) = 55
node chay.js vi-du/lon-nhat.vi.lenh --may              # print the machine code (hex and bits)
node chay.js vi-du/lon-nhat.vi.lenh --doc @            # read it back with opcode numbers only
node chay-tat-ca.js                                    # all tests (or: npm test)
```

## What works now

- Functions, parameters, local variables with block scope, recursion
- `if` / `else` (also as an expression), `while`
- `+ - * / %` and comparisons, on 32-bit signed integers (wrapping; division by zero is reported as an error)
- Reading any WebAssembly module of this kind back into any pack
- A randomized test (`node thu-ngau-nhien.js`) that checks the compiled code against a JavaScript reference: about 12,600 cases from a fixed seed, so every run is the same

<p align="justify">
Not yet: strings, arrays, floating point, printing to the screen.
</p>

## Languages

<p align="justify">
These 13 are only samples, not a limit. Any human language can be added the same way: one JSON file that gives a word to each opcode number. The compiler does not change.
</p>

<p align="center">
English · Tiếng Việt · 中文 · العربية · हिन्दी · Русский · 日本語 · 한국어 · Bahasa Indonesia · Português (Brasil) · Français · Deutsch · Español or 13+ Languages.
</p>

<p align="justify">
The words were chosen from common programming teaching material and are surely not always natural. <b>Native speakers are very welcome to correct them</b>: each language is one small JSON file.
</p>

## Status

<p align="justify">
This is a first draft for learning. It is not meant to replace any language or tool.
</p>

## A note from the author

<p align="justify">
Most people probably know all of this already. I built it in my spare time, mostly to learn, so some parts may be more than needed. Honestly, taking it further would be hard and tiring, because the heavy part is libraries, documentation and community, not keywords. All in all, English is still wonderful.
</p>

Most of us share the same feeling, don't we:

> "If I have seen further, it is by standing on the shoulders of giants."
> (Isaac Newton, letter to Robert Hooke, 1675)

<p align="justify">
Sorry if u think me crazy :(( <code>@96 _() { @15 1214849313 }</code> (that's "Hi!!" in pure @opcode)
</p>

<p align="justify">
Can you help me make my dream come true? Imagine decoupling code logic from human text: AI writes ultra-compact @opcode with zero syntax errors, while any human on Earth inspects it in their native language.
</p>

## Related projects

<p align="justify">
The wish to code in your own language is old, and many people have built it well, each in their own way. This project differs mainly in its method: words map directly to WebAssembly opcodes, with no intermediate language, and machine code reads back into any pack.
</p>

- [multilingualprogramming](https://multilingualprogramming.github.io/): 17 languages share one core syntax tree; Python-based, with optional WebAssembly output.
- [Zuse](https://dev.to/z_language/i-built-a-programming-language-that-speaks-8-human-languages-jco): 8 languages; JSON keyword maps, compiles to Python, JavaScript, Java, C# and WebAssembly.
- [Hedy](https://hedy.org/): a gradual teaching language available in many languages.
- Citrine, 易语言, 文言 (wenyan-lang), قلب (Qalb), எழில் (Ezhil), Portugol, PSeInt, and Scratch's translated blocks.

<p align="justify">
Thanks to all of them, and to WebAssembly, Unicode and Node.js, which this project stands on.
</p>

## License

[MIT](LICENSE)
