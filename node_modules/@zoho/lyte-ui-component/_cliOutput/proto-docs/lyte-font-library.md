# lyte-font-library

## 1. Component Overview

**Registration key:** `lyte-font-library`

`lyte-font-library` is a full-featured font picker that combines a compact dropdown with an optional full-screen modal library browser. The dropdown offers list and grid views, sections for Recent Fonts, Theme Fonts, My Fonts, and Default Fonts, with live search and per-font variant (weight/style) sub-menus. The modal provides a sidebar for category navigation, language filtering, and search; a scrollable paginated font list; a live preview panel; and an Aa size-ramp panel for detailed typography inspection. Fonts are loaded lazily using an `IntersectionObserver`-based strategy: `@font-face` rules are injected into `<head>` only when a font card enters the viewport.

The font catalogue is loaded from a remote `meta.js` file (via `ltPropMetaUrl`). Font file URLs are constructed at runtime by prepending `ltPropBaseUrl` to each variant's identifier string.

**Simplest usage:**

```html
<lyte-font-library
  lt-prop-meta-url="https://cdn.example.com/fonts-meta-info/meta.abc123.js"
  lt-prop-base-url="https://cdn.example.com/fonts/"
  lt-prop-default-fonts="{{defaultFonts}}"
></lyte-font-library>
```

---

## 2. Properties

### Quick reference

| Property | HTML Attribute | Type | Default | Direction |
|---|---|---|---|---|
| `ltPropShow` | `lt-prop-show` | Boolean | `false` | Input |
| `ltPropFonts` | `lt-prop-fonts` | Object | `{}` | Input (auto-set from meta) |
| `ltPropMetaUrl` | `lt-prop-meta-url` | String | `""` | Input |
| `ltPropBaseUrl` | `lt-prop-base-url` | String | `""` | Input |
| `ltPropThemeFonts` | `lt-prop-theme-fonts` | Array | `[]` | Input |
| `ltPropDefaultFonts` | `lt-prop-default-fonts` | Array | `[]` | Input |
| `ltPropLanguageOptions` | `lt-prop-language-options` | Array | `[]` | Input (auto-built) |

---

### ltPropShow

- **HTML Attribute:** `lt-prop-show`
- **Type:** Boolean
- **Default:** `false`

