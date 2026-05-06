# lyte-font-library

## 1. Component Overview

**Registration key:** `lyte-font-library`

`lyte-font-library` is a full-featured font picker that combines a compact dropdown with an optional full-screen modal library browser. The dropdown offers list and grid views, sections for Recent Fonts, Theme Fonts, My Fonts, and Default Fonts, with live search and per-font variant (weight/style) sub-menus. The modal provides a sidebar for category navigation, language filtering, and search; a scrollable paginated font list; a live preview panel; and an Aa size-ramp panel for detailed typography inspection. Fonts are loaded lazily using an `IntersectionObserver`-based strategy: `@font-face` rules (or CSS link tags for hosted fonts) are injected into `<head>` only when a font card enters the viewport.

**Simplest usage:**

```html
<lyte-font-library
  lt-prop-fonts="{{allFonts}}"
  lt-prop-default-fonts="{{defaultFonts}}"
></lyte-font-library>
```

---

## 2. Properties

### Quick reference

| Property | HTML Attribute | Type | Default | Direction |
|---|---|---|---|---|
| `ltPropShow` | `lt-prop-show` | Boolean | `false` | Input |
| `ltPropFonts` | `lt-prop-fonts` | Array | `[]` | Input |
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

### ltPropFonts

- **HTML Attribute:** `lt-prop-fonts`
- **Type:** Array
- **Default:** `[]`

