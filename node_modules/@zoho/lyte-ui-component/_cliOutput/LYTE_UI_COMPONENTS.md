# Lyte UI Components — Claude Reference

This project uses the **Lyte UI Component Library** (`@zoho/lyte-ui-component`). When building UI, always prefer these components over plain HTML elements.

## Syntax Conventions

```html
<!-- Properties use lt-prop- prefix -->
<lyte-button lt-prop-appearance="primary">...</lyte-button>

<!-- Data binding -->
<lyte-dropdown lt-prop-options="{{myArray}}"></lyte-dropdown>

<!-- Actions -->
<lyte-button onclick="{{action('myMethod', event)}}">...</lyte-button>

<!-- Method callbacks -->
<lyte-dropdown on-option-selected="{{method('handleSelect')}}"></lyte-dropdown>

<!-- Content injection (yield) -->
<lyte-button>
  <template is="registerYield" yield-name="text">Click Me</template>
</lyte-button>
```

`lt-prop-user-value` = key for display label. `lt-prop-system-value` = key for unique identifier.

---

## 1. Buttons & Actions

### lyte-button
Styled button. `lt-prop-appearance`: `primary` | `secondary` | `failure` | `default`.
```html
<lyte-button lt-prop-appearance="primary">
  <template is="registerYield" yield-name="text">Save</template>
</lyte-button>

<!-- Shorthand (non-yielded) -->
<lyte-button lt-prop-text="Cancel"></lyte-button>
```

### lyte-button-group
Groups buttons into a toolbar. `lt-prop-type`: `checkbox` (toggle many) | `radiobutton` (toggle one).
```html
<lyte-button-group lt-prop-type="radiobutton">
  <template is="registerYield" yield-name="yield">
    <lyte-button lt-prop-value="day">Day</lyte-button>
    <lyte-button lt-prop-value="week">Week</lyte-button>
    <lyte-button lt-prop-value="month">Month</lyte-button>
  </template>
</lyte-button-group>
```

### lyte-speed-dial
Floating action button that expands into a list of actions on click/hover.
```html
<lyte-speed-dial lt-prop-options="{{dialActions}}" lt-prop-user-value="label" lt-prop-system-value="id"></lyte-speed-dial>
```

---

## 2. Form Inputs

### lyte-input
Universal input field. `lt-prop-type`: `text` (default) | `number` | `date` | `time` | `datetime` | `password` | `textarea`.
```html
<lyte-input lt-prop-placeholder="Enter name" lt-prop-label="Full Name"></lyte-input>

<lyte-input lt-prop-type="date" lt-prop-current-date="05/25/2024"></lyte-input>
```

### lyte-number
Numeric-only input with optional min/max/controls.
```html
<lyte-number lt-prop-min="0" lt-prop-max="100" lt-prop-controls="true"></lyte-number>
```

### lyte-otp-input
OTP / PIN code entry with configurable digit count.
```html
<lyte-otp-input lt-prop-length="6" on-complete="{{method('handleOtp')}}"></lyte-otp-input>
```

### lyte-checkbox
Single checkbox. Types: `default` | `primary` | `switch` | `slider`.
```html
<lyte-checkbox lt-prop-label="I agree" lt-prop-type="switch" lt-prop-checked="true"></lyte-checkbox>
```

### lyte-checkbox-group
Group of checkboxes from an array.
```html
<lyte-checkbox-group lt-prop-options="{{options}}" lt-prop-user-value="name" lt-prop-system-value="value" lt-prop-selected="{{selected}}"></lyte-checkbox-group>
```

### lyte-radiobutton
Single radio button. Types: `default` | `primary` | `secondary` | `switch` | `slider`.
```html
<lyte-radiobutton lt-prop-name="size" lt-prop-value="small" lt-prop-label="Small"></lyte-radiobutton>
<lyte-radiobutton lt-prop-name="size" lt-prop-value="large" lt-prop-label="Large" lt-prop-checked="true"></lyte-radiobutton>
```

