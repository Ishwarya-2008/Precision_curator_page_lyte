# lyte-chat-panel

## 1. Component Overview

**Registration key:** `lyte-chat-panel`

`lyte-chat-panel` renders a threaded conversation feed with an inline message input. It accepts an array of chat message objects, groups them by date and by consecutive sender, renders message content as Markdown, and provides a typing-indicator strip for remote participants. The component manages its own scroll position: it automatically scrolls to the bottom when a new message arrives (if the feed was already at the bottom) and tracks unread messages when the user scrolls away. An unread-count banner appears when there are messages below the visible viewport; clicking it scrolls back to the bottom and clears the count. The input area includes an attachment trigger button, a text field, and Enter-to-send behavior.

**Simplest usage:**

```html
<lyte-chat-panel
  lt-prop-chats="{{chats}}"
  lt-prop-current-user="{{me}}"
  on-send="handleSend"
></lyte-chat-panel>
```

---

## 2. Properties

### Quick reference

| Property | HTML Attribute | Type | Default | Two-way |
|---|---|---|---|---|
| `ltPropChats` | `lt-prop-chats` | Array | `[]` | Input |
| `ltPropCurrentUser` | `lt-prop-current-user` | Object | `{}` | Input |
| `ltPropTyping` | `lt-prop-typing` | Array | `[]` | Input |
| `ltPropPlaceholder` | `lt-prop-placeholder` | String | `"Enter your message here..."` | Input |
| `ltPropClass` | `lt-prop-class` | String | `""` | Input |
| `ltPropMaxHeight` | `lt-prop-max-height` | String | `""` | Input |
| `ltPropUnreadCount` | `lt-prop-unread-count` | Number | `0` | Input + Output |

---

### ltPropChats

- **HTML Attribute:** `lt-prop-chats`
- **Type:** Array
- **Default:** `[]`
- **Binding direction:** Input