The complete font catalogue. Each element is a **font object** (see [Section 5](#5-font-object-shape)). Changing this array triggers full re-normalisation: categories and language options are rebuilt, filtered/visible lists are recomputed, and the first font in the filtered list is auto-selected if no selection exists.

Accepts either an **array** of font objects (recommended) or a **plain object** keyed by font name (legacy format).

```js
component.setData('ltPropFonts', [
  {
    name: 'Roboto',
    type: 'sansserif',
    languages: 'English',
    variants: [
      { weight: 400, style: 'normal', url: 'https://cdn/roboto-regular.woff2' },
      { weight: 700, style: 'normal', url: 'https://cdn/roboto-bold.woff2' }
    ]
  }
]);
```

---

### ltPropThemeFonts

- **HTML Attribute:** `lt-prop-theme-fonts`
- **Type:** Array
- **Default:** `[]`

Fonts surfaced under the "Theme Fonts" section in both dropdown and grid views. Each element is either a **font name string** (resolved against `ltPropFonts`) or a **font override object** with an optional `variantKey`, `label`, `weight`, `style`, or `url` override.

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

Fonts pinned in the "Default Fonts" section at the bottom of the dropdown. Accepts the same string/override-object format as `ltPropThemeFonts`. These are rendered directly from the prop and are not filtered by search, category, or language.

---

### ltPropLanguageOptions

- **HTML Attribute:** `lt-prop-language-options`
- **Type:** Array
- **Default:** `[]` (auto-populated)

The list of language filter options shown in the modal sidebar dropdown. Normally **auto-built** from the `languages` fields of all fonts in `ltPropFonts` — the first entry is always `"all"`. Pass a custom array only if you want to restrict or extend the detected language set.

---

## 3. Callback Methods

These are set on the component via `on-*` HTML attributes. They are called with `this` bound to the component instance.

### onModalShow

**Attribute:** `on-show` (on the internal `lyte-modal`)

Called after the library modal becomes visible. The component uses this internally to schedule an `IntersectionObserver` refresh for newly rendered font cards.

---

### onBeforeModalClose

**Attribute:** `on-before-close` (on the internal `lyte-modal`)

Called just before the modal closes. The component uses this internally to reset the preview text area value to empty.

---

## 4. Utility Functions

Declared in `_lyteUtilFunctions` and also bound directly onto the DOM node in `didConnect`.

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

## 5. Font Object Shape

Each entry in `ltPropFonts` must have at minimum a `name` field. All other fields are optional.

| Field | Type | Description |
|---|---|---|
| `name` | String | **Required.** Font family name used in CSS `font-family` declarations. |
| `type` | String | Category slug (e.g. `"serif"`, `"sansserif"`, `"monospace"`, `"display"`, `"handwriting"`). Fonts without a type fall into `"others"`. |
| `languages` | String | Comma-separated language labels the font supports (e.g. `"English, Tamil"`). Used to build the language filter. |
| `url` | String | CSS stylesheet URL or direct font file URL for the default variant. Aliases: `cssUrl`, `fontUrl`. |
| `weight` | Number | Font weight for the default display (used when no `variants` array is provided). Default: `400`. |
| `style` | String | Font style for the default display (`"normal"` or `"italic"`). Default: `"normal"`. |
| `variants` | Array | Array of **variant objects** (see [Section 6](#6-variant-object-shape)). When present, the component selects the `weight:400 / style:normal` variant as the display face and builds a variant picker. |
| `variantNames` | Object | Legacy alternative to `variants`. Keys are variant codes (e.g. `"400"`, `"700"`, `"400i"`), values are `[cssClass, label]` arrays. |
| `subsets` | Object | Subset metadata (informational; not used by the component UI directly). |

**Array format example:**
```js
{
  name: 'Lato',
  type: 'sansserif',
  languages: 'English',
  variants: [
    { weight: 300, style: 'normal', url: '//cdn/lato-light.woff2' },
    { weight: 400, style: 'normal', url: '//cdn/lato-regular.woff2' },
    { weight: 700, style: 'normal', url: '//cdn/lato-bold.woff2' },
    { weight: 700, style: 'italic', url: '//cdn/lato-bold-italic.woff2' }
  ]
}
```

**CSS-hosted font (Google Fonts / Zoho Webfonts style):**
```js
{
  name: 'Inter',
  type: 'sansserif',
  languages: 'English',
  url: 'https://webfonts.zoho.com/css?family=Inter:400,700'
}
```
URLs matching `*.css` or `webfonts.zoho.com/css` are loaded via a `<link rel="stylesheet">` tag; all other URLs are injected as `@font-face` rules.

---

## 6. Variant Object Shape

Each element in a font's `variants` array:

| Field | Type | Description |
|---|---|---|
| `weight` | Number | CSS font-weight (e.g. `400`, `700`). Default: `400`. |
| `style` | String | CSS font-style: `"normal"` or `"italic"`. Default: `"normal"`. |
| `url` | String | URL for this specific variant file. Aliases: `cssUrl`, `fontUrl`. |

Variant keys are derived as `"<weight>-<style>"` (e.g. `"400-normal"`, `"700-italic"`).

**Weight-to-label mapping:**

| Weight | Label |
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

Special overrides: `400 normal → "Normal"`, `400 italic → "Italic"`, `700 normal → "Bold"`, `700 italic → "Bold Italic"`. For other italic weights the label is `"<WeightName> Italic"`.

---

## 7. Font Override Object Shape

Used in `ltPropThemeFonts`, `ltPropDefaultFonts`, and `recentFonts` entries to pin or override a specific variant of a font from the catalogue.

| Field | Type | Description |
|---|---|---|
| `name` | String | **Required.** Must match a font name in `ltPropFonts`. |
| `label` / `displayLabel` | String | Custom display label shown instead of `name`. |
| `variantKey` | String | Variant key to pre-select (e.g. `"700-normal"`). |
| `variantLabel` | String | Display label for the variant. |
| `weight` | Number | Font weight override. |
| `style` | String | Font style override. |
| `url` | String | URL override (use when the variant URL differs from the catalogue). |

---

## 8. Dropdown Sections and Views

The compact dropdown (`lyte-dropdown`) organises fonts into four sections:

| Section | Condition | Source |
|---|---|---|
| Recent Fonts | ≥1 recent font | Automatically tracked on selection (up to 10 entries) |
| Theme Fonts | `ltPropThemeFonts.length > 0` | `ltPropThemeFonts` |
| My Fonts | ≥1 saved font | User-managed via modal Add (+) / Remove (×) icons |
| Default Fonts | Always shown | `ltPropDefaultFonts` |

**Views:**
- **List view** (default): `lyte-drop-item` rows with an optional variant chevron (→ sub-menu on hover when the font has multiple variants).
- **Grid view**: card tiles with a preview sample; toggled by the view-toggle buttons in the dropdown header.

The dropdown header contains a live search input. The search filters fonts within all sections **except Default Fonts**.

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
- Shows a live preview textarea styled in the selected font.
- A variant picker dropdown selects the active weight/style.
- **Aa toggle** — slides open the size-ramp panel showing the font at 14, 16, 20, 26, 36, 48 px.
- **ⓘ toggle** — shows the info panel: font family, category, available variants, and supported languages.

---

## 10. My Fonts

My Fonts is a user-curated shortlist managed entirely inside the component's internal state (`myFonts` array of font-name strings). It is **not persisted** between page loads by default; the host application must read the state and save it externally.

To read the current My Fonts list:
```js
var myFonts = node.component.getData('myFonts'); // string[]
```

To pre-populate it:
```js
node.component.setData('myFonts', ['Roboto', 'Lato']);
```

---

## 11. Lazy Font Loading

Fonts are loaded only when their card enters the viewport (via `IntersectionObserver` with a 150 px root margin). The mechanism:

1. **CSS URL** (matches `*.css` or `webfonts.zoho.com/css`): inserts a `<link rel="stylesheet">` into `<head>` with `data-font-family` attribute as a de-duplication key.
2. **Direct font file** (`.woff2`, `.woff`, `.ttf`, `.otf`, `.svg`, `.eot`): appends an `@font-face` rule to a shared `<style id="lyte-font-library-fonts">` tag. Format is auto-detected from the URL extension.
3. **Array of URLs**: builds a multi-`src` `@font-face` rule.

Each font+URL combination is cached in `_loadedFonts` to prevent duplicate injections.

---

## 12. Complete Example

```html
<lyte-font-library
  lt-prop-fonts="{{allFonts}}"
  lt-prop-theme-fonts="{{themeFonts}}"
  lt-prop-default-fonts="{{defaultFonts}}"
></lyte-font-library>
```

```js
// Font catalogue
var allFonts = [
  {
    name: 'Roboto',
    type: 'sansserif',
    languages: 'English',
    variants: [
      { weight: 400, style: 'normal', url: '//cdn/roboto-regular.woff2' },
      { weight: 400, style: 'italic', url: '//cdn/roboto-italic.woff2' },
      { weight: 700, style: 'normal', url: '//cdn/roboto-bold.woff2' }
    ]
  },
  {
    name: 'Noto Sans Tamil',
    type: 'sansserif',
    languages: 'Tamil',
    url: 'https://webfonts.zoho.com/css?family=NotoSansTamil:400'
  }
];

// Pin bold Roboto in the Theme Fonts section
var themeFonts = [{ name: 'Roboto', variantKey: '700-normal', label: 'Roboto Bold' }];

// Always-visible defaults
var defaultFonts = ['Roboto'];

// Open the library modal programmatically
document.querySelector('lyte-font-library').open();

// Read the currently selected font after user interaction
var node = document.querySelector('lyte-font-library');
var selectedName   = node.component.getData('selectedFontName');   // "Roboto"
var selectedWeight = node.component.getData('selectedVariantWeight'); // 700
var selectedStyle  = node.component.getData('selectedVariantStyle');  // "normal"

// Pre-seed My Fonts
node.component.setData('myFonts', ['Noto Sans Tamil']);
```