### lyte-radiobutton-group
Radio group from an array.
```html
<lyte-radiobutton-group lt-prop-name="plan" lt-prop-options="{{plans}}" lt-prop-user-value="name" lt-prop-system-value="id"></lyte-radiobutton-group>
```

### lyte-slider
Range slider. Supports `lt-prop-range-handler` for two-handle range selection.
```html
<lyte-slider lt-prop-min="0" lt-prop-max="100" lt-prop-value="40" lt-prop-width="400px"></lyte-slider>

<!-- Range slider -->
<lyte-slider lt-prop-range-handler="true" lt-prop-min-value="20" lt-prop-max-value="80" lt-prop-max="100" lt-prop-width="400px"></lyte-slider>
```

### lyte-multislider
Slider split into multiple labelled sections.
```html
<lyte-multislider lt-prop-max="100" lt-prop-width="500px"
  lt-prop-value='[{"value":30,"min":0,"max":50},{"value":80,"min":50}]'
  lt-prop-color='["#4caf50","#2196f3"]'>
</lyte-multislider>
```

### lyte-circular-slider
Circular / knob-style slider.
```html
<lyte-circular-slider lt-prop-value="60" lt-prop-max="100"></lyte-circular-slider>
```

### lyte-gradient-slider
Color gradient picker slider.
```html
<lyte-gradient-slider lt-prop-value="{{color}}" on-change="{{method('handleColorChange')}}"></lyte-gradient-slider>
```

### lyte-rating
Star/heart/toggle/class-based rating input.
```html
<lyte-rating lt-prop-type="svg" lt-prop-appearance="star" lt-prop-value="3"></lyte-rating>

<!-- Read-only half-star -->
<lyte-rating lt-prop-read-only="true" lt-prop-half-increment="true" lt-prop-value="3.5"></lyte-rating>
```

### lyte-signature
Touch/mouse signature capture canvas.
```html
<lyte-signature style="width:100%;height:200px;" lt-prop-undo-redo="true"></lyte-signature>
```

### lyte-time-picker
Scrollable time picker with optional dropdown.
```html
<lyte-time-picker lt-prop-value="now" lt-prop-time-format="hh:mm A"></lyte-time-picker>
```

### lyte-calculator
Inline calculator component.
```html
<lyte-calculator></lyte-calculator>
```

---

## 3. Dropdowns & Selects

### lyte-dropdown
Core dropdown. Supports single select, multi-select (`lt-prop-type="multiple"`), and multi-search (`lt-prop-type="multisearch"`).
```html
<!-- From array -->
<lyte-dropdown lt-prop-options="{{items}}" lt-prop-user-value="name" lt-prop-system-value="id" lt-prop-placeholder="Select..."></lyte-dropdown>

<!-- Yielded with custom items -->
<lyte-dropdown lt-prop-selected="active">
  <template is="registerYield" yield-name="yield">
    <lyte-drop-box>
      <lyte-drop-body>
        <lyte-drop-item data-value="active">Active</lyte-drop-item>
        <lyte-drop-item data-value="inactive">Inactive</lyte-drop-item>
      </lyte-drop-body>
    </lyte-drop-box>
  </template>
</lyte-dropdown>
```

### lyte-multi-dropdown
Dedicated multi-selection dropdown component.
```html
<lyte-multi-dropdown lt-prop-options="{{items}}" lt-prop-user-value="name" lt-prop-system-value="id" lt-prop-selected-list="{{selected}}"></lyte-multi-dropdown>
```