The full ordered list of chat messages to display. The component processes this array into date-grouped blocks whenever it changes. Each element must conform to the chat object shape described in [Section 5](#5-chat-object-shape).

The component observes the array for item-level changes (`ltPropChats.[]`). When an item is pushed, the feed re-processes, re-renders Markdown, and — if the scroll position was already at the bottom — auto-scrolls down and resets `ltPropUnreadCount` to `0`.

**Example:**

```html
<lyte-chat-panel lt-prop-chats="{{messages}}"></lyte-chat-panel>
```

```js
// Pushing a new message causes the feed to update automatically
Lyte.arrayUtils(component.getData('ltPropChats'), 'push', {
  userId: 'u2',
  createdBy: 'Alice',
  content: 'Hello **world**!',
  createdOn: new Date().toISOString()
});
```

---

### ltPropCurrentUser

- **HTML Attribute:** `lt-prop-current-user`
- **Type:** Object
- **Default:** `{}`
- **Binding direction:** Input

Identifies the user sitting at the keyboard. When the user sends a message, the component constructs a chat object using this value and pushes it into `ltPropChats`. Must conform to the current-user shape:

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | String | Yes | Unique identifier used for avatar color assignment |
| `createdBy` | String | Yes | Display name shown in the chat bubble header |
| `avatar` | String | No | URL of the user's avatar image |

**Example:**

```html
<lyte-chat-panel lt-prop-current-user="{{currentUser}}"></lyte-chat-panel>
```

```js
var currentUser = { userId: 'u1', createdBy: 'Bob', avatar: 'https://example.com/bob.jpg' };
```

---

### ltPropTyping

- **HTML Attribute:** `lt-prop-typing`
- **Type:** Array
- **Default:** `[]`
- **Binding direction:** Input

A list of remote participants who are currently typing. The component renders an animated three-dot typing bubble for each entry at the bottom of the feed. Set this from your application in response to real-time typing events from other users.

The `typingObserver` watches `ltPropTyping.[]` for item-level changes and triggers a re-render of the typing indicator strip. It does **not** scroll the feed. The typing bubble appears at the bottom of the message list, but the user's current reading position is preserved — no automatic scroll occurs when this array changes.

Each element must include an avatar URL. The typing indicator unconditionally renders an `<img>` tag using `typer.avatar` — there is no initial/fallback rendering for the typing indicator. Omitting `avatar` will produce a broken image.

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | String | Yes | Unique identifier |
| `createdBy` | String | Yes | Display name used as the `alt` text on the avatar image |
| `avatar` | String | **Yes** | URL of the participant's avatar image. Must be a valid, resolvable URL — the typing indicator has no fallback rendering. |

**Example:**

```html
<lyte-chat-panel lt-prop-typing="{{typingUsers}}"></lyte-chat-panel>
```

```js
// When a remote user starts typing, add them to the array
Lyte.arrayUtils(component.getData('ltPropTyping'), 'push', {
  userId: 'u3', createdBy: 'Carol', avatar: 'https://example.com/avatars/carol.jpg'
});

// When they stop, remove them
Lyte.arrayUtils(component.getData('ltPropTyping'), 'splice', 0, 1);
```

---

### ltPropPlaceholder

- **HTML Attribute:** `lt-prop-placeholder`
- **Type:** String
- **Default:** `"Enter your message here..."`
- **Binding direction:** Input

The placeholder text shown inside the message input field when it is empty.

**Example:**

```html
<lyte-chat-panel lt-prop-placeholder="Type a message..."></lyte-chat-panel>
```

---

### ltPropClass

- **HTML Attribute:** `lt-prop-class`
- **Type:** String
- **Default:** `""`
- **Binding direction:** Input

An additional CSS class string applied to the inner `.lyteChatPanel` wrapper element. Use this to apply custom theming or layout overrides without wrapping the element in an extra container.

**Example:**

```html
<lyte-chat-panel lt-prop-class="myCustomTheme compactLayout"></lyte-chat-panel>
```

---

### ltPropMaxHeight

- **HTML Attribute:** `lt-prop-max-height`
- **Type:** String
- **Default:** `""`
- **Binding direction:** Input

Sets the `max-height` CSS property on the host element (`lyte-chat-panel`). Accepts any valid CSS length value. When the content exceeds this height the feed area scrolls internally. If left empty, no `max-height` constraint is applied.

This property is observed: changes after initial render take effect immediately.

**Example:**

```html
<lyte-chat-panel lt-prop-max-height="600px"></lyte-chat-panel>
```

---

### ltPropUnreadCount

- **HTML Attribute:** `lt-prop-unread-count`
- **Type:** Number
- **Default:** `0`
- **Binding direction:** Input + Output

Tracks the number of messages the user has not yet seen. When this value is greater than `0`, an unread banner appears above the input area displaying the count. Clicking the banner (or scrolling to the bottom, or focusing the input while already at the bottom) resets this value to `0` and fires the `onRead` callback.

Because this property has both `input` and `output` binding, the component writes back to it directly. Your application can also set it externally — for example, when a new message arrives while the user is scrolled away.

**Example:**

```html
<lyte-chat-panel lt-prop-unread-count="{{unreadCount}}"></lyte-chat-panel>
```

```js
// Increment externally when a push notification arrives
component.setData('ltPropUnreadCount', component.getData('ltPropUnreadCount') + 1);
```

---

## 3. Callbacks

Callbacks are Lyte method bindings. Pass the name of a method defined on the parent component or controller.

---

### onSend

- **Attribute:** `on-send`
- **Trigger:** Fires after the user submits a message — either by pressing Enter (without Shift) or clicking the send action. Fires only when the input contains non-whitespace text.
- **Side effects before firing:** The new chat object has already been pushed into `ltPropChats`, the typing indicator has been cleared, and the input field has been cleared.

**Parameters:**

| # | Name | Type | Description |
|---|---|---|---|
| 1 | `value` | String | The trimmed message text the user typed |
| 2 | `newChat` | Object | The fully constructed chat object that was pushed into `ltPropChats` (see [Section 5](#5-chat-object-shape)) |
| 3 | `component` | HTMLElement | The `lyte-chat-panel` DOM node |

**Return value:** Not used by the component.

**Example:**

```html
<lyte-chat-panel on-send="handleSend"></lyte-chat-panel>
```

```js
actions: {
  handleSend: function (value, newChat, component) {
    // Persist the message to your server
    api.postMessage({ text: value, timestamp: newChat.createdOn });
  }
}
```

---

### onAttach

- **Attribute:** `on-attach`
- **Trigger:** Fires when the user clicks the attachment button (`+`) in the input area.
- **Parameters:**

| # | Name | Type | Description |
|---|---|---|---|
| 1 | `component` | HTMLElement | The `lyte-chat-panel` DOM node |

**Return value:** Not used by the component.

**Example:**

```html
<lyte-chat-panel on-attach="handleAttach"></lyte-chat-panel>
```

```js
actions: {
  handleAttach: function (component) {
    // Open a file picker dialog
    document.getElementById('fileInput').click();
  }
}
```

---

### onRead

- **Attribute:** `on-read`
- **Trigger:** Fires when all unread messages are marked as read. This happens when the user scrolls to the bottom of the feed, focuses the input while already at the bottom, or clicks the unread banner. The callback fires only when `ltPropUnreadCount` was greater than `0` immediately before clearing.

**Scroll behavior differs by trigger path:**

| Trigger | Scroll type | Mechanism |
|---|---|---|
| Unread banner click | Animated — 300 ms ease via `lyte-scrollTo` plugin (`_scrollToBottomAnimated`) | Gives the user visual continuity when jumping from an off-screen position |
| Feed scroll event (user manually scrolled to bottom) | None — scroll already at bottom | `onRead` fires from the native scroll listener |
| Input focus while already at bottom | None — feed position unchanged | `onRead` fires from the focus listener |
| New message arrives while feed was at bottom | Instantaneous (`_scrollToBottom`) | `scrollTop` set directly before `onRead` fires |
| `didConnect` | Instantaneous (`_scrollToBottom`) | Initial render scroll |

**Parameters:**

| # | Name | Type | Description |
|---|---|---|---|
| 1 | `component` | HTMLElement | The `lyte-chat-panel` DOM node |

**Return value:** Not used by the component.

**Example:**

```html
<lyte-chat-panel on-read="handleRead"></lyte-chat-panel>
```

```js
actions: {
  handleRead: function (component) {
    // Sync the "read" state back to your server
    api.markAllRead({ channelId: currentChannelId });
  }
}
```

---

### onTyping

- **Attribute:** `on-typing`
- **Trigger:** Fires when the local user's typing state changes. It fires with `isTyping = true` the first time a character is typed after being idle, and fires with `isTyping = false` either when the input is cleared, when 2 seconds elapse without further input, or immediately before a message is sent.

The component debounces the typing-stop signal: each new keystroke resets a 2-second timer, so the `false` signal is sent 2 seconds after the last keystroke (unless a message is sent first).

**Parameters:**

| # | Name | Type | Description |
|---|---|---|---|
| 1 | `isTyping` | Boolean | `true` when the user started typing, `false` when they stopped |
| 2 | `component` | HTMLElement | The `lyte-chat-panel` DOM node |

**Return value:** Not used by the component.

**Example:**

```html
<lyte-chat-panel on-typing="handleTyping"></lyte-chat-panel>
```

```js
actions: {
  handleTyping: function (isTyping, component) {
    // Broadcast the typing state over WebSocket so other participants see the indicator
    socket.emit('typing', { userId: me.userId, isTyping: isTyping });
  }
}
```

---

## 4. Events

`lyte-chat-panel` does not dispatch any custom DOM events via `dispatchLyteEvent`. All outbound communication is handled exclusively through the callback properties described in [Section 3](#3-callbacks).

---

## 5. Chat Object Shape

The chat objects stored in `ltPropChats` have the following structure:

| Field | Type | Required | Description |
|---|---|---|---|
| `userId` | String | Yes | Unique identifier for the message author. Used internally to assign a consistent color class to the author across the feed and to detect consecutive messages from the same sender. |
| `createdBy` | String | Yes | Display name of the message author. Shown in the bubble header on the first message of a consecutive sequence. |
| `content` | String | Yes | The message body. Rendered as Markdown via the Lyte `$L.markdown()` utility — supports bold, italic, links, paragraphs, and other standard Markdown constructs. |
| `createdOn` | String | Yes | ISO 8601 timestamp string (e.g., `"2024-07-15T09:30:00.000Z"`). Used to derive the date separator label and the per-message time display. |
| `avatar` | String | No | URL of the author's avatar image. When absent the component falls back to a colored circle containing the author's initial. |

**Example object:**

```js
{
  userId: 'u42',
  createdBy: 'Dana Lee',
  content: 'Can you review the PR for **Issue #123**? Link: https://github.com/org/repo/pull/456',
  createdOn: '2024-07-15T09:30:00.000Z',
  avatar: 'https://example.com/avatars/dana.jpg'
}
```

---

## 6. Utility Functions

Utility functions are called directly on the component's DOM node. Retrieve the node via a standard DOM query or a Lyte component reference.

---

### scrollToBottom

**Signature:** `componentNode.scrollToBottom()`

Programmatically scrolls the message feed to the very bottom. The scroll is **instantaneous** — it sets `scrollTop` directly without animation. Call this after externally pushing messages into `ltPropChats` when you need to force the scroll position regardless of where the user was previously scrolled.

This utility delegates to the internal `_scrollToBottom` method, which is also used for the new-message auto-scroll and the initial `didConnect` scroll. All of these paths are instantaneous.

The **animated** scroll path (`_scrollToBottomAnimated`, 300 ms duration via the `lyte-scrollTo` plugin) is used exclusively when the user clicks the unread-count banner. It is an internal method and is not exposed as a utility function.

**Parameters:** None.

**Return value:** `undefined`.

**Example:**

```js
var panel = document.querySelector('lyte-chat-panel');
panel.scrollToBottom();
```

---

### clearInput

**Signature:** `componentNode.clearInput()`

Clears the text input field and resets the internal `inputValue` state to an empty string. Useful when your application needs to discard a draft programmatically — for example, after a failed send that you want to retry on behalf of the user with a different value.

**Parameters:** None.

**Return value:** `undefined`.

**Example:**

```js
var panel = document.querySelector('lyte-chat-panel');
panel.clearInput();
```

---

## 7. CSS Customization

All visual aspects of `lyte-chat-panel` are controlled through CSS custom properties. Override them on the `lyte-chat-panel` selector or any ancestor in your stylesheet.

### CSS Custom Properties

| Custom Property | Default | Applies To |
|---|---|---|
| `--lyte-chat-bg` | `#f0f0f0` | Overall panel background and sticky date-separator background |
| `--lyte-chat-item-gap` | `4px` | Vertical gap between message items in the feed |
| `--lyte-chat-item-margin` | `6px` | Bottom margin on each `.lyteChatItem` row |
| `--lyte-chat-continued-margin` | `2px` | Top margin on continued (no-header) message rows |
| `--lyte-chat-date-font-size` | `14px` | Font size of the date separator label |
| `--lyte-chat-date-font-weight` | `700` | Font weight of the date separator label |
| `--lyte-chat-date-color` | `#333` | Text color of the date separator label |
| `--lyte-chat-avatar-size` | `40px` | Width and height of avatar images and initial circles |
| `--lyte-chat-avatar-gap` | `10px` | Gap between the avatar column and the bubble |
| `--lyte-chat-avatar-font-size` | `16px` | Font size of the initial letter inside avatar circles |
| `--lyte-chat-avatar-initial-bg` | `#e0e0e0` | Fallback background color for initial avatar circles (overridden per-user by color classes) |
| `--lyte-chat-bubble-bg` | `#fff` | Message bubble background color |
| `--lyte-chat-bubble-radius` | `8px` | Message bubble border radius |
| `--lyte-chat-bubble-padding` | `10px 14px` | Padding inside each message bubble |
| `--lyte-chat-bubble-shadow` | `0 1px 2px rgba(0,0,0,0.06)` | Box shadow on message bubbles |
| `--lyte-chat-sender-font-size` | `14px` | Font size of the sender name in the bubble header |
| `--lyte-chat-content-font-size` | `14px` | Font size of message content |
| `--lyte-chat-content-color` | `#222` | Text color of message content |
| `--lyte-chat-link-color` | `#1a73e8` | Link color inside rendered Markdown content |
| `--lyte-chat-time-font-size` | `11px` | Font size of the per-message timestamp |
| `--lyte-chat-time-color` | `#999` | Text color of the per-message timestamp |
| `--lyte-chat-typing-dot-size` | `7px` | Diameter of each dot in the typing indicator animation |
| `--lyte-chat-typing-dot-color` | `#aaa` | Color of the animated typing dots |
| `--lyte-chat-unread-padding` | `10px 16px` | Padding inside the unread-count banner |
| `--lyte-chat-unread-bg` | `#f5c842` | Background color of the unread-count banner |
| `--lyte-chat-unread-color` | `#333` | Text color of the unread-count banner |
| `--lyte-chat-unread-font-size` | `14px` | Font size of the unread-count banner text |
| `--lyte-chat-unread-hover-bg` | `#e6b800` | Background color of the unread banner on hover |
| `--lyte-chat-input-area-bg` | `#fff` | Background color of the input area |
| `--lyte-chat-input-border-color` | `#ddd` | Top border color separating the feed from the input area |
| `--lyte-chat-input-gap` | `8px` | Gap between the attach button and the text field |
| `--lyte-chat-input-padding` | `10px 16px` | Padding around the input area |
| `--lyte-chat-input-font-size` | `14px` | Font size of the input field text |
| `--lyte-chat-input-color` | `#333` | Text color of the input field |
| `--lyte-chat-input-placeholder-color` | `#aaa` | Placeholder text color |
| `--lyte-chat-attach-size` | `32px` | Width and height of the attach button |
| `--lyte-chat-attach-font-size` | `22px` | Font size of the attach button icon |
| `--lyte-chat-attach-color` | `#888` | Default color of the attach button icon |
| `--lyte-chat-attach-hover-color` | `#333` | Hover color of the attach button icon |

### Per-user name color properties

The component cycles through six color slots, assigning each unique `userId` to a slot in encounter order. The slot color applies to both the sender-name text and the avatar-initial background.

| Custom Property | Default | Description |
|---|---|---|
| `--lyte-chat-color-0` | `#7c3aed` | First user color (violet) |
| `--lyte-chat-color-1` | `#e91e8c` | Second user color (pink) |
| `--lyte-chat-color-2` | `#0891b2` | Third user color (cyan) |
| `--lyte-chat-color-3` | `#16a34a` | Fourth user color (green) |
| `--lyte-chat-color-4` | `#d97706` | Fifth user color (amber) |
| `--lyte-chat-color-5` | `#dc2626` | Sixth user color (red) |

### Theming example

```css
lyte-chat-panel {
  --lyte-chat-bg: #1e1e2e;
  --lyte-chat-bubble-bg: #2a2a3e;
  --lyte-chat-content-color: #cdd6f4;
  --lyte-chat-date-color: #a6adc8;
  --lyte-chat-time-color: #585b70;
  --lyte-chat-input-area-bg: #181825;
  --lyte-chat-input-border-color: #313244;
  --lyte-chat-input-color: #cdd6f4;
  --lyte-chat-input-placeholder-color: #585b70;
}
```

### Theme support

No theme-specific LESS override files exist for this component at the time of writing. All theming is accomplished through CSS custom properties.

### Notable CSS class names

| Class | Description |
|---|---|
| `.lyteChatPanel` | Root wrapper element. Also receives the value of `ltPropClass`. |
| `.lyteChatFeed` | Scrollable message list container |
| `.lyteChatDateSep` | Sticky date separator row |
| `.lyteChatDateLabel` | Date separator text span |
| `.lyteChatItem` | Individual message row |
| `.lyteChatItemContinued` | Modifier applied to consecutive messages from the same sender (avatar area is hidden) |
| `.lyteChatAvatarWrap` | Avatar column container |
| `.lyteChatAvatar` | Avatar `<img>` element |
| `.lyteChatAvatarInitial` | Avatar fallback circle with sender initial. Used only for chat messages when no `avatar` URL is provided. Not used by the typing indicator. |
| `.lyteChatColor0` – `.lyteChatColor5` | Per-user color classes applied to sender names and avatar initials |
| `.lyteChatBubble` | Message bubble container |
| `.lyteChatSender` | Sender name text inside a bubble header |
| `.lyteChatMsgContent` | Rendered Markdown message content |
| `.lyteChatTime` | Timestamp text inside each bubble |
| `.lyteChatTypingItem` | Message row containing a typing indicator |
| `.lyteChatTypingBubble` | Bubble holding the animated dots |
| `.lyteChatTypingDot` | Individual animated dot in the typing indicator |
| `.lyteChatUnreadBanner` | Unread-count banner above the input area |
| `.lyteChatUnreadIcon` | Down-arrow icon inside the banner |
| `.lyteChatUnreadText` | Count text inside the banner |
| `.lyteChatInputArea` | Row containing the attach button and text input |
| `.lyteChatAttachBtn` | Attachment trigger — the `<lyte-button>` host element. Receives the layout dimensions (`--lyte-chat-attach-size`) and flex positioning. |
| `.lyteChatAttachBtn button` | The native `<button>` rendered inside the `<lyte-button>` shadow/slot. Carries the icon color, font size, padding, cursor, and hover color styles. Target this selector to override the visual appearance of the icon itself. |
| `.lyteChatInputField` | Text input element |

---

## 8. Accessibility

- The avatar `<img>` element sets `alt` to the sender's `createdBy` display name, providing a text alternative for screen readers.
- The typing-indicator avatar `<img>` element also sets `alt` to the typer's `createdBy` name.
- The message input field receives the placeholder string from `ltPropPlaceholder`, which assistive technology reads as the accessible name when no label element is present. Consider pairing the component with a visible label and associating it via `aria-label` or `aria-labelledby` on the host element when accessibility is a strict requirement.
- Keyboard interaction:
  - **Enter** in the text input submits the message (Shift+Enter is not intercepted and inserts a newline in browsers that support it on `<input type="text">` — note that a plain `<input>` does not support multi-line input, so Shift+Enter has no visible effect in the current implementation).
  - All interactive controls (input, attach button, unread banner) are natively focusable and keyboard-operable.
- No explicit ARIA roles, `aria-live` regions, or focus management are applied by the component. For accessible real-time chat, consider adding `aria-live="polite"` to the `.lyteChatFeed` container via the `ltPropClass` + external CSS approach, or wrapping the component and managing focus externally.

---

## 9. Browser & Framework Notes

- **ES5 compatibility:** The component JS targets ES5 (`ecmaVersion: 5`). No ES6+ syntax is used in the component source.
- **Markdown rendering:** Message content is rendered via `$L.markdown()`, which is part of the Lyte runtime (`bower_components/lyte/`). The Markdown implementation is Lyte-internal; refer to the Lyte framework documentation for the exact Markdown dialect supported.
- **Array mutation:** Mutations to `ltPropChats` must go through `Lyte.arrayUtils()` to trigger reactivity. Direct `Array.prototype.push` calls on the raw array will not cause the feed to re-render.
- **Color assignment stability:** User-to-color mapping is built in encounter order at component initialization and on each full re-process. If the same component instance is used across different chat sessions without being destroyed and re-created, the color assignments may carry over from the previous session. Destroy and re-create the component (or replace the full `ltPropChats` array) when switching sessions.
- **Plugin dependency — `lyte-scrollTo`:** `lyte-chat-panel` uses the `lyte-scrollTo` plugin (`$L(feed).scrollTo(...)`) to drive the animated scroll triggered by the unread banner click. The plugin must be present in the bundle for the banner click scroll to animate. All other scroll operations (new messages, `didConnect`, the `scrollToBottom` utility) are instantaneous and do not depend on this plugin.
- **Sub-component dependency — `lyte-button`:** The attachment trigger in the input area is rendered as a `<lyte-button>` component. The `lyte-button` registration must be present in the bundle. The `lyte-button` host element receives the class `.lyteChatAttachBtn`; the inner native `<button>` element it renders is targeted by `.lyteChatAttachBtn button` in the component styles.
- **Single-line input:** The input field is `<input type="text">`, which does not support multi-line editing. If multi-line composition is required, this would need to be addressed at the component level.

---

## 10. Full Usage Example

```html
<!DOCTYPE html>
<html>
<head>
  <!-- Load Lyte runtime and component bundle -->
  <script src="bower_components/lyte/lyte.js"></script>
  <script src="dist/lyte-ui-component.js"></script>
  <link rel="stylesheet" href="dist/lyte-ui-component.css" />

  <style>
    lyte-chat-panel {
      width: 400px;
      --lyte-chat-bg: #f7f8fc;
      --lyte-chat-bubble-bg: #ffffff;
    }
  </style>
</head>
<body>

<lyte-chat-panel
  lt-prop-chats="{{messages}}"
  lt-prop-current-user="{{me}}"
  lt-prop-typing="{{typingUsers}}"
  lt-prop-placeholder="Type a message and press Enter"
  lt-prop-max-height="500px"
  lt-prop-unread-count="{{unreadCount}}"
  on-send="handleSend"
  on-attach="handleAttach"
  on-read="handleRead"
  on-typing="handleTyping"
></lyte-chat-panel>

<script>
Lyte.Component.register('my-app', {
  data: function () {
    return {
      messages: Lyte.attr('array', { default: [
        {
          userId: 'u1',
          createdBy: 'Alice',
          content: 'Hey team, meeting at **3 pm** today.',
          createdOn: '2024-07-15T08:00:00.000Z'
        },
        {
          userId: 'u2',
          createdBy: 'Bob',
          content: 'Got it, see you there!',
          createdOn: '2024-07-15T08:01:00.000Z'
        }
      ]}),
      me: Lyte.attr('object', { default: { userId: 'u3', createdBy: 'Carol' } }),
      typingUsers: Lyte.attr('array', { default: [] }),
      unreadCount: Lyte.attr('number', { default: 0 })
    };
  },

  actions: {
    handleSend: function (value, newChat, component) {
      // Send to server; newChat is already in ltPropChats
      console.log('Sent:', value);
    },

    handleAttach: function (component) {
      document.getElementById('filePicker').click();
    },

    handleRead: function (component) {
      console.log('All messages marked as read');
    },

    handleTyping: function (isTyping, component) {
      // Broadcast over WebSocket
      console.log('User typing:', isTyping);
    }
  }
});
</script>

</body>
</html>
```
