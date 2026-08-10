# trim

Independent implementations of a `trim(type, s)` function in **JavaScript**, **TypeScript**, and **PHP**. Each trims (or compresses) spaces in a string based on a selected mode.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.x%2B-3178C6?logo=typescript&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?logo=php&logoColor=white)
![No Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Trim types

| Type        | Description                                                                                  |
|-------------|------------------------------------------------------------------------------------------------|
| `leading`   | Removes spaces from the start of the string.                                                   |
| `trailing`  | Removes spaces from the end of the string.                                                     |
| `both`      | Removes spaces from both the start and end.                                                    |
| `compress`  | Collapses any run of 2+ consecutive spaces into a single space (leading/trailing single spaces untouched). |
| `full`      | Does `both` and `compress` together: trims both ends AND collapses internal runs of spaces.    |

Only plain space characters (`" "`) are affected , tabs and newlines are left as-is.

## Files

```
trim.js    JavaScript (CommonJS by default, ES module note included)
trim.ts    TypeScript
trim.php   PHP
```

## JavaScript

**File:** `trim.js`

```javascript
function trim(type, s) {
  switch (type) {
    case "leading":
      return s.replace(/^ +/, "");
    case "trailing":
      return s.replace(/ +$/, "");
    case "both":
      return s.replace(/^ +| +$/g, "");
    case "compress":
      return s.replace(/ {2,}/g, " ");
    case "full":
      return s.replace(/^ +| +$/g, "").replace(/ {2,}/g, " ");
    default:
      throw new Error(`Unknown trim type: ${type}`);
  }
}

module.exports = trim;
```

### Usage

**CommonJS / Node.js (default in this repo):**

```javascript
const trim = require("./trim");

trim("both", "   hello world   "); // "hello world"
```

**ES Modules:**

If your project uses `import`/`export` (e.g. `"type": "module"` in `package.json`, or a bundler like Vite/Webpack/Rollup), replace the last line of `trim.js`:

```diff
- module.exports = trim;
+ export default trim;
```

Then import it as:

```javascript
import trim from "./trim.js";

trim("compress", "hello   world  !"); // "hello world !"
```

> **Note:** A file can only use one module system at a time. `module.exports` (CommonJS) and `export default` (ES Modules) are not interchangeable in the same file , pick the one that matches your project setup.

### Examples

```javascript
trim("leading", "   hello world   ");    // "hello world   "
trim("trailing", "   hello world   ");   // "   hello world"
trim("both", "   hello world   ");       // "hello world"
trim("compress", "hello   world  !");    // "hello world !"
trim("compress", "  hi   there  ");      // " hi there "
trim("full", "   hello   world  !   ");  // "hello world !"
```

## TypeScript

**File:** `trim.ts`

```typescript
type TrimType = "leading" | "trailing" | "both" | "compress" | "full";

function trim(type: TrimType, s: string): string {
  switch (type) {
    case "leading":
      return s.replace(/^ +/, "");
    case "trailing":
      return s.replace(/ +$/, "");
    case "both":
      return s.replace(/^ +| +$/g, "");
    case "compress":
      return s.replace(/ {2,}/g, " ");
    case "full":
      return s.replace(/^ +| +$/g, "").replace(/ {2,}/g, " ");
    default: {
      const exhaustiveCheck: never = type;
      throw new Error(`Unknown trim type: ${exhaustiveCheck}`);
    }
  }
}

export default trim;
```

### Usage

TypeScript compiles to either CommonJS or ES Modules depending on your `tsconfig.json` `"module"` setting , the source above (`export default`) works for both, since `tsc` rewrites the output automatically.

**If your `tsconfig.json` targets CommonJS** (`"module": "commonjs"`), consumers can still use `require`:

```javascript
const trim = require("./trim").default;
```

**If targeting ES Modules** (`"module": "esnext"`, `"es2020"`, etc.):

```typescript
import trim from "./trim";

trim("full", "   hello   world  !   "); // "hello world !"
```

The `TrimType` union type is exported implicitly through the function signature , your editor will autocomplete valid `type` values and flag typos at compile time.

### Examples

```typescript
trim("leading", "   hello world   ");    // "hello world   "
trim("trailing", "   hello world   ");   // "   hello world"
trim("both", "   hello world   ");       // "hello world"
trim("compress", "hello   world  !");    // "hello world !"
trim("compress", "  hi   there  ");      // " hi there "
trim("full", "   hello   world  !   ");  // "hello world !"
```

## PHP

**File:** `trim.php`

```php
<?php

function trim_custom(string $type, string $s): string
{
    switch ($type) {
        case 'leading':
            return preg_replace('/^ +/', '', $s);
        case 'trailing':
            return preg_replace('/ +$/', '', $s);
        case 'both':
            return preg_replace('/^ +| +$/', '', $s);
        case 'compress':
            return preg_replace('/ {2,}/', ' ', $s);
        case 'full':
            return preg_replace('/ {2,}/', ' ', preg_replace('/^ +| +$/', '', $s));
        default:
            throw new InvalidArgumentException("Unknown trim type: {$type}");
    }
}
```

> **Note:** The function is named `trim_custom`, not `trim`, because `trim()` is a reserved built-in PHP function , redeclaring it causes a fatal error.

### Usage

```php
<?php
require_once 'trim.php';

trim_custom('both', '   hello world   '); // 'hello world'
```

No Composer package or namespace is required to use it as-is. If you'd like to namespace it (recommended for larger projects), wrap it like:

```php
<?php

namespace App\Util;

function trim_custom(string $type, string $s): string
{
    // ...same body as above
}
```

and import with `use function App\Util\trim_custom;`.

### Examples

```php
trim_custom('leading', '   hello world   ');    // 'hello world   '
trim_custom('trailing', '   hello world   ');   // '   hello world'
trim_custom('both', '   hello world   ');       // 'hello world'
trim_custom('compress', 'hello   world  !');    // 'hello world !'
trim_custom('compress', '  hi   there  ');      // ' hi there '
trim_custom('full', '   hello   world  !   ');  // 'hello world !'
```

## Notes

- All three implementations are dependency-free , no npm packages or Composer packages required.
- Only ASCII space characters (`" "`) are trimmed/compressed; tabs, newlines, and other whitespace characters are left untouched by design (per the original spec).
- Each implementation throws on an unrecognized `type` value rather than silently returning the input unchanged.

## License

MIT (or update to match your project's license).