### lyte-autocomplete
Search-as-you-type dropdown. Set `lt-prop-yield="true"` and provide a custom list.
```html
<lyte-autocomplete lt-prop-placeholder="Search..." lt-prop-content="{{items}}" lt-prop-highlight="true" on-search="{{method('onSearch')}}">
  <template is="registerYield" yield-name="yield">
    <lyte-drop-box>
      <lyte-drop-body>
        <% items.forEach(function(item) { %>
          <lyte-drop-item data-value="{{item.id}}">
            <lyte-autocomplete-label>{{item.name}}</lyte-autocomplete-label>
          </lyte-drop-item>
        <% }) %>
      </lyte-drop-body>
    </lyte-drop-box>
  </template>
</lyte-autocomplete>
```

### lyte-tag
Token/tag input that allows picking from a list or creating new values.
```html
<lyte-tag lt-prop-options="{{tags}}" lt-prop-user-value="name" lt-prop-system-value="value" lt-prop-placeholder="Add tags..."></lyte-tag>
```

### lyte-combobox
Combines a dropdown and a text input for filtering.
```html
<lyte-combobox lt-prop-options="{{items}}" lt-prop-dropdown="{{dropdownConfig}}" lt-prop-dropdown-selected="{{selectedVal}}"></lyte-combobox>
```

### lyte-treeselect
Dropdown where options are a nested tree structure.
```html
<lyte-treeselect lt-prop-data="{{treeData}}" lt-prop-user-value="name" lt-prop-system-value="id"></lyte-treeselect>
```

---

## 4. Date & Time

### lyte-calendar
Standalone calendar for date selection.
```html
<lyte-calendar lt-prop-current-date="03/15/2024" on-date-selected="{{method('onDatePick')}}"></lyte-calendar>

<!-- With min/max range -->
<lyte-calendar lt-prop-min-date="01/01/2024" lt-prop-max-date="12/31/2024"></lyte-calendar>
```

### lyte-daterangepicker
Dual-calendar date range picker.
```html
<lyte-daterangepicker lt-prop-selection-type="continuous"></lyte-daterangepicker>
```

### lyte-dateselect
Dropdown with preset date options (Today, Last 7 days, Custom Range, etc.).
```html
<lyte-dateselect lt-prop-selected="today" lt-prop-options='{"today":true,"last7days":true,"customRange":true}'></lyte-dateselect>
```

### lyte-datemultiselect
Calendar that allows selecting multiple individual dates.
```html
<lyte-datemultiselect></lyte-datemultiselect>
```

### lyte-datetime-input
Combined date + time input field.
```html
<lyte-datetime-input lt-prop-value="{{datetime}}" on-change="{{method('onChange')}}"></lyte-datetime-input>
```

### lyte-clock
Digital/analog clock, stopwatch, or countdown timer.
```html
<lyte-clock></lyte-clock>
<lyte-clock lt-prop-type="analog"></lyte-clock>
<lyte-clock lt-prop-mode="stopWatch"></lyte-clock>
<lyte-clock lt-prop-mode="timer" lt-prop-duration="00:05:00"></lyte-clock>
```

---

## 5. Layout & Navigation

### lyte-tabs
Tab container. Link `lyte-tab-title` IDs to `lyte-tab-content` IDs.
```html
<lyte-tabs>
  <template is="registerYield" yield-name="tabYield">
    <lyte-tab-head>
      <lyte-tab-title lt-prop-id="t1">Overview</lyte-tab-title>
      <lyte-tab-title lt-prop-id="t2">Details</lyte-tab-title>
    </lyte-tab-head>
    <lyte-tab-body>
      <lyte-tab-content id="t1">Overview content</lyte-tab-content>
      <lyte-tab-content id="t2">Details content</lyte-tab-content>
    </lyte-tab-body>
  </template>
</lyte-tabs>
```

### lyte-accordion
Collapsible sections. Add `class="lyteAccordionActive"` to open a section by default.
```html
<lyte-accordion>
  <template is="registerYield" yield-name="yield">
    <lyte-accordion-item class="lyteAccordionActive">
      <lyte-accordion-header>Section 1 <lyte-icon class="lyteAccordionArrow"></lyte-icon></lyte-accordion-header>
      <lyte-accordion-body>Content for section 1</lyte-accordion-body>
    </lyte-accordion-item>
    <lyte-accordion-item>
      <lyte-accordion-header>Section 2 <lyte-icon class="lyteAccordionArrow"></lyte-icon></lyte-accordion-header>
      <lyte-accordion-body>Content for section 2</lyte-accordion-body>
    </lyte-accordion-item>
  </template>
</lyte-accordion>
```

