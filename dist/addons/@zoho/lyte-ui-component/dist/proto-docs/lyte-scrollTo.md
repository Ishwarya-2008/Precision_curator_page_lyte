# lyte-scrollTo Plugin

**File:** `plugins/lyte-scrollTo.js`
**Invoked via:** `$L(element).scrollTo(val, options)`

Animates scrolling of any scrollable DOM element (or the window) to a target position or element. Built on top of `$L.animate()`. Cancels any in-progress scroll animation on the same element before starting a new one.

---

## Signature

```js
$L( scrollableElement ).scrollTo( val, options );
```

---

## Parameters

### `val` — scroll target (required)

| Type | Description |
|------|-------------|
| `number` | Absolute pixel value to scroll to (e.g. `1000`) |
| `string` | Pixel value as string, or percentage string (e.g. `'50%'`) |
| `{ top, left }` object | Explicit scroll position per axis (e.g. `{ top: 500 }`) |
| DOM element | Scrolls the container to bring that element into view |
| `$L` object | Scrolls to bring the first matched element into view |

### `options` — configuration object (optional)

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `duration` | number | `0` | Animation duration in milliseconds. `0` = instantaneous |
| `axis` | string | `'xy'` | Which axes to scroll. `'x'`, `'y'`, or `'xy'` |
| `queue` | boolean | `false` | If `true`, animates x and y axes sequentially (splits duration evenly). If `false`, animates both simultaneously |
| `offset` | number \| `{ top, left }` | `0` | Adjustment added to the final computed scroll position |
| `margin` | boolean | `false` | When scrolling to a DOM element, subtract its margin and border from the offset |
| `onAfter` | function | — | Callback fired after animation completes. Called with `(val, options)` |
| `onAfterFirst` | function | — | When `queue: true`, callback fired after the first axis finishes. Called with `(val, options)` |

---

## Usage Examples

### Scroll to absolute pixel position (animated)
```js
$L(feed).scrollTo({ top: 1000 }, { duration: 300 });
```

### Scroll to the bottom of a container
```js
$L(feed).scrollTo({ top: feed.scrollHeight }, { duration: 300 });
```

### Scroll to a DOM element
```js
var target = document.querySelector('.myMessage');
$L(feed).scrollTo(target, { duration: 500 });
```

### Scroll to a percentage position
```js
$L(feed).scrollTo('50%', { duration: 400, axis: 'y' });
```

### Instantaneous scroll (no animation)
```js
$L(feed).scrollTo({ top: 500 });
// or equivalently:
$L(feed).scrollTo({ top: 500 }, { duration: 0 });
```

### With completion callback
```js
$L(feed).scrollTo({ top: feed.scrollHeight }, {
    duration: 300,
    onAfter: function(val, opts) {
        console.log('Scroll complete');
    }
});
```

### Sequential axis animation
```js
// Scrolls x first, then y, each taking 200ms
$L(feed).scrollTo({ top: 500, left: 200 }, { duration: 400, axis: 'xy', queue: true });
```

---

## Static API

### `$L.scrollTo()`
Scrolls the `window` to the top. No parameters.

```js
$L.scrollTo();
```

### `$L.scrollTo.defaults`
Global defaults object. Can be overridden to change defaults for all scrollTo calls.

```js
$L.scrollTo.defaults = {
    axis: 'xy',
    duration: 0
};
```

---

## Behaviour Notes

- **Cancels in-progress animations**: Calling `scrollTo` on an element that is already animating cancels the previous animation immediately before starting the new one. This prevents scroll conflicts when rapidly triggering scrolls.
- **Negative scroll support**: Handles RTL/negative scroll environments automatically via `_lyteUiUtils.isNegativeScroll()`.
- **DOM element targeting**: When `val` is a DOM element, the plugin computes the relative offset between the element's `getBoundingClientRect()` and the container's `getBoundingClientRect()`, so the result is always accurate regardless of page position.
- **`duration: 0`** is equivalent to a direct `scrollTop` assignment — no animation frame is used.

---

## Usage in this codebase

`lyte-chat-panel` uses this plugin for animated scroll when the unread message banner is clicked:

```js
_scrollToBottomAnimated: function () {
    var feed = this.$node.querySelector('.lyteChatFeed');
    if (feed) {
        $L(feed).scrollTo({ top: feed.scrollHeight }, { duration: 300 });
    }
}
```

All other internal scrolls in `lyte-chat-panel` (typing indicator, new messages, `didConnect`) use direct `scrollTop` assignment for instantaneous behaviour.