Controls the visibility of the full library modal. Set to `true` to open it programmatically, `false` to close it. The component also exposes `open()` and `close()` utility functions on the DOM node that toggle this flag (see [Section 4](#4-utility-functions)).

Resetting the preview text input and hiding the Aa/Info panels happens automatically when the modal closes (`ltPropShow` becomes `false`).

```html
<lyte-font-library lt-prop-show="true"></lyte-font-library>
```

---

### ltPropMetaUrl

- **HTML Attribute:** `lt-prop-meta-url`
- **Type:** String
- **Default:** `""`

The **full URL** to the `meta.js` file that contains the font catalogue (`_lyteUiUtils.fontMeta`). The component fetches this file by inserting a `<script>` tag into `<head>`. Once loaded, `_lyteUiUtils.fontMeta` is used to populate `ltPropFonts` automatically.

**Important:** Pass the complete URL including any fingerprint/hash in the filename — the component never guesses this path.

```html
<lyte-font-library
  lt-prop-meta-url="https://cdn.example.com/fonts-meta-info/meta.abc123.js"
></lyte-font-library>
```

**Multiple instances:** If multiple `lyte-font-library` components exist on the same page with the same `ltPropMetaUrl`, only one `<script>` tag is created. All instances register callbacks and are updated together when the script loads.

---

### ltPropBaseUrl

- **HTML Attribute:** `lt-prop-base-url`
- **Type:** String
- **Default:** `""`

The base URL prepended to each font variant identifier to construct the font file URL:

```
fontFileUrl = ltPropBaseUrl + variants[variantCode] + "/font.woff2"
// e.g. "https://cdn.example.com/fonts/" + "abeezeeregular" + "/font.woff2"
// → "https://cdn.example.com/fonts/abeezeeregular/font.woff2"
```

Changing this prop triggers a full re-normalisation of all font URLs.

```html
<lyte-font-library
  lt-prop-base-url="https://cdn.example.com/fonts/"
></lyte-font-library>
```

---

### ltPropFonts

- **HTML Attribute:** `lt-prop-fonts`
- **Type:** Object (keyed by font name)
- **Default:** `{}`

The complete font catalogue in the standard schema (see [Section 5](#5-font-catalogue-schema)). Under normal usage this is **set automatically** by the component after `ltPropMetaUrl` loads — you do not need to set it manually.

You may set it directly to provide a custom or pre-loaded catalogue without a remote fetch.

---

### ltPropThemeFonts

- **HTML Attribute:** `lt-prop-theme-fonts`
- **Type:** Array
- **Default:** `[]`

Fonts surfaced under the "Theme Fonts" section in both dropdown and grid views. Each element is either a **font name string** (resolved against `ltPropFonts`) or a **font override object** (see [Section 7](#7-font-override-object-shape)).

```js
// String shorthand
component.setData('ltPropThemeFonts', ['Roboto', 'Open Sans']);

// Override object — pin a specific variant
component.setData('ltPropThemeFonts', [
  { name: 'Roboto', variantKey: '700-normal', label: 'Roboto Bold' }
]);
```

---

### ltPropDefaultFonts

- **HTML Attribute:** `lt-prop-default-fonts`
- **Type:** Array
- **Default:** `[]`

Fonts pinned in the "Default Fonts" section at the bottom of the dropdown. Accepts the same string/override-object format as `ltPropThemeFonts`. These are not filtered by search, category, or language.

---

### ltPropLanguageOptions

- **HTML Attribute:** `lt-prop-language-options`
- **Type:** Array
- **Default:** `[]` (auto-populated)

The list of language filter options shown in the modal sidebar dropdown. **Auto-built** from the `languages` fields of all fonts — the first entry is always `"all"`. Pass a custom array only to restrict or extend the detected set.

---

## 3. Callback Methods

These are used internally by the component. They are set on sub-components via `on-*` attributes in the template.

### onModalShow

Called after the library modal becomes visible. Schedules an `IntersectionObserver` refresh for newly rendered font cards.

### onBeforeModalClose

Called just before the modal closes. Resets the preview text area value to empty.

---

## 4. Utility Functions

Declared in `_lyteUtilFunctions` and bound directly onto the DOM node in `didConnect`.

### open()

Opens the font library modal (`ltPropShow → true`).

```js
document.querySelector('lyte-font-library').open();
```

### close()

Closes the font library modal (`ltPropShow → false`).

```js
document.querySelector('lyte-font-library').close();
```

---

## 5. Font Catalogue Schema

`ltPropFonts` (and `_lyteUiUtils.fontMeta`) is a **plain object keyed by font name**. Each value describes one font family.

```js
_lyteUiUtils.fontMeta = {
  "Roboto": { ... },
  "Open Sans": { ... }
};
```

### Font entry fields

| Field | Type | Description |
|---|---|---|
| `languages` | String | Comma-separated language labels the font supports (e.g. `"English, Tamil"`). Used to build the language filter. |
| `type` | String | Category slug: `"sansserif"`, `"serif"`, `"display"`, `"monospace"`, `"handwriting"`, etc. Empty string falls into `"others"`. |
| `variants` | Object | Maps variant codes to font file identifier strings (see below). |
| `variantNames` | Object | Maps variant codes to `[fileBaseName, displayLabel]` arrays (see below). |
| `subsets` | Object | Script subset metadata — `count`, `range`, `script` per subset. Informational; not used by the UI. |

### `variants` object

Keys are **variant codes**; values are **font file identifier strings** that are appended to `ltPropBaseUrl` to form the font request URL.

```js
variants: {
  400:    "abeezeeregular",   // weight 400, style normal
  "400i": "abeezeeitalic",   // weight 400, style italic
  700:    "abeezeeebold"     // weight 700, style normal
}
```

**Variant code convention:**
- Numeric key (e.g. `400`, `700`) → normal style at that weight
- Numeric + `"i"` suffix (e.g. `"400i"`, `"700i"`) → italic at that weight

### `variantNames` object

Keys are the same variant codes; values are two-element arrays:

```js
variantNames: {
  400:    ["ABeeZee-Regular", "ABeeZee"],        // [fileBaseName, displayLabel]
  "400i": ["ABeeZee-Italic",  "ABeeZee Italic"]
}
```

- **Index 0** — font file base name / internal identifier
- **Index 1** — human-readable display label shown in the variant picker

### Default display variant resolution

When normalising fonts, the component picks the display face in this order:

1. Variant code `400` (normal weight, no italic) — preferred
2. First variant code with no `"i"` suffix (lowest normal weight available)
3. First variant code of any kind

The display URL is: `ltPropBaseUrl + variants[resolvedCode]`

### `subsets` object

```js
subsets: {
  latin: {
    count: 209,
    range: "U+20-7E, U+A0-FF, ...",
    script: "latin"
  },
  latin_ext: { count: 21, range: "...", script: "latin_ext" },
  others:    { count: 3,  range: "...", script: "others"    }
}
```

### Full example entry

```js
"Abhaya Libre": {
  languages: "English, French, Spanish",
  type: "",
  variantNames: {
    400: ["AbhayaLibre-Regular",   "Abhaya Libre Regular"],
    500: ["AbhayaLibre-Medium",    "Abhaya Libre Medium"],
    600: ["AbhayaLibre-SemiBold",  "Abhaya Libre SemiBold"],
    700: ["AbhayaLibre-Bold",      "Abhaya Libre Bold"],
    800: ["AbhayaLibre-ExtraBold", "Abhaya Libre ExtraBold"]
  },
  variants: {
    400: "abhayalibreregular",
    500: "abhayalibremedium",
    600: "abhayalibresemibold",
    700: "abhayalibrebold",
    800: "abhayalibreextrabold"
  },
  subsets: {
    latin:     { count: 219, range: "U+20-7E, ...", script: "latin"     },
    latin_ext: { count: 89,  range: "...",          script: "latin_ext" },
    sinhala:   { count: 80,  range: "...",          script: "sinhala"   },
    others:    { count: 28,  range: "...",          script: "others"    }
  }
}
```

---

## 6. Weight-to-Label Mapping

| Weight | Default Label |
|---|---|
| 100 | Thin |
| 200 | Extra Light |
| 300 | Light |
| 400 | Normal |
| 500 | Medium |
| 600 | Semi Bold |
| 700 | Bold |
| 800 | Extra Bold |
| 900 | Black |

Special cases: `400 normal → "Normal"`, `400 italic → "Italic"`, `700 normal → "Bold"`, `700 italic → "Bold Italic"`. All other italic weights append `" Italic"` to the weight label.

The display label for a variant comes from `variantNames[code][1]` when available.

---

## 7. Font Override Object Shape

Used in `ltPropThemeFonts`, `ltPropDefaultFonts`, and `recentFonts` entries to pin or override a specific variant of a catalogued font.

| Field | Type | Description |
|---|---|---|
| `name` | String | **Required.** Must match a key in `ltPropFonts`. |
| `label` / `displayLabel` | String | Custom display label shown instead of `name`. |
| `variantKey` | String | Variant code to pre-select (e.g. `"700"`, `"400i"`). |
| `variantLabel` | String | Display label for the variant. |
| `weight` | Number | Font weight override. |
| `style` | String | Font style override (`"normal"` or `"italic"`). |
| `url` | String | URL override (bypasses the `baseUrl + identifier` construction). |

---

## 8. Dropdown Sections and Views

The compact dropdown organises fonts into four sections:

| Section | Condition | Source |
|---|---|---|
| Recent Fonts | ≥1 recent font | Automatically tracked on selection (up to 10 entries) |
| Theme Fonts | `ltPropThemeFonts.length > 0` | `ltPropThemeFonts` |
| My Fonts | ≥1 saved font | User-managed via modal Add (+) / Remove (×) icons |
| Default Fonts | Always shown | `ltPropDefaultFonts` |

**Views:**
- **List view** (default): rows with an optional variant chevron (→ sub-menu on hover when the font has multiple variants).
- **Grid view**: card tiles with a preview sample.

The dropdown header contains a live search input that filters all sections except Default Fonts.

---

## 9. Modal Library Browser

The modal (850 × 480 px, freezes background) has three panes:

### Sidebar
- **Search** — filters `visibleFonts` by name.
- **Category navigation** — "My Fonts", "All Fonts", plus one entry per detected `type` value. "Others" is always last.
- **Language dropdown** — filters by a language tag from `ltPropLanguageOptions`.

### Font List (centre)
- Paginated scroll list (`fontPageSize` defaults to 20). More fonts load automatically when the user scrolls to within 20 px of the bottom.
- Each row shows the font name rendered in its own face.
- **+** icon adds to My Fonts; **×** icon removes from My Fonts.
- Clicking a row selects the font and populates the detail pane.

### Detail Pane (right)
- Live preview textarea styled in the selected font.
- Variant picker dropdown (populated from `variantNames`).
- **Aa toggle** — size-ramp panel showing the font at 14, 16, 20, 26, 36, 48 px.
- **ⓘ toggle** — info panel: font family, category, available variants, supported languages.

---

## 10. My Fonts

My Fonts is a user-curated shortlist managed in internal state (`myFonts` — array of font name strings). It is **not persisted** between page loads; the host application must save and restore it externally.

```js
// Read current My Fonts
var myFonts = node.component.getData('myFonts'); // string[]

// Pre-populate
node.component.setData('myFonts', ['Roboto', 'Open Sans']);
```

---

## 11. Lazy Font Loading

Fonts are loaded only when their card enters the viewport (`IntersectionObserver`, 150 px root margin). The injected asset type depends on the constructed URL:

1. **CSS URL** (matches `*.css` or `webfonts.zoho.com/css`): inserts a `<link rel="stylesheet">` into `<head>`, de-duplicated by `data-font-family` attribute.
2. **Direct font file** (`.woff2`, `.woff`, `.ttf`, `.otf`, etc.): appends an `@font-face` rule to a shared `<style id="lyte-font-library-fonts">` tag. Format is auto-detected from the URL extension.

Each font+URL combination is cached in `_loadedFonts` to prevent duplicate injections.

---

## 12. Complete Example

```html
<lyte-font-library
  lt-prop-meta-url="https://cdn.example.com/fonts-meta-info/meta.abc123.js"
  lt-prop-base-url="https://cdn.example.com/fonts/"
  lt-prop-theme-fonts="{{themeFonts}}"
  lt-prop-default-fonts="{{defaultFonts}}"
></lyte-font-library>
```

```js
// The meta.js at lt-prop-meta-url assigns:
// _lyteUiUtils.fontMeta = { "ABeeZee": {...}, "Roboto": {...}, ... }
// The component picks this up automatically and populates ltPropFonts.

// Pin a specific variant in Theme Fonts
var themeFonts = [
  { name: 'Roboto', variantKey: '700', label: 'Roboto Bold' }
];

// Always-visible defaults
var defaultFonts = ['Roboto', 'Open Sans'];

// Open the library modal programmatically
document.querySelector('lyte-font-library').open();

// Read the currently selected font
var node = document.querySelector('lyte-font-library');
var selectedName   = node.component.getData('selectedFontName');      // "Roboto"
var selectedWeight = node.component.getData('selectedVariantWeight');  // 700
var selectedStyle  = node.component.getData('selectedVariantStyle');   // "normal"

// Pre-seed My Fonts
node.component.setData('myFonts', ['ABeeZee', 'Abhaya Libre']);
```