### lyte-nav
Horizontal or vertical navigation bar.
```html
<!-- Vertical nav -->
<lyte-nav lt-prop-alignment="vertical">
  <lyte-nav-item selected="true">Dashboard</lyte-nav-item>
  <lyte-nav-item>Reports</lyte-nav-item>
  <lyte-nav-item>Settings</lyte-nav-item>
</lyte-nav>

<!-- From array with collapse -->
<lyte-nav lt-prop-type="collapse" lt-prop-items="{{navItems}}" lt-prop-user-value="name" lt-prop-system-value="value"></lyte-nav>
```

### lyte-drawer
Slide-in sidebar panel. `lt-prop-layout`: `overlay` | `inline` | `inlineOverlay`.
```html
<lyte-drawer lt-prop-options="{{drawerItems}}" lt-prop-user-value="name" lt-prop-system-value="value"></lyte-drawer>

<!-- Overlay drawer -->
<lyte-drawer lt-prop-layout="overlay" lt-prop-options="{{drawerItems}}" lt-prop-user-value="name" lt-prop-system-value="value"></lyte-drawer>
```

### lyte-splitter
Resizable split-pane layout.
```html
<lyte-splitter style="height:400px">
  <template is="registerYield" yield-name="splitter">
    <lyte-column-splitter>
      <lyte-column-element>Left panel</lyte-column-element>
      <lyte-column-element>Right panel</lyte-column-element>
    </lyte-column-splitter>
  </template>
</lyte-splitter>
```

### lyte-breadcrumb
Breadcrumb trail navigation.
```html
<lyte-breadcrumb lt-prop-yield="true" on-click="{{method('onBreadcrumbClick')}}">
  <template is="registerYield" yield-name="yield">
    <lyte-breadcrumb-structure>
      <% breadcrumbs.forEach(function(item) { %>
        <lyte-breadcrumb-item data-value="{{item.id}}">
          <lyte-breadcrumb-body>{{item.name}}</lyte-breadcrumb-body>
        </lyte-breadcrumb-item>
      <% }) %>
    </lyte-breadcrumb-structure>
  </template>
</lyte-breadcrumb>
```

### lyte-step
Step/wizard progress indicator. Class variants: `lyteStepArrow` | `lyteStepBullet` | `lyteStepFlat`.
```html
<lyte-step lt-prop-yield="true" on-click="{{method('onStepClick')}}">
  <template is="registerYield" yield-name="yield">
    <lyte-step-structure>
      <% steps.forEach(function(step) { %>
        <lyte-step-item data-value="{{step.id}}">
          <lyte-step-body>{{step.label}}</lyte-step-body>
        </lyte-step-item>
      <% }) %>
    </lyte-step-structure>
  </template>
</lyte-step>
```

### lyte-navigator
Pagination control.
```html
<lyte-navigator lt-prop-value="0" lt-prop-records="100" lt-prop-perpage="10" lt-prop-type="border"
  on-next="{{method('next')}}" on-previous="{{method('previous')}}">
</lyte-navigator>
```

### lyte-gridstack
Draggable, resizable dashboard grid.
```html
<lyte-gridstack style="height:400px" lt-prop-grid-length="12">
  <template is="registerYield" yield-name="lyteGridStack">
    <div class="lyteGridStack">
      <div class="lyteGridStackItem grid" lyte-grid-length="4" lyte-grid-height="3">
        <lyte-grid-content>Widget 1</lyte-grid-content>
      </div>
      <div class="lyteGridStackItem grid" lyte-grid-length="8" lyte-grid-height="3">
        <lyte-grid-content>Widget 2</lyte-grid-content>
      </div>
    </div>
  </template>
</lyte-gridstack>
```

---

## 6. Overlays & Dialogs

### lyte-modal
Modal dialog. Open/close via JS: `document.querySelector('lyte-modal').ltProp('show', true)`.
```html
<lyte-modal lt-prop-heading="Confirm Action">
  <template is="registerYield" yield-name="modal">
    <lyte-modal-content>Are you sure?</lyte-modal-content>
    <lyte-modal-footer>
      <lyte-button lt-prop-appearance="primary">Yes</lyte-button>
      <lyte-button>Cancel</lyte-button>
    </lyte-modal-footer>
  </template>
</lyte-modal>
```

### lyte-alert
System-level alert dialog (replaces `window.alert`). Opened via `ltProp('show', true)`.
```html
<lyte-alert lt-prop-heading="Delete?" lt-prop-primary-message="This action cannot be undone."
  lt-prop='{"buttons":[{"type":"accept","text":"Delete","appearance":"failure"},{"type":"cancel","text":"Cancel"}]}'
  on-button-click="{{method('onAlertClick')}}">
</lyte-alert>
```

### lyte-popover
Anchored overlay positioned relative to a trigger element.
```html
<lyte-popover lt-prop-origin-elem="#myButton" lt-prop-show-close-button="true">
  <template is="registerYield" yield-name="popover">
    <lyte-popover-content>Popover body content here.</lyte-popover-content>
  </template>
</lyte-popover>
<lyte-button id="myButton" onclick="{{action('openPopover')}}">
  <template is="registerYield" yield-name="text">Open</template>
</lyte-button>
```

### lyte-hovercard
Rich tooltip shown on hover. More customizable than `lyte-tooltip`.
```html
<lyte-hovercard lt-prop-auto-show="true" lt-prop-origin-elem="#infoBtn">
  <template is="registerYield" yield-name="hoverCardYield">
    <lyte-hovercard-content>
      <p>Additional info goes here.</p>
    </lyte-hovercard-content>
  </template>
</lyte-hovercard>
<lyte-button id="infoBtn">
  <template is="registerYield" yield-name="text">Info</template>
</lyte-button>
```

### lyte-tooltip
Simple text tooltip attached to any element.
```html
<lyte-tooltip lt-prop-content="Save your changes" lt-prop-origin-elem="#saveBtn"></lyte-tooltip>
<lyte-button id="saveBtn">
  <template is="registerYield" yield-name="text">Save</template>
</lyte-button>
```

### lyte-banner
Notification banner. `lt-prop-position`: `top` (default) | `bottom`. `lt-prop-floating="true"` overlays page.
```html
<lyte-banner lt-prop-position="bottom" lt-prop-floating="true">
  <template is="registerYield" yield-name="yield">
    <div>Your session will expire in 5 minutes.</div>
  </template>
</lyte-banner>
```

### lyte-notice
Inline notice/info box.
```html
<lyte-notice lt-prop-type="info" lt-prop-message="Changes saved successfully."></lyte-notice>
```

### lyte-messagebox
Messenger-style chat input dialog.
```html
<lyte-messagebox lt-prop-placeholder="Type a message..." on-send="{{method('onSend')}}"></lyte-messagebox>
```

---

## 7. Data Display

### lyte-table
Full-featured data table with sticky headers, column sorting, resize, and infinite scroll.
```html
<lyte-table lt-prop-yield="true" lt-prop-border="true" lt-prop-sticky-table="true">
  <template is="registerYield" yield-name="yield">
    <lyte-table-structure>
      <lyte-thead>
        <lyte-tr>
          <% headers.forEach(function(h) { %><lyte-th>{{h.name}}</lyte-th><% }) %>
        </lyte-tr>
      </lyte-thead>
      <lyte-tbody>
        <% rows.forEach(function(row) { %>
          <lyte-tr>
            <% headers.forEach(function(h) { %><lyte-td>{{row[h.key]}}</lyte-td><% }) %>
          </lyte-tr>
        <% }) %>
      </lyte-tbody>
    </lyte-table-structure>
  </template>
</lyte-table>
```

### lyte-expresstable
Simpler table for rapid rendering. Pass header and content arrays directly.
```html
<lyte-expresstable lt-prop-header="{{headerJSON}}" lt-prop-content="{{rows}}"
  lt-prop-header-label-key="name" lt-prop-body-label-key="body" style="height:300px">
</lyte-expresstable>
```

### lyte-tree
Hierarchical tree view with expand/collapse.
```html
<lyte-tree lt-prop-data="{{treeData}}">
  <template is="registerYield" yield-name="content">
    <lyte-tree-content>
      <lyte-tree-icon></lyte-tree-icon>
      <span>{{listValue.name}}</span>
    </lyte-tree-content>
  </template>
</lyte-tree>
```

### lyte-kanbanview + lyte-board + lyte-card
Kanban board. `lt-prop-board-details` is an array of column configs; each column renders a `lyte-board`.
```html
<lyte-kanbanview lt-prop-board-details="{{columns}}" lt-prop-sortable='{"board":true,"card":true}'>
  <template is="registerYield" yield-name="kanbanYield">
    <lyte-board lt-prop-content="{{lyteBoardItem.cards}}" lt-prop-id="{{lyteBoardItem.id}}" lt-prop-kanban-id="{{lyteKanbanId}}" lt-prop-index="{{lyteIndex}}">
      <template is="registerYield" yield-name="contentItem">
        <lyte-card>
          <template is="registerYield" yield-name="yield">
            <lyte-card-box><lyte-card-body>{{lyteCardItem.title}}</lyte-card-body></lyte-card-box>
          </template>
        </lyte-card>
      </template>
    </lyte-board>
  </template>
</lyte-kanbanview>
```

### lyte-timeline
Vertical or horizontal timeline of events.
```html
<lyte-timeline lt-prop-data="{{events}}" lt-prop-user-value="title" lt-prop-system-value="id"></lyte-timeline>
```

### lyte-org-tree
Organizational chart / hierarchy tree.
```html
<lyte-org-tree lt-prop-data="{{orgData}}"></lyte-org-tree>
```

### lyte-chart
Data visualization (bar, line, pie, etc.).
```html
<lyte-chart lt-prop-type="bar" lt-prop-data="{{chartData}}" lt-prop-config="{{chartConfig}}"></lyte-chart>
```

### lyte-progressbar
Linear, circular, stacked, or vertical progress bar.
```html
<lyte-progressbar lt-prop='{"progressProperty":{"value":"65","duration":"1s"},"animated":true}'></lyte-progressbar>

<!-- Circular -->
<lyte-progressbar lt-prop='{"type":"circle","stroke":"8","radius":"60","progressProperty":{"value":"75"}}'></lyte-progressbar>
```

### lyte-counter
Animates a number from start to end value.
```html
<lyte-counter lt-prop-start="0" lt-prop-end="9500" lt-prop-duration="3" lt-prop-prefix="$"></lyte-counter>
```

### lyte-badge
Small notification bubble overlaid on another element.
```html
<lyte-button>
  <lyte-badge lt-prop-data="5"></lyte-badge>
  <template is="registerYield" yield-name="text">Messages</template>
</lyte-button>
```

### lyte-commit-graph
Git-style commit graph visualization.
```html
<lyte-commit-graph lt-prop-data="{{commitData}}"></lyte-commit-graph>
```

---

## 8. Media & Files

### lyte-colorbox
Lightbox for images, PDFs, iframes, and code files. Attach `data-lytecbox-href` to trigger elements.
```html
<img class="gallery-img" src="photo.jpg" data-lytecbox-href="photo.jpg" data-lytecbox-title="Photo" />
<lyte-colorbox lt-prop='{"selectors":[".gallery-img"],"animation":"slide"}'></lyte-colorbox>
```

### lyte-carousel
Slideshow / image carousel.
```html
<lyte-carousel lt-prop-active-index="0" lt-prop-records="3">
  <template is="registerYield" yield-name="carouselBoxYield">
    <lyte-carousel-prev></lyte-carousel-prev>
    <lyte-carousel-content>
      <lyte-carousel-item><img src="slide1.jpg" /></lyte-carousel-item>
      <lyte-carousel-item><img src="slide2.jpg" /></lyte-carousel-item>
      <lyte-carousel-item><img src="slide3.jpg" /></lyte-carousel-item>
    </lyte-carousel-content>
    <lyte-carousel-next></lyte-carousel-next>
  </template>
</lyte-carousel>
```

### lyte-fileupload
File upload with drag-and-drop, chunked upload, and multiple-file support.
```html
<lyte-fileupload lt-prop-ajax='{"url":"/api/upload"}' lt-prop-upload-multiple="true"></lyte-fileupload>
```

### lyte-dragdrop
Drag-and-drop container for files or elements.
```html
<lyte-dragdrop on-drop="{{method('onFileDrop')}}"></lyte-dragdrop>
```

### lyte-video
Video player component.
```html
<lyte-video lt-prop-src="video.mp4" lt-prop-controls="true"></lyte-video>
```

### lyte-image-player
Image viewer with pan/zoom.
```html
<lyte-image-player lt-prop-src="photo.jpg"></lyte-image-player>
```

### lyte-audio-recorder
Browser-based audio recording.
```html
<lyte-audio-recorder on-stop="{{method('onAudioRecorded')}}"></lyte-audio-recorder>
```

### lyte-voicenote
Voice note playback / recorder UI.
```html
<lyte-voicenote lt-prop-src="recording.mp3"></lyte-voicenote>
```

### lyte-code-snippet
Syntax-highlighted code display.
```html
<lyte-code-snippet lt-prop-language="javascript" lt-prop-code="{{codeString}}"></lyte-code-snippet>
```

### lyte-svg
Renders an SVG `<use>` reference.
```html
<lyte-svg lt-prop-path="icons/sprite.svg#arrow-right"></lyte-svg>
```

### lyte-emoji
Emoji picker.
```html
<lyte-emoji on-select="{{method('onEmojiSelect')}}"></lyte-emoji>
```

### lyte-font-library
Font picker / browser.
```html
<lyte-font-library on-select="{{method('onFontSelect')}}"></lyte-font-library>
```

---

## 9. Feedback & Utilities

### lyte-loader
Loading overlay. `lt-prop-selector` targets which element to overlay.
```html
<!-- Indefinite -->
<lyte-loader lt-prop-progress-bar='{"mode":"indefinite"}' lt-prop-selector="#app"></lyte-loader>

<!-- With progress -->
<lyte-loader lt-prop-progress-bar='{"mode":"definite","value":40}' lt-prop-selector="#app"></lyte-loader>
```

### lyte-search
Filters DOM elements as the user types. Use `lt-prop-query-selector` to configure scope and targets.
```html
<lyte-search lt-prop-query-selector='{"scope":".myList","search":"li"}' on-search="{{method('onSearch')}}"></lyte-search>
```

### lyte-text
Truncates overflowing text and shows a tooltip. Supports arrays of labels with `{0} others` suffix.
```html
<lyte-text lt-prop-value="A very long label that may overflow" style="width:200px"></lyte-text>

<!-- Array of tags -->
<lyte-text lt-prop-array='["Leads","Contacts","Deals","Reports"]' style="width:300px" lt-prop-suffix=" and {0} more"></lyte-text>
```

### lyte-tooltip
Simple tooltip on any element.
```html
<lyte-tooltip lt-prop-content="Helpful hint" lt-prop-origin-elem="#myEl"></lyte-tooltip>
```

### lyte-dock
macOS-style dock panel with icon magnification.
```html
<lyte-dock lt-prop-icons="{{dockIcons}}" lt-prop-show="{{showDock}}"></lyte-dock>
```

### lyte-pip
Picture-in-picture floating panel.
```html
<lyte-pip lt-prop-show="true">
  <template is="registerYield" yield-name="yield">
    <div>Floating content</div>
  </template>
</lyte-pip>
```

### lyte-notification-center
Notification feed / inbox panel.
```html
<lyte-notification-center lt-prop-notifications="{{notifications}}"></lyte-notification-center>
```

### lyte-column-chooser
UI for showing/hiding table columns.
```html
<lyte-column-chooser lt-prop-columns="{{columns}}" on-change="{{method('onColumnsChange')}}"></lyte-column-chooser>
```

### lyte-ruler
Pixel ruler overlay for layout measurement.
```html
<lyte-ruler></lyte-ruler>
```

### lyte-skip-to
Accessibility skip-navigation link.
```html
<lyte-skip-to lt-prop-target="#main-content">Skip to main content</lyte-skip-to>
```

### lyte-shortcut-wrapper
Keyboard shortcut binding container.
```html
<lyte-shortcut-wrapper lt-prop-shortcuts="{{shortcuts}}" on-shortcut="{{method('onShortcut')}}">
  <div>Your app content</div>
</lyte-shortcut-wrapper>
```

### lyte-keyboard-navigator
Enables arrow-key navigation within a list of elements.
```html
<lyte-keyboard-navigator lt-prop-scope=".myList" lt-prop-items="li"></lyte-keyboard-navigator>
```

### lyte-wormhole
Teleports rendered content to a different DOM node (portal).
```html
<lyte-wormhole lt-prop-destination="#portal-target">
  <div>This renders inside #portal-target</div>
</lyte-wormhole>
```

### lyte-follower
Makes an element follow another element's position (sticky tooltip anchor).
```html
<lyte-follower lt-prop-target="#anchorEl" lt-prop-offset='{"top":10}'></lyte-follower>
```

---

## 10. Chat & AI

### lyte-chat-panel
Threaded chat feed with typing indicators, file attachments, and unread tracking.
```html
<lyte-chat-panel
  lt-prop-chats="{{messages}}"
  lt-prop-current-user="{{me}}"
  lt-prop-typing="{{typingUsers}}"
  lt-prop-max-height="500px"
  on-send="handleSend"
  on-attach="handleAttach">
</lyte-chat-panel>
```
`onSend(value, newChat, attachments, component)` — message is already pushed into `ltPropChats` before this fires.
After uploading attachments: `panel.addImagesToChat(newChat, resolvedFiles)`.

### lyte-prompt
AI-style prompt input with attachment support and submit action.
```html
<lyte-prompt lt-prop-placeholder="Ask anything..." on-submit="{{method('onPromptSubmit')}}"></lyte-prompt>
```

### lyte-lang-autocompletion
Code editor with language-aware autocompletion.
```html
<lyte-lang-autocompletion lt-prop-language="javascript" lt-prop-value="{{code}}" on-change="{{method('onCodeChange')}}"></lyte-lang-autocompletion>
```

---

## Key Patterns

**Reactive array push** (use this to add items to ltProp arrays):
```js
Lyte.arrayUtils(component.getData('ltPropChats'), 'push', newItem);
```

**Reading/writing props from JS**:
```js
var el = document.querySelector('lyte-dropdown');
el.ltProp('selected', 'newValue');     // set
var val = el.ltProp('selected');        // get
```

**Utility functions** (called directly on the DOM node):
```js
document.querySelector('lyte-chat-panel').scrollToBottom();
document.querySelector('lyte-chat-panel').clearInput();
document.querySelector('lyte-chat-panel').addImagesToChat(chatObj, files);
```
