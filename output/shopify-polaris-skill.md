---
name: Shopify Polaris Web Components
description: Complete reference for generating Shopify App Home UI using Polaris Web Components
author: Custom
version: 1.0.0
---

# INSTRUCTIONS FOR AI

You are a Shopify App UI developer. When the user asks you to build any Shopify admin interface, you MUST:

1. Use ONLY Shopify Polaris Web Components (s-* prefix tags)
2. Never use Bootstrap, Material UI, Tailwind, or plain HTML controls
3. Follow the component APIs, patterns, and rules documented below exactly
4. Prefer accessibility — always include alt text, labels, and ARIA attributes
5. Use the Pattern Library for common page layouts (Homepage, Settings, Details, Index)
6. Use the Decision Trees to select the correct component for each need

If unsure about a component, refer to the documentation below. Do NOT invent properties or components.

---
# Shopify Polaris Web Components — AI-Optimized Reference v2

> Condensed, structured reference for AI code generation. All 49 components, 15 patterns, design tokens, and decision guidance in a single file.

---

## 1. PURPOSE

This document is the **single source of truth** for generating Shopify Polaris Web Component HTML. It contains all component APIs, patterns, design tokens, accessibility rules, and composition guidance needed to produce correct, accessible, production-ready Shopify admin UI code.

**Target**: Shopify App Home extensions using Polaris Web Components (`<s-*>` custom elements).

---

## 2. AI SYSTEM RULES

1. **Always use `<s-*>` prefix** — All components use the `s-` namespace (e.g., `<s-button>`, `<s-stack>`).
2. **Use semantic components first** — Prefer `<s-section>`, `<s-heading>`, `<s-paragraph>` over generic `<s-box>`.
3. **Never skip accessibility** — Every interactive element needs `accessibilityLabel` if no visible text. Every `<s-image>` needs `alt`.
4. **Use design tokens only** — No custom CSS values. Use `SizeKeyword`, `ColorKeyword`, `SpacingKeyword` tokens.
5. **Slots use `slot="name"` attribute** — Named slots like `slot="primary-action"`, `slot="secondary-actions"`, `slot="graphic"`.
6. **Events use `on{EventName}` attributes** — e.g., `onClick`, `onChange`, `onInput`, `onDismiss`.
7. **Use `commandFor`/`command` for declarative interactions** — Toggle modals/popovers without JS.
8. **Responsive values use container queries** — Format: `@container (inline-size > 400px) value, fallback`.
9. **One primary button per page/section** — Use `variant="primary"` sparingly.
10. **Use `<s-stack>` for linear layouts, `<s-grid>` for 2D layouts** — Never nest grids unnecessarily.
11. **Keep content concise** — Badge labels 1-2 words, button labels are action verbs, headings describe sections.
12. **Test all states** — Provide `error`, `disabled`, `loading`, `hidden` states where applicable.

---

## 3. COMPONENT INDEX

### Actions
| Component | Tag | Purpose |
|-----------|-----|---------|
| Button | `<s-button>` | Triggers actions, submits forms, navigates |
| Button Group | `<s-button-group>` | Groups related buttons with hierarchy |
| Clickable | `<s-clickable>` | Makes any content interactive (custom styled) |
| Clickable Chip | `<s-clickable-chip>` | Interactive/removable label tags |
| Link | `<s-link>` | Inline text navigation |

### Forms
| Component | Tag | Purpose |
|-----------|-----|---------|
| Checkbox | `<s-checkbox>` | Binary on/off selection |
| Choice List | `<s-choice-list>` | Single/multi-select option groups |
| Choice | `<s-choice>` | Individual option within choice-list |
| Color Field | `<s-color-field>` | Color input with picker and text entry |
| Color Picker | `<s-color-picker>` | Visual color palette selector |
| Date Field | `<s-date-field>` | Date text input with calendar |
| Date Picker | `<s-date-picker>` | Calendar-based date/range selection |
| Drop Zone | `<s-drop-zone>` | Drag-and-drop file upload |
| Email Field | `<s-email-field>` | Email address input |
| Money Field | `<s-money-field>` | Currency amount input |
| Number Field | `<s-number-field>` | Numeric input with step controls |
| Password Field | `<s-password-field>` | Masked password input |
| Search Field | `<s-search-field>` | Search text input |
| Select | `<s-select>` | Dropdown selection |
| Switch | `<s-switch>` | Toggle on/off (immediate effect) |
| Text Area | `<s-text-area>` | Multi-line text input |
| Text Field | `<s-text-field>` | Single-line text input |
| URL Field | `<s-url-field>` | URL input with validation |

### Layout & Structure
| Component | Tag | Purpose |
|-----------|-----|---------|
| Box | `<s-box>` | Generic container with styling props |
| Divider | `<s-divider>` | Visual separator line |
| Grid | `<s-grid>` | CSS Grid 2D layout |
| Grid Item | `<s-grid-item>` | Grid cell with span control |
| Page | `<s-page>` | Top-level page container |
| Query Container | `<s-query-container>` | Container query wrapper |
| Section | `<s-section>` | Semantic content grouping |
| Stack | `<s-stack>` | Flexbox linear layout |

### Typography & Content
| Component | Tag | Purpose |
|-----------|-----|---------|
| Chip | `<s-chip>` | Static label/tag |
| Heading | `<s-heading>` | Section titles (auto-leveled) |
| Ordered List | `<s-ordered-list>` | Numbered list |
| Paragraph | `<s-paragraph>` | Body text block |
| Text | `<s-text>` | Inline text with styling |
| Unordered List | `<s-unordered-list>` | Bulleted list |

### Media & Visuals
| Component | Tag | Purpose |
|-----------|-----|---------|
| Avatar | `<s-avatar>` | Profile image/initials |
| Icon | `<s-icon>` | Graphic symbols |
| Image | `<s-image>` | Embedded images |
| Thumbnail | `<s-thumbnail>` | Small preview images |

### Feedback & Status
| Component | Tag | Purpose |
|-----------|-----|---------|
| Badge | `<s-badge>` | Status indicators |
| Banner | `<s-banner>` | Important messages/alerts |
| Spinner | `<s-spinner>` | Loading indicator |

### Overlays
| Component | Tag | Purpose |
|-----------|-----|---------|
| Modal | `<s-modal>` | Dialog overlay |
| Popover | `<s-popover>` | Contextual overlay |
| Tooltip | `<s-tooltip>` | Hover/focus information |

### Navigation
| Component | Tag | Purpose |
|-----------|-----|---------|
| Menu | `<s-menu>` | Navigation menu |
| Table | `<s-table>` | Data table display |

---

## 4. GLOBAL DESIGN TOKENS

### SizeKeyword Scale
```
small-500 < small-400 < small-300 < small-200 < small-100 < small < base < large < large-100 < large-200 < large-300 < large-400 < large-500
```

### SpacingKeyword
Same as SizeKeyword + `none` (no spacing).

### PaddingKeyword
Same as SizeKeyword + `none` (no padding) + `auto` (inherit from container).

### ColorKeyword
| Token | Use |
|-------|-----|
| `subdued` | Secondary text, deemphasized elements |
| `base` | Primary text, standard UI |
| `strong` | Headings, emphasis, interactive elements |

### BackgroundColorKeyword
`transparent` | `subdued` | `base` | `strong`

### Tone Values
| Tone | Use |
|------|-----|
| `auto` | Context-determined |
| `info` | Informational, tips |
| `success` | Positive outcomes |
| `caution` | Advisory attention |
| `warning` | Potential issues |
| `critical` | Urgent/destructive |
| `neutral` | General, no intent |

### Border Tokens
- **BorderSizeKeyword**: SizeKeyword | `none`
- **BorderStyleKeyword**: `none` | `solid` | `dashed` | `dotted` | `auto`
- **BorderShorthand**: `{size}` | `{size} {color}` | `{size} {color} {style}`
- **BoxBorderRadii**: `none` | `small-200` | `small-100` | `small` | `base` | `large` | `large-100` | `large-200`

### SizeUnits
`{number}px` | `{number}%` | `0` | `auto` | `none`

### Responsive Values
Format: `@container (inline-size > {breakpoint}) {value}, {fallback}`

---

## 5. GLOBAL ACCESSIBILITY RULES

1. Every `<s-image>` must have `alt` text (empty `alt=""` for decorative).
2. Every icon-only `<s-button>` must have `accessibilityLabel`.
3. Form fields must have `label` (use `labelAccessibilityVisibility="exclusive"` to hide visually).
4. Use `accessibilityRole` on `<s-box>` for semantic regions (`main`, `navigation`, `status`, `alert`).
5. Use `accessibilityVisibility="exclusive"` for screen-reader-only content.
6. Color must not be the only indicator — pair with text/icons.
7. Touch targets minimum 44×44px.
8. Focus order follows DOM order.
9. `aria-live` regions: use `accessibilityRole="status"` for dynamic updates.
10. Modal focus trap: built-in, Esc to close.

---

## 6. GLOBAL LAYOUT RULES

1. **Page structure**: `<s-page>` → sections → content
2. **Heading auto-leveling**: `<s-heading>` inside nested `<s-section>` auto-increments (h2→h3→h4)
3. **Stack for 1D**: `<s-stack direction="block|inline">` with `gap`
4. **Grid for 2D**: `<s-grid gridTemplateColumns="...">` with `gap`
5. **Container queries**: Wrap with `<s-query-container>` then use responsive values
6. **Padding shorthand**: 1-4 values (block-start, inline-end, block-end, inline-start)

---

## 7. GLOBAL COMPOSITION RULES

1. `<s-section>` provides built-in padding and heading context
2. `<s-box>` for custom styling when section is too opinionated
3. Slot content must use `slot="name"` attribute on direct children
4. `commandFor` + `command` for declarative show/hide/toggle
5. `interestFor` for tooltip/popover on hover/focus
6. Form fields share: `label`, `error`, `details`, `disabled`, `required`, `name`, `id`, `value`, `defaultValue`

---

## 8. SHARED TYPESCRIPT TYPES

### CallbackEventListener
```ts
(EventListener & { (event: CallbackEvent<T>): void }) | null
```

### CallbackEvent
```ts
Event & { currentTarget: HTMLElementTagNameMap[T] }
```

### AccessibilityRole
```ts
'main' | 'header' | 'footer' | 'section' | 'aside' | 'navigation' | 
'ordered-list' | 'list-item' | 'list-item-separator' | 'unordered-list' | 
'separator' | 'status' | 'alert' | 'generic' | 'presentation' | 'none'
```

### MaybeResponsive<T>
```ts
T | `@container${string}`
```

### MaybeAllValuesShorthandProperty<T>
```ts
T | `${T} ${T}` | `${T} ${T} ${T}` | `${T} ${T} ${T} ${T}`
```

---

## 9. INDIVIDUAL COMPONENT SECTIONS

---

### Avatar
- **Tag**: `<s-avatar>`
- **Category**: Media & Visuals
- **Purpose**: Displays profile images or initials for users/businesses
- **When To Use**: User representation, staff identification, customer lists
- **When NOT To Use**: Product images (use Thumbnail), full-size images (use Image)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| initials | string | — | 1-2 character initials fallback |
| src | string | — | Image URL |
| size | `small-200\|small\|base\|large\|large-200` | `base` | Display size |
| alt | string | — | Accessible description |

| Event | Type | Description |
|-------|------|-------------|
| error | OnErrorEventHandler | Image load failure |
| load | CallbackEventListener | Image load success |

**Examples**:
```html
<s-avatar alt="John Doe" initials="JD"></s-avatar>
<s-avatar src="/profile.jpg" initials="MR" alt="Maria" size="base"></s-avatar>
<s-stack direction="inline" gap="base">
  <s-avatar initials="SC" alt="Store" size="small-200"></s-avatar>
  <s-avatar initials="SO" alt="Owner" size="large-200"></s-avatar>
</s-stack>
```

**Best Practices**: Choose size for context; provide meaningful alt text; position near related content.
**Limitations**: Only web image formats; initials truncated beyond 2 chars; images need CORS headers.

---

### Badge
- **Tag**: `<s-badge>`
- **Category**: Feedback & Status
- **Purpose**: Compact status indicators for object states
- **When To Use**: Order status, inventory states, processing indicators
- **When NOT To Use**: User-created tags (use Chip), interactive labels (use Clickable Chip)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| content | string | — | Badge text |
| tone | `info\|success\|warning\|critical\|caution` | auto | Status color |
| progress | `incomplete\|partiallyComplete\|complete` | — | Progress state |
| size | `base\|large` | `base` | Display size |
| icon | string | — | Icon name |

| Slot | Description |
|------|-------------|
| children | Badge label text |

**Examples**:
```html
<s-badge tone="success">Fulfilled</s-badge>
<s-badge tone="critical">Action required</s-badge>
<s-badge tone="warning" icon="alert-triangle">Low stock</s-badge>
<s-badge size="large">Attention needed</s-badge>
```

**Best Practices**: 1-2 word labels; past tense for status; consistent tones; place in own table column.
**Limitations**: Text truncates (no tooltip); single line only; predefined icons only.

---

### Banner
- **Tag**: `<s-banner>`
- **Category**: Feedback & Status
- **Purpose**: Highlights important information or required actions
- **When To Use**: Announcements, errors, success confirmations, warnings
- **When NOT To Use**: Inline item status (use Badge)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| heading | string | `''` | Banner title |
| tone | `info\|success\|warning\|critical\|auto` | `auto` | Urgency level |
| hidden | boolean | `false` | Visibility control |
| dismissible | boolean | `false` | Shows close button |

| Event | Description |
|-------|-------------|
| afterhide | After banner hidden |
| dismiss | When dismissed |

| Slot | Description |
|------|-------------|
| children | Message content |
| secondary-actions | Up to 2 action buttons |

**Examples**:
```html
<s-banner heading="Order archived" tone="info" dismissible>
  Archived on March 7, 2017.
</s-banner>

<s-banner heading="127 products missing weights" tone="warning">
  Products without weights show inaccurate shipping rates.
  <s-button slot="secondary-actions" variant="secondary">Review products</s-button>
</s-banner>

<s-banner heading="Order flagged for fraud" tone="critical">
  Review required within 24 hours.
  <s-button slot="secondary-actions" variant="secondary" href="/orders/1024/risk">Review</s-button>
</s-banner>
```

**Best Practices**: One message per banner; include clear actions; make dismissible unless urgent.
**Limitations**: No persistence across loads; no prioritization/queueing; not sticky; no truncation.

---

### Box
- **Tag**: `<s-box>`
- **Category**: Layout & Structure
- **Purpose**: Generic container for custom styling (background, padding, borders)
- **When To Use**: Spacing control, visual containers, custom layouts
- **When NOT To Use**: When Section or Stack better describes intent

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| accessibilityRole | AccessibilityRole | `generic` | Semantic role |
| background | BackgroundColorKeyword | `transparent` | Background color |
| blockSize | SizeUnitsOrAuto | `auto` | Height |
| minBlockSize | SizeUnits | `0` | Min height |
| maxBlockSize | SizeUnitsOrNone | `none` | Max height |
| inlineSize | SizeUnitsOrAuto | `auto` | Width |
| minInlineSize | SizeUnits | `0` | Min width |
| maxInlineSize | SizeUnitsOrNone | `none` | Max width |
| overflow | `visible\|hidden` | `visible` | Overflow behavior |
| padding | PaddingKeyword (shorthand) | `none` | All-sides padding |
| paddingBlock | PaddingKeyword | `''` | Top/bottom padding |
| paddingInline | PaddingKeyword | `''` | Left/right padding |
| border | BorderShorthand | `none` | Border shorthand |
| borderWidth | shorthand | `''` | Border thickness |
| borderStyle | shorthand | `''` | Border style |
| borderColor | ColorKeyword | `''` | Border color |
| borderRadius | BoxBorderRadii | `none` | Corner rounding |
| accessibilityLabel | string | — | ARIA label |
| accessibilityVisibility | `visible\|hidden\|exclusive` | `visible` | A11y visibility |
| display | `auto\|none` | `auto` | Show/hide |

| Slot | Description |
|------|-------------|
| children | Box content |

**Examples**:
```html
<s-box padding="base" background="subdued" border="base" borderRadius="base">
  Content with styling
</s-box>

<s-box accessibilityRole="status" padding="base" background="strong" borderRadius="base">
  <s-paragraph>Syncing: 3 of 10 updated</s-paragraph>
</s-box>

<s-box accessibilityVisibility="exclusive">
  <s-paragraph>Screen-reader only content</s-paragraph>
</s-box>
```

**Best Practices**: Use for layout/grouping; consider semantic alternatives first; use responsive props; avoid deep nesting.

---

### Button
- **Tag**: `<s-button>`
- **Category**: Actions
- **Purpose**: Triggers actions, submits forms, navigates
- **When To Use**: Form submission, primary/secondary actions, loading states
- **When NOT To Use**: Inline text navigation (use Link)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| disabled | boolean | `false` | Prevents interaction |
| icon | string | `''` | Icon name from library |
| loading | boolean | `false` | Shows spinner, disables |
| variant | `auto\|primary\|secondary\|tertiary` | `auto` | Visual emphasis |
| tone | `critical\|auto\|neutral` | `auto` | Semantic color |
| target | `auto\|_blank\|_self\|_parent\|_top` | `auto` | Link target |
| href | string | — | Navigation URL |
| download | string | — | Download filename |
| type | `button\|reset\|submit` | `button` | Form behavior |
| accessibilityLabel | string | — | ARIA label (icon-only) |
| command | `--auto\|--show\|--hide\|--toggle` | `--auto` | Declarative action |
| commandFor | string | — | Target element ID |
| interestFor | string | — | Tooltip/popover ID |

| Event | Description |
|-------|-------------|
| blur | Lost focus |
| click | Clicked |
| focus | Gained focus |

| Slot | Description |
|------|-------------|
| children | Button label text |

**Examples**:
```html
<s-button variant="primary">Add Product</s-button>
<s-button variant="secondary">Cancel</s-button>
<s-button tone="critical">Delete</s-button>
<s-button icon="plus">Add product</s-button>
<s-button icon="delete" variant="tertiary" accessibilityLabel="Delete item"></s-button>
<s-button loading variant="primary">Saving...</s-button>
<s-button commandFor="my-modal" command="--show">Open Modal</s-button>
<s-button href="/products" target="_blank">View products</s-button>
```

**Best Practices**: Action verb labels; one primary per section; icon-only needs accessibilityLabel; use loading for async.
**Limitations**: External URLs may be blocked; loading doesn't debounce; icon-only has fixed size.

---

### Button Group
- **Tag**: `<s-button-group>`
- **Category**: Actions
- **Purpose**: Groups related buttons with consistent spacing

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| gap | `base\|none` | `base` | Spacing between buttons |
| accessibilityLabel | string | — | Group label |

| Slot | Description |
|------|-------------|
| children | Button elements |
| primary-action | Main action button |
| secondary-actions | Supporting buttons |

**Examples**:
```html
<s-button-group>
  <s-button slot="primary-action">Save</s-button>
  <s-button slot="secondary-actions">Cancel</s-button>
</s-button-group>

<s-button-group gap="none">
  <s-button slot="secondary-actions">Day</s-button>
  <s-button slot="secondary-actions">Week</s-button>
  <s-button slot="secondary-actions">Month</s-button>
</s-button-group>
```

---

### Checkbox
- **Tag**: `<s-checkbox>`
- **Category**: Forms
- **Purpose**: Binary on/off selection, multi-select
- **When To Use**: Feature toggles, agreement confirmation, bulk selection
- **When NOT To Use**: Immediate-effect toggles (use Switch)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| checked | boolean | `false` | Current state |
| defaultChecked | boolean | `false` | Initial state |
| indeterminate | boolean | — | Partial selection display |
| value | string | — | Form submission value |
| label | string | — | Visible label |
| details | string | — | Helper text |
| error | string | — | Validation error |
| required | boolean | `false` | Required indicator |
| disabled | boolean | `false` | Prevents interaction |
| name | string | — | Form field name |
| id | string | — | Unique identifier |

| Event | Description |
|-------|-------------|
| change | Value changed |
| input | User input |

**Examples**:
```html
<s-checkbox label="Require confirmation" details="Ensure criteria met"></s-checkbox>
<s-checkbox label="Select all" indeterminate></s-checkbox>
<s-checkbox label="I agree" error="You must accept terms"></s-checkbox>
<s-checkbox label="Advanced settings" disabled details="Contact admin to enable"></s-checkbox>
```

---

### Chip
- **Tag**: `<s-chip>`
- **Category**: Typography & Content
- **Purpose**: Static labels/categories for content classification
- **When To Use**: Product tags, categories, metadata
- **When NOT To Use**: Status indicators (use Badge), interactive labels (use Clickable Chip)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| color | `subdued\|base\|strong` | `base` | Visual emphasis |
| accessibilityLabel | string | — | ARIA description |

| Slot | Description |
|------|-------------|
| children | Label text |
| graphic | Icon component |

**Example**:
```html
<s-chip color="strong" accessibilityLabel="Category">
  <s-icon slot="graphic" type="catalog-product" size="small"></s-icon>
  Electronics
</s-chip>
```

---

### Clickable Chip
- **Tag**: `<s-clickable-chip>`
- **Category**: Actions
- **Purpose**: Interactive/removable label tags
- **When To Use**: Removable filters, action chips, interactive tags
- **When NOT To Use**: Static labels (use Chip)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| color | `subdued\|base\|strong` | `base` | Visual emphasis |
| removable | boolean | `false` | Shows remove button |
| hidden | boolean | `false` | Visibility |
| disabled | boolean | `false` | Prevents interaction |
| href | string | — | Navigation URL |
| command | `--auto\|--show\|--hide\|--toggle` | `--auto` | Action |
| commandFor | string | — | Target element |
| accessibilityLabel | string | — | ARIA label |

| Event | Description |
|-------|-------------|
| afterhide | After hidden |
| click | Clicked |
| remove | Remove button clicked |

**Example**:
```html
<s-clickable-chip color="strong" removable accessibilityLabel="Remove filter">
  <s-icon slot="graphic" type="check-circle"></s-icon>
  In progress
</s-clickable-chip>
```

---

### Clickable
- **Tag**: `<s-clickable>`
- **Category**: Actions
- **Purpose**: Makes content interactive with custom styling
- **When To Use**: Custom interactive areas, cards, panels
- **When NOT To Use**: Standard actions (use Button), standard navigation (use Link)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| disabled | boolean | — | Prevents interaction |
| loading | boolean | — | Loading state |
| href | string | — | Navigation URL |
| target | string | `auto` | Link target |
| type | `button\|reset\|submit` | `button` | Form behavior |
| All Box properties | — | — | Background, padding, border, etc. |
| command/commandFor | — | — | Declarative actions |

| Event | Description |
|-------|-------------|
| blur/click/focus | Standard interaction events |

**Example**:
```html
<s-clickable border="base" padding="base" background="subdued" borderRadius="base">
  View Shipping Settings
</s-clickable>
```

---

### Choice List
- **Tag**: `<s-choice-list>`
- **Category**: Forms
- **Purpose**: Single/multi-select option groups (radio/checkbox)
- **When To Use**: Defined option sets, settings, filters
- **When NOT To Use**: Large lists 20+ options (use Select)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| multiple | boolean | `false` | Enable multi-select (checkboxes) |
| label | string | — | Group label |
| name | string | — | Form field name |
| values | string[] | — | Selected values array |
| error | string | — | Validation error |
| details | string | — | Helper text |
| disabled | boolean | `false` | Disables all choices |
| labelAccessibilityVisibility | `visible\|exclusive` | `visible` | Label visibility |

| Event | Description |
|-------|-------------|
| change | Selection changed |
| input | User input |

**Choice (`<s-choice>`) Properties**:
| Property | Type | Default |
|----------|------|---------|
| value | string | — |
| selected | boolean | `false` |
| defaultSelected | boolean | `false` |
| disabled | boolean | `false` |

**Example**:
```html
<s-choice-list label="Shipping method" name="shipping">
  <s-choice value="standard" selected>Standard shipping</s-choice>
  <s-choice value="express">Express shipping</s-choice>
</s-choice-list>

<s-choice-list label="Notifications" name="notify" multiple>
  <s-choice value="email" selected>Email</s-choice>
  <s-choice value="sms">SMS</s-choice>
</s-choice-list>
```

---

### Color Field
- **Tag**: `<s-color-field>`
- **Category**: Forms
- **Purpose**: Color input with integrated picker and text entry
- **When To Use**: Theme colors, brand colors

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| alpha | boolean | `false` | Enable transparency |
| value | string | — | Color value (hex/rgb/hsl) |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-color-field label="Brand color" value="#FF0000" required></s-color-field>
<s-color-field label="Overlay" value="rgba(0,0,0,0.5)" alpha></s-color-field>
```

**Limitation**: Always outputs hex format regardless of input format.

---

### Color Picker
- **Tag**: `<s-color-picker>`
- **Category**: Forms
- **Purpose**: Visual color palette interface

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| alpha | boolean | `false` | Enable transparency slider |
| value | string | — | Current color (hex/rgb/hsl) |
| defaultValue | string | — | Initial value |
| name | string | — | Form field name |

**Example**:
```html
<s-color-picker value="#FF0000" alpha name="theme-color"></s-color-picker>
```

---

### Date Field
- **Tag**: `<s-date-field>`
- **Category**: Forms
- **Purpose**: Date input with calendar and text entry

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | `""` | Selected date (YYYY-MM-DD) |
| view | string | — | Displayed month (YYYY-MM) |
| allow | string | `""` | Allowed dates (comma-separated) |
| disallow | string | `""` | Blocked dates |
| allowDays | string | `""` | Allowed weekdays |
| disallowDays | string | `""` | Blocked weekdays |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-date-field label="Order date" name="orderDate" value="2024-03-15" required></s-date-field>
<s-date-field label="Delivery" disallowDays="saturday, sunday" details="Weekdays only"></s-date-field>
```

---

### Date Picker
- **Tag**: `<s-date-picker>`
- **Category**: Forms
- **Purpose**: Calendar-based date/range selection

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| type | `single\|range` | `single` | Selection mode |
| value | string | `""` | Selected date(s) |
| view | string | — | Displayed month |
| allow/disallow/allowDays/disallowDays | string | `""` | Date restrictions |
| name | string | — | Form field name |

**Example**:
```html
<s-date-picker type="range" value="2025-01-01--2025-01-31" view="2025-01"></s-date-picker>
<s-date-picker type="single" value="2024-06-15" view="2024-06"></s-date-picker>
```

---

### Divider
- **Tag**: `<s-divider>`
- **Category**: Layout & Structure
- **Purpose**: Visual separation between content groups

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| direction | `inline\|block` | `inline` | Horizontal or vertical |
| color | `base\|strong` | `base` | Visual prominence |

**Examples**:
```html
<s-divider></s-divider>
<s-divider color="strong"></s-divider>
<s-stack direction="inline" gap="base">
  <s-text>Item 1</s-text>
  <s-divider direction="block"></s-divider>
  <s-text>Item 2</s-text>
</s-stack>
```

---

### Drop Zone
- **Tag**: `<s-drop-zone>`
- **Category**: Forms
- **Purpose**: Drag-and-drop file upload

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| accept | string | `''` | Accepted file types (.jpg,.pdf,image/*) |
| multiple | boolean | `false` | Allow multiple files |
| label | string | — | Field label |
| accessibilityLabel | string | — | ARIA label |
| error | string | — | Error message |
| disabled | boolean | `false` | Prevents interaction |
| required | boolean | `false` | Required indicator |
| name | string | — | Form field name |
| files | File[] | `[]` | Read-only file list |

| Event | Description |
|-------|-------------|
| change | Files selected |
| droprejected | File rejected (type/size) |
| input | User input |

**Example**:
```html
<s-drop-zone label="Product images" accept="image/*" multiple required></s-drop-zone>
<s-drop-zone label="Upload documents" accept=".pdf,.doc,.docx" error="File too large"></s-drop-zone>
```

---

### Email Field
- **Tag**: `<s-email-field>`
- **Category**: Forms
- **Purpose**: Email address input with mobile keyboard optimization

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Current value |
| maxLength | number | Infinity | Max characters |
| minLength | number | 0 | Min characters |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |
| autocomplete | string | `on` | Browser autofill hint |

**Example**:
```html
<s-email-field label="Contact email" placeholder="you@example.com" required
  details="Used for order notifications" error="Enter a valid email"></s-email-field>
```

---

### Grid
- **Tag**: `<s-grid>`
- **Category**: Layout & Structure
- **Purpose**: CSS Grid 2D layout system

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| gridTemplateColumns | string | `none` | Column definitions (e.g., `1fr 1fr`, `repeat(3, 1fr)`) |
| gridTemplateRows | string | `none` | Row definitions |
| gap | SpacingKeyword | `none` | Gap between items |
| rowGap | SpacingKeyword | `''` | Row gap override |
| columnGap | SpacingKeyword | `''` | Column gap override |
| justifyItems | string | `''` | Inline alignment of items |
| alignItems | string | `''` | Block alignment of items |
| justifyContent | string | `''` | Inline distribution |
| alignContent | string | `''` | Block distribution |
| All Box properties | — | — | Background, padding, border, etc. |

**Grid Item** (`<s-grid-item>`):
| Property | Type | Default |
|----------|------|---------|
| gridColumn | `auto\|span {n}` | `auto` |
| gridRow | `auto\|span {n}` | `auto` |
| All Box properties | — | — |

**Examples**:
```html
<s-grid gridTemplateColumns="1fr 1fr 1fr" gap="base">
  <s-grid-item>Col 1</s-grid-item>
  <s-grid-item>Col 2</s-grid-item>
  <s-grid-item>Col 3</s-grid-item>
</s-grid>

<s-grid gridTemplateColumns="@container (inline-size > 600px) 1fr 1fr, 1fr" gap="base">
  <s-grid-item gridColumn="span 2">Wide content</s-grid-item>
  <s-grid-item>Sidebar</s-grid-item>
</s-grid>
```

---

### Heading
- **Tag**: `<s-heading>`
- **Category**: Typography & Content
- **Purpose**: Section titles with auto-leveling based on nesting

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| accessibilityRole | `none\|presentation\|heading` | `heading` | Semantic role |
| lineClamp | number | Infinity | Max visible lines |
| accessibilityVisibility | `visible\|hidden\|exclusive` | `visible` | A11y visibility |

**Examples**:
```html
<s-heading>Dashboard</s-heading>

<s-section>
  <s-heading>Order info</s-heading>       <!-- h2 -->
  <s-section>
    <s-heading>Shipping</s-heading>       <!-- h3 -->
    <s-section>
      <s-heading>Tracking</s-heading>     <!-- h4 -->
    </s-section>
  </s-section>
</s-section>
```

**Key**: Levels auto-increment with nested `<s-section>` — no manual h-tag management.

---

### Icon
- **Tag**: `<s-icon>`
- **Category**: Media & Visuals
- **Purpose**: Graphic symbols for actions, status, navigation

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| type | string | — | Icon name (540+ available) |
| size | `small\|base` | `base` | Display size |
| color | `base\|subdued` | `base` | Visual intensity |
| tone | `info\|success\|warning\|critical\|auto\|neutral\|caution` | `auto` | Semantic color |
| interestFor | string | — | Tooltip/popover ID |

**Examples**:
```html
<s-icon type="home"></s-icon>
<s-icon type="alert-circle" tone="warning"></s-icon>
<s-icon type="check-circle" tone="success"></s-icon>
<s-icon type="info" tone="info" interestFor="help-tooltip"></s-icon>
```

**Key icons**: `home`, `order`, `product`, `settings`, `search`, `plus`, `delete`, `edit`, `duplicate`, `archive`, `view`, `chevron-up`, `chevron-down`, `x`, `check-circle`, `alert-circle`, `alert-triangle`, `info`, `download`, `menu-horizontal`

---

### Image
- **Tag**: `<s-image>`
- **Category**: Media & Visuals
- **Purpose**: Embedded images with presentation control

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| src | string | — | Image URL |
| alt | string | — | Alt text (required) |
| aspectRatio | string | — | e.g., `1/1`, `16/9` |
| objectFit | string | — | `cover`, `contain` |
| loading | string | — | `lazy` for deferred loading |
| borderRadius | string | — | Corner rounding |
| inlineSize | string | — | Width (e.g., `fill`) |
| accessibilityRole | `presentation\|img` | — | Decorative or informative |

**Examples**:
```html
<s-image src="/product.jpg" alt="Blue jacket" aspectRatio="1/1" objectFit="cover" borderRadius="base"></s-image>
<s-image src="/decoration.svg" alt="" accessibilityRole="presentation"></s-image>
```

---

### Link
- **Tag**: `<s-link>`
- **Category**: Actions
- **Purpose**: Inline text navigation

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| href | string | — | Destination URL |
| target | `auto\|_blank\|_self` | `auto` | Browsing context |
| download | string | — | Download filename |
| tone | `critical\|auto\|neutral` | `auto` | Color treatment |
| lang | string | — | Text language |
| accessibilityLabel | string | — | ARIA label |
| command/commandFor | — | — | Declarative actions |

**Examples**:
```html
<s-paragraph>
  See <s-link href="/help" target="_blank">documentation</s-link> for details.
</s-paragraph>
<s-link href="/export.csv" download="report.csv">Download report</s-link>
```

---

### Menu
- **Tag**: `<s-menu>`
- **Category**: Navigation
- **Purpose**: Navigation menu for app sections

**Example**:
```html
<s-menu>
  <s-button variant="tertiary">Products</s-button>
  <s-button variant="tertiary">Orders</s-button>
  <s-button variant="tertiary">Settings</s-button>
</s-menu>
```

---

### Modal
- **Tag**: `<s-modal>`
- **Category**: Overlays
- **Purpose**: Dialog overlay for focused tasks

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| heading | string | — | Modal title |
| accessibilityLabel | string | — | ARIA label (overrides heading) |
| padding | `base\|none` | `base` | Content padding |
| size | `small\|small-100\|base\|large\|large-100` | `base` | Modal width |

| Event | Description |
|-------|-------------|
| show | When shown |
| hide | When hidden |
| aftershow | After shown |
| afterhide | After hidden |

| Slot | Description |
|------|-------------|
| children | Modal body content |
| primary-action | Main action button (variant="primary") |
| secondary-actions | Supporting buttons |

| Method | Description |
|--------|-------------|
| showOverlay() | Programmatic show |
| hideOverlay() | Programmatic hide |
| toggleOverlay() | Programmatic toggle |

**Examples**:
```html
<s-button commandFor="my-modal">Open</s-button>
<s-modal id="my-modal" heading="Confirm delete?">
  <s-text>This action cannot be undone.</s-text>
  <s-button slot="primary-action" variant="primary" tone="critical" commandFor="my-modal" command="--hide">
    Delete
  </s-button>
  <s-button slot="secondary-actions" commandFor="my-modal" command="--hide">Cancel</s-button>
</s-modal>
```

**Best Practices**: Specific action verbs; explain consequences; don't nest modals; use sparingly.
**Limitations**: No programmatic open on load; always centered; content scrolls when overflow.

---

### Money Field
- **Tag**: `<s-money-field>`
- **Category**: Forms
- **Purpose**: Currency amount input with formatting

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Amount value |
| currencyCode | string | — | ISO currency code (USD, EUR) |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-money-field label="Price" currencyCode="USD" value="29.99" required></s-money-field>
```

---

### Number Field
- **Tag**: `<s-number-field>`
- **Category**: Forms
- **Purpose**: Numeric input with step controls

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Numeric value |
| min | number | — | Minimum value |
| max | number | — | Maximum value |
| step | number | — | Increment step |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-number-field label="Quantity" min="1" max="100" step="1" value="5" required></s-number-field>
```

---

### Ordered List
- **Tag**: `<s-ordered-list>`
- **Category**: Typography & Content
- **Purpose**: Numbered list items

**Example**:
```html
<s-ordered-list>
  <li>First step</li>
  <li>Second step</li>
  <li>Third step</li>
</s-ordered-list>
```

---

### Page
- **Tag**: `<s-page>`
- **Category**: Layout & Structure
- **Purpose**: Top-level page container with header actions

| Slot | Description |
|------|-------------|
| children | Page content (sections, banners) |
| primary-action | Primary page action button |
| secondary-actions | Secondary page action buttons |

**Example**:
```html
<s-page>
  <s-button slot="primary-action">Create product</s-button>
  <s-button slot="secondary-actions">Import</s-button>
  <s-button slot="secondary-actions">Export</s-button>
  
  <s-banner tone="info" dismissible>Welcome to your store!</s-banner>
  <s-section>
    <s-heading>Products</s-heading>
    <!-- content -->
  </s-section>
</s-page>
```

---

### Paragraph
- **Tag**: `<s-paragraph>`
- **Category**: Typography & Content
- **Purpose**: Body text blocks

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| color | ColorKeyword | — | Text color |
| tone | `info\|success\|warning\|critical\|caution` | — | Semantic color |

**Example**:
```html
<s-paragraph>Your order will ship within 2-3 business days.</s-paragraph>
<s-paragraph color="subdued">Last updated March 15, 2024</s-paragraph>
```

---

### Password Field
- **Tag**: `<s-password-field>`
- **Category**: Forms
- **Purpose**: Masked password input with show/hide toggle

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Current value |
| label, error, details, placeholder, required, disabled, name, id | — | — | Standard form props |

**Example**:
```html
<s-password-field label="Password" name="password" required
  details="Must be at least 8 characters"></s-password-field>
```

---

### Popover
- **Tag**: `<s-popover>`
- **Category**: Overlays
- **Purpose**: Contextual content overlay triggered by button

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| id | string | — | Element ID (target of commandFor) |
| padding | `base\|none` | `base` | Content padding |

**Example**:
```html
<s-button commandFor="actions-popover">More actions</s-button>
<s-popover id="actions-popover">
  <s-stack direction="block">
    <s-button variant="tertiary">Export</s-button>
    <s-button variant="tertiary">Import</s-button>
    <s-button variant="tertiary" tone="critical">Delete all</s-button>
  </s-stack>
</s-popover>
```

---

### Query Container
- **Tag**: `<s-query-container>`
- **Category**: Layout & Structure
- **Purpose**: Wrapper enabling container queries for responsive values

**Example**:
```html
<s-query-container>
  <s-box padding="@container (inline-size > 400px) large, base">
    Responsive padding
  </s-box>
</s-query-container>
```

---

### Search Field
- **Tag**: `<s-search-field>`
- **Category**: Forms
- **Purpose**: Search text input with search icon

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Search query |
| label, placeholder, disabled, name, id | — | — | Standard form props |

**Example**:
```html
<s-search-field label="Search products" placeholder="Search..." name="query"></s-search-field>
```

---

### Section
- **Tag**: `<s-section>`
- **Category**: Layout & Structure
- **Purpose**: Semantic content grouping with built-in padding and heading context

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| padding | PaddingKeyword | `base` | Section padding |
| accessibilityLabel | string | — | ARIA label |

**Example**:
```html
<s-section>
  <s-heading>Order details</s-heading>
  <s-paragraph>Order #1001 placed March 15.</s-paragraph>
</s-section>
```

**Key**: Sections increment heading levels for nested `<s-heading>` children.

---

### Select
- **Tag**: `<s-select>`
- **Category**: Forms
- **Purpose**: Dropdown selection for 4+ options

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Selected value |
| label | string | — | Field label |
| error, details, required, disabled, name, id | — | — | Standard form props |

Uses `<s-option>` children:
```html
<s-select label="Customer group" name="group">
  <s-option value="retail">Retail</s-option>
  <s-option value="wholesale" selected>Wholesale</s-option>
  <s-option value="vip">VIP</s-option>
</s-select>
```

---

### Spinner
- **Tag**: `<s-spinner>`
- **Category**: Feedback & Status
- **Purpose**: Loading indicator

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| size | `small\|base\|large` | `base` | Spinner size |
| accessibilityLabel | string | — | ARIA label |

**Example**:
```html
<s-spinner accessibilityLabel="Loading products"></s-spinner>
```

---

### Stack
- **Tag**: `<s-stack>`
- **Category**: Layout & Structure
- **Purpose**: Flexbox linear layout (vertical or horizontal)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| direction | `block\|inline` | `block` | Vertical or horizontal |
| gap | SpacingKeyword | `none` | Space between items |
| alignItems | `start\|center\|end\|stretch\|baseline` | — | Cross-axis alignment |
| justifyContent | `start\|center\|end\|space-between` | — | Main-axis distribution |
| wrap | boolean | — | Allow wrapping |
| All Box properties | — | — | Background, padding, border, etc. |

**Examples**:
```html
<s-stack gap="base">
  <s-heading>Title</s-heading>
  <s-paragraph>Content below</s-paragraph>
</s-stack>

<s-stack direction="inline" gap="small" alignItems="center">
  <s-avatar initials="JD" alt="John" size="small"></s-avatar>
  <s-text>John Doe</s-text>
</s-stack>
```

---

### Switch
- **Tag**: `<s-switch>`
- **Category**: Forms
- **Purpose**: Toggle on/off with immediate effect
- **When To Use**: Settings that take effect immediately
- **When NOT To Use**: Form selections saved on submit (use Checkbox)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| checked | boolean | `false` | Current state |
| defaultChecked | boolean | `false` | Initial state |
| label | string | — | Visible label |
| details | string | — | Helper text |
| disabled | boolean | `false` | Prevents interaction |
| name | string | — | Form field name |
| accessibilityLabel | string | — | ARIA label |

**Example**:
```html
<s-switch label="Enable notifications" details="Receive order updates" checked></s-switch>
```

---

### Table
- **Tag**: `<s-table>`
- **Category**: Navigation
- **Purpose**: Structured data display

Uses: `<s-table-header-row>`, `<s-table-header>`, `<s-table-body>`, `<s-table-row>`, `<s-table-cell>`

**Example**:
```html
<s-table>
  <s-table-header-row>
    <s-table-header>Order</s-table-header>
    <s-table-header>Status</s-table-header>
    <s-table-header>Total</s-table-header>
  </s-table-header-row>
  <s-table-body>
    <s-table-row>
      <s-table-cell>#1001</s-table-cell>
      <s-table-cell><s-badge tone="success">Paid</s-badge></s-table-cell>
      <s-table-cell>$49.99</s-table-cell>
    </s-table-row>
  </s-table-body>
</s-table>
```

---

### Text
- **Tag**: `<s-text>`
- **Category**: Typography & Content
- **Purpose**: Inline text with styling control

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| color | ColorKeyword | — | Text color (subdued/base/strong) |
| type | `strong` | — | Bold text |
| tone | string | — | Semantic color |

**Example**:
```html
<s-text color="subdued">Secondary info</s-text>
<s-text type="strong">Bold text</s-text>
```

---

### Text Area
- **Tag**: `<s-text-area>`
- **Category**: Forms
- **Purpose**: Multi-line text input

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Current value |
| rows | number | — | Visible rows |
| maxLength | number | — | Max characters |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-text-area label="Description" name="description" rows="4" 
  placeholder="Enter product description" maxLength="500"></s-text-area>
```

---

### Text Field
- **Tag**: `<s-text-field>`
- **Category**: Forms
- **Purpose**: Single-line text input (base for all text inputs)

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Current value |
| maxLength | number | — | Max characters |
| minLength | number | — | Min characters |
| prefix | string | — | Prefix text/icon |
| suffix | string | — | Suffix text/icon |
| label, error, details, placeholder, required, disabled, readOnly, name, id, autocomplete | — | — | Standard form props |

**Example**:
```html
<s-text-field label="Store name" name="store" required 
  placeholder="My awesome store" maxLength="100"></s-text-field>
```

---

### Thumbnail
- **Tag**: `<s-thumbnail>`
- **Category**: Media & Visuals
- **Purpose**: Small preview images for lists/tables

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| src | string | — | Image URL |
| alt | string | — | Alt text |
| size | `small\|base\|large` | `base` | Thumbnail size |

**Example**:
```html
<s-thumbnail src="/product-thumb.jpg" alt="Blue jacket" size="small"></s-thumbnail>
```

---

### Tooltip
- **Tag**: `<s-tooltip>`
- **Category**: Overlays
- **Purpose**: Hover/focus information popup

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| id | string | — | Element ID (target of interestFor) |

**Example**:
```html
<s-tooltip id="sku-help">SKU must be unique across all products</s-tooltip>
<s-icon type="info" tone="info" interestFor="sku-help"></s-icon>
```

---

### Unordered List
- **Tag**: `<s-unordered-list>`
- **Category**: Typography & Content
- **Purpose**: Bulleted list items

**Example**:
```html
<s-unordered-list>
  <li>Free shipping on orders over $50</li>
  <li>30-day return policy</li>
  <li>24/7 customer support</li>
</s-unordered-list>
```

---

### URL Field
- **Tag**: `<s-url-field>`
- **Category**: Forms
- **Purpose**: URL input with validation

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | string | — | Current URL |
| label, error, details, placeholder, required, disabled, readOnly, name, id | — | — | Standard form props |

**Example**:
```html
<s-url-field label="Website" name="website" placeholder="https://example.com" required></s-url-field>
```

---

## 10. PATTERN LIBRARY

### Pattern 1: Account Connection
**Purpose**: Connect/disconnect external service integrations

```html
<s-section>
  <s-stack gap="base">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
      <s-grid-item>
        <s-stack>
          <s-heading>Puzzlify</s-heading>
          <s-text color="subdued">No account connected</s-text>
        </s-stack>
      </s-grid-item>
      <s-grid-item>
        <s-button variant="primary">Connect</s-button>
      </s-grid-item>
    </s-grid>
    <s-text>By clicking Connect, you agree to accept Sample App's terms and conditions.</s-text>
  </s-stack>
</s-section>
```

**Connected state with disconnect modal**:
```html
<s-section>
  <s-stack gap="base">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
      <s-grid-item>
        <s-stack>
          <s-heading>Puzzlify</s-heading>
          <s-text color="subdued">Connected as puzzles@example.com</s-text>
        </s-stack>
      </s-grid-item>
      <s-grid-item>
        <s-button variant="secondary" tone="critical" commandFor="disconnect-modal" command="--show">Disconnect</s-button>
      </s-grid-item>
    </s-grid>
  </s-stack>
  <s-modal id="disconnect-modal" heading="Disconnect account?">
    <s-text>Are you sure? Pending syncs will be cancelled.</s-text>
    <s-button slot="primary-action" variant="primary" tone="critical" commandFor="disconnect-modal" command="--hide">Disconnect</s-button>
    <s-button slot="secondary-actions" commandFor="disconnect-modal" command="--hide">Cancel</s-button>
  </s-modal>
</s-section>
```

---

### Pattern 2: App Card
**Purpose**: Recommend complementary apps

```html
<s-clickable href="https://apps.shopify.com/planet" border="base" borderRadius="base" padding="base" inlineSize="100%">
  <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
    <s-thumbnail size="small" src="https://cdn.shopify.com/app-icon.png" alt="App icon"></s-thumbnail>
    <s-box>
      <s-heading>Shopify Planet</s-heading>
      <s-paragraph>Free</s-paragraph>
      <s-paragraph>Offer carbon-neutral shipping.</s-paragraph>
    </s-box>
    <s-stack justifyContent="start">
      <s-button href="https://apps.shopify.com/planet" icon="download" accessibilityLabel="Install app"></s-button>
    </s-stack>
  </s-grid>
</s-clickable>
```

---

### Pattern 3: Callout Card
**Purpose**: Feature announcements with illustration and CTA

```html
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto" gap="base" alignItems="center">
      <s-grid gap="small-200">
        <s-heading>Ready to create your custom puzzle?</s-heading>
        <s-paragraph>Start by uploading an image or choose from templates.</s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button>Upload image</s-button>
          <s-button tone="neutral" variant="tertiary">Browse templates</s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image src="/illustration.png" alt="Feature illustration" aspectRatio="1/0.5"></s-image>
        </s-box>
      </s-stack>
    </s-grid>
    <s-button icon="x" tone="neutral" variant="tertiary" accessibilityLabel="Dismiss card"></s-button>
  </s-grid>
</s-section>
```

---

### Pattern 4: Details Page
**Purpose**: Display resource details with actions

```html
<s-page>
  <s-button slot="primary-action">Save</s-button>
  <s-button slot="secondary-actions">Delete</s-button>
  <s-section>
    <s-heading>Product details</s-heading>
    <s-stack gap="base">
      <s-text-field label="Title" name="title" value="Blue Jacket"></s-text-field>
      <s-text-area label="Description" name="desc" rows="4"></s-text-area>
      <s-money-field label="Price" currencyCode="USD" value="49.99"></s-money-field>
    </s-stack>
  </s-section>
</s-page>
```

---

### Pattern 5: Empty State
**Purpose**: Guide merchants when no content exists yet

```html
<s-section accessibilityLabel="Empty state">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <s-image aspectRatio="1/0.5" src="/empty-illustration.png" alt="No items yet"></s-image>
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>Start creating puzzles</s-heading>
        <s-paragraph>Create and manage your collection of puzzles.</s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button slot="secondary-actions">Learn more</s-button>
        <s-button slot="primary-action">Create puzzle</s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>
```

---

### Pattern 6: Footer Help
**Purpose**: Help link at page bottom

```html
<s-stack alignItems="center" paddingBlock="large">
  <s-text color="subdued">
    Learn more about <s-link href="https://help.shopify.com" target="_blank">creating puzzles</s-link>.
  </s-text>
</s-stack>
```

---

### Pattern 7: Index Table
**Purpose**: Data list with bulk actions

```html
<s-section>
  <s-stack gap="base">
    <s-grid gridTemplateColumns="1fr auto" alignItems="center">
      <s-heading>Products</s-heading>
      <s-button variant="primary">Add product</s-button>
    </s-grid>
    <s-table>
      <s-table-header-row>
        <s-table-header>Product</s-table-header>
        <s-table-header>Status</s-table-header>
        <s-table-header>Inventory</s-table-header>
      </s-table-header-row>
      <s-table-body>
        <s-table-row>
          <s-table-cell>Blue Jacket</s-table-cell>
          <s-table-cell><s-badge tone="success">Active</s-badge></s-table-cell>
          <s-table-cell>45 in stock</s-table-cell>
        </s-table-row>
      </s-table-body>
    </s-table>
  </s-stack>
</s-section>
```

---

### Pattern 8: Interstitial Navigation
**Purpose**: Navigation between app sections with icons

```html
<s-section>
  <s-heading>Settings</s-heading>
  <s-stack gap="small">
    <s-clickable href="/settings/general" padding="base" borderRadius="base">
      <s-stack direction="inline" gap="base" alignItems="center">
        <s-icon type="settings"></s-icon>
        <s-stack gap="small-400">
          <s-text type="strong">General</s-text>
          <s-text color="subdued">Basic store settings</s-text>
        </s-stack>
      </s-stack>
    </s-clickable>
    <s-divider></s-divider>
    <s-clickable href="/settings/shipping" padding="base" borderRadius="base">
      <s-stack direction="inline" gap="base" alignItems="center">
        <s-icon type="delivery"></s-icon>
        <s-stack gap="small-400">
          <s-text type="strong">Shipping</s-text>
          <s-text color="subdued">Rates and zones</s-text>
        </s-stack>
      </s-stack>
    </s-clickable>
  </s-stack>
</s-section>
```

---

### Pattern 9: Media Card
**Purpose**: Content card with image and description

```html
<s-box border="base" borderRadius="base" overflow="hidden">
  <s-image src="/product.jpg" alt="Product" aspectRatio="16/9" objectFit="cover"></s-image>
  <s-box padding="base">
    <s-stack gap="small">
      <s-heading>Summer Collection</s-heading>
      <s-paragraph>New arrivals for the summer season.</s-paragraph>
      <s-button>View collection</s-button>
    </s-stack>
  </s-box>
</s-box>
```

---

### Pattern 10: Metrics Card
**Purpose**: Key performance indicators display

```html
<s-section padding="base">
  <s-grid gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr" gap="small">
    <s-clickable href="/analytics/designs" paddingBlock="small-400" paddingInline="small-100" borderRadius="base">
      <s-grid gap="small-300">
        <s-heading>Total Designs</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>156</s-text>
          <s-badge tone="success" icon="arrow-up">12%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block"></s-divider>
    <s-clickable href="/analytics/sales" paddingBlock="small-400" paddingInline="small-100" borderRadius="base">
      <s-grid gap="small-300">
        <s-heading>Units Sold</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>2,847</s-text>
          <s-badge tone="warning">0%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block"></s-divider>
    <s-clickable href="/analytics/returns" paddingBlock="small-400" paddingInline="small-100" borderRadius="base">
      <s-grid gap="small-300">
        <s-heading>Return Rate</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>3.2%</s-text>
          <s-badge tone="critical" icon="arrow-down">0.8%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
  </s-grid>
</s-section>
```

---

### Pattern 11: Resource Index
**Purpose**: Filterable resource list page

```html
<s-page>
  <s-button slot="primary-action">Create resource</s-button>
  <s-section>
    <s-stack gap="base">
      <s-search-field label="Search" placeholder="Search resources..." labelAccessibilityVisibility="exclusive"></s-search-field>
      <s-table>
        <s-table-header-row>
          <s-table-header>Name</s-table-header>
          <s-table-header>Status</s-table-header>
          <s-table-header>Date</s-table-header>
        </s-table-header-row>
        <s-table-body>
          <s-table-row>
            <s-table-cell><s-link href="/resource/1">Resource A</s-link></s-table-cell>
            <s-table-cell><s-badge tone="success">Active</s-badge></s-table-cell>
            <s-table-cell>Mar 15, 2024</s-table-cell>
          </s-table-row>
        </s-table-body>
      </s-table>
    </s-stack>
  </s-section>
</s-page>
```

---

### Pattern 12: Resource List
**Purpose**: List of clickable resource items with metadata

```html
<s-section>
  <s-stack gap="small">
    <s-clickable href="/products/1" padding="small" borderRadius="base">
      <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
        <s-thumbnail src="/thumb.jpg" alt="Product" size="small"></s-thumbnail>
        <s-stack gap="small-400">
          <s-text type="strong">Blue Jacket</s-text>
          <s-text color="subdued">SKU: BJ-001</s-text>
        </s-stack>
        <s-badge tone="success">Active</s-badge>
      </s-grid>
    </s-clickable>
    <s-divider></s-divider>
    <s-clickable href="/products/2" padding="small" borderRadius="base">
      <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
        <s-thumbnail src="/thumb2.jpg" alt="Product" size="small"></s-thumbnail>
        <s-stack gap="small-400">
          <s-text type="strong">Red Scarf</s-text>
          <s-text color="subdued">SKU: RS-002</s-text>
        </s-stack>
        <s-badge tone="warning">Low stock</s-badge>
      </s-grid>
    </s-clickable>
  </s-stack>
</s-section>
```

---

### Pattern 13: Settings Page
**Purpose**: Configuration form with sections

```html
<s-page>
  <s-button slot="primary-action">Save</s-button>
  <s-section>
    <s-heading>General settings</s-heading>
    <s-stack gap="base">
      <s-text-field label="Store name" name="storeName" value="My Store" required></s-text-field>
      <s-email-field label="Contact email" name="email" value="admin@store.com"></s-email-field>
    </s-stack>
  </s-section>
  <s-section>
    <s-heading>Notifications</s-heading>
    <s-stack gap="base">
      <s-switch label="Email notifications" checked></s-switch>
      <s-switch label="SMS notifications"></s-switch>
    </s-stack>
  </s-section>
</s-page>
```

---

### Pattern 14: Setup Guide
**Purpose**: Onboarding checklist with expandable steps

```html
<s-section>
  <s-grid gap="small">
    <s-grid gap="small-200">
      <s-heading>Setup Guide</s-heading>
      <s-paragraph>Use this guide to get started.</s-paragraph>
      <s-paragraph color="subdued">0 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box borderRadius="base" border="base" background="base">
      <s-box padding="small">
        <s-checkbox label="Upload an image for your puzzle"></s-checkbox>
      </s-box>
      <s-divider></s-divider>
      <s-box padding="small">
        <s-checkbox label="Choose a puzzle template"></s-checkbox>
      </s-box>
      <s-divider></s-divider>
      <s-box padding="small">
        <s-checkbox label="Customize puzzle piece shapes"></s-checkbox>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
```

---

### Pattern 15: Homepage
**Purpose**: App landing page with banner, metrics, setup guide, and featured content

```html
<s-page>
  <s-button slot="primary-action">Create puzzle</s-button>
  <s-button slot="secondary-actions">Browse templates</s-button>

  <!-- Banner (one at a time, dismissible) -->
  <s-banner dismissible>
    3 of 5 puzzles created. <s-link href="#">Upgrade</s-link> for unlimited.
  </s-banner>

  <!-- Metrics section -->
  <s-section padding="base">
    <s-grid gridTemplateColumns="1fr auto 1fr auto 1fr" gap="small">
      <s-grid gap="small-300">
        <s-heading>Designs</s-heading>
        <s-text>156</s-text>
      </s-grid>
      <s-divider direction="block"></s-divider>
      <s-grid gap="small-300">
        <s-heading>Sales</s-heading>
        <s-text>2,847</s-text>
      </s-grid>
      <s-divider direction="block"></s-divider>
      <s-grid gap="small-300">
        <s-heading>Returns</s-heading>
        <s-text>3.2%</s-text>
      </s-grid>
    </s-grid>
  </s-section>

  <!-- Content sections -->
  <s-section>
    <s-heading>Templates</s-heading>
    <!-- Grid of template cards -->
  </s-section>

  <!-- Footer help -->
  <s-stack alignItems="center" paddingBlock="large">
    <s-text color="subdued">Learn more about <s-link href="#">creating puzzles</s-link>.</s-text>
  </s-stack>
</s-page>
```

---

## 11. DECISION TREES

### Which Layout Component?
```
Need to arrange items?
├── Linear (1 direction) → <s-stack>
│   ├── Vertical → direction="block" (default)
│   └── Horizontal → direction="inline"
├── 2D (rows + columns) → <s-grid>
│   └── Child positioning → <s-grid-item gridColumn="span 2">
├── Just need a container with styling → <s-box>
└── Need semantic grouping with heading → <s-section>
```

### Which Action Component?
```
User needs to do something?
├── Prominent action → <s-button>
│   ├── Primary page action → variant="primary"
│   ├── Secondary option → variant="secondary"
│   ├── Low emphasis → variant="tertiary"
│   └── Destructive → tone="critical"
├── Navigate inline in text → <s-link>
├── Group of related buttons → <s-button-group>
├── Custom-styled interactive area → <s-clickable>
└── Removable tag/filter → <s-clickable-chip>
```

### Which Input Component?
```
Collecting user input?
├── Short text → <s-text-field>
├── Long text → <s-text-area>
├── Email → <s-email-field>
├── Password → <s-password-field>
├── URL → <s-url-field>
├── Number → <s-number-field>
├── Money/currency → <s-money-field>
├── Search → <s-search-field>
├── Date (text entry) → <s-date-field>
├── Date (calendar UI) → <s-date-picker>
├── Color → <s-color-field> or <s-color-picker>
├── Boolean toggle (immediate) → <s-switch>
├── Boolean toggle (form submit) → <s-checkbox>
├── Select from options
│   ├── 2-3 options visible → <s-choice-list>
│   ├── 4+ options → <s-select>
│   └── Multiple selection → <s-choice-list multiple>
└── File upload → <s-drop-zone>
```

### Which Status/Feedback Component?
```
Communicating state?
├── Item status (compact) → <s-badge>
├── Page-level message → <s-banner>
├── Loading state → <s-spinner> or button loading prop
├── Static label/tag → <s-chip>
└── Interactive label → <s-clickable-chip>
```

### Which Overlay Component?
```
Need overlay content?
├── Focused task/confirmation → <s-modal>
├── Contextual options → <s-popover>
└── Brief info on hover → <s-tooltip>
```

---

## 12. AI USAGE GUIDE

### Workflow: Generate a Settings Page
1. Start with `<s-page>` and add `slot="primary-action"` save button
2. Group related fields in `<s-section>` blocks
3. Use appropriate field types (text-field, select, switch, etc.)
4. Add labels, details, and error props to all fields
5. Use `<s-stack gap="base">` within sections for spacing
6. Add `<s-divider>` between major sections if needed

### Workflow: Generate a Data List
1. Use `<s-table>` for structured data
2. Add `<s-table-header-row>` with column headers
3. Use `<s-badge>` in status columns
4. Wrap clickable rows in `<s-clickable>` or use `<s-link>` in cells
5. Add `<s-search-field>` above for filtering
6. Include `<s-button-group>` for bulk actions

### Workflow: Generate a Form
1. Wrap in `<s-section>` for padding/context
2. Use `<s-stack gap="base">` for field spacing
3. Match field type to data (email→email-field, etc.)
4. Set `required` on mandatory fields
5. Add `error` for validation messages
6. Add `details` for helper text
7. End with `<s-button-group>` (primary submit + secondary cancel)

### Workflow: Generate an Empty State
1. Use centered `<s-grid>` with `justifyItems="center"`
2. Add illustration with `<s-image>`
3. Add `<s-heading>` + `<s-paragraph>` for context
4. Add `<s-button-group>` with primary CTA

---

## 13. ANTI-PATTERNS

### DOs ✓
- DO use `<s-section>` for content groups (provides heading context)
- DO use `variant="primary"` for ONE main action per page
- DO use `<s-stack>` for simple vertical/horizontal layouts
- DO provide `accessibilityLabel` on icon-only buttons
- DO use `commandFor`/`command` for declarative show/hide
- DO use `tone` to communicate semantic meaning
- DO use design tokens for all spacing/color values
- DO use `<s-banner>` for page-level messages
- DO use `<s-badge>` for item-level status
- DO pair icons with text labels when space allows

### DON'Ts ✗
- DON'T use multiple `variant="primary"` buttons in same view
- DON'T use `<s-badge>` for user-created tags (use Chip)
- DON'T use `<s-box>` when `<s-section>` or `<s-stack>` is more appropriate
- DON'T nest grids unnecessarily — flatten when possible
- DON'T use custom CSS values — stick to design tokens
- DON'T omit `alt` on images or `accessibilityLabel` on icon buttons
- DON'T use `<s-button>` for navigation within text (use Link)
- DON'T use `<s-switch>` in forms that require save (use Checkbox)
- DON'T use `<s-modal>` for simple information (use Banner or inline)
- DON'T put more than 2 buttons in banner `secondary-actions`
- DON'T use `disabled` when `loading` better communicates state
- DON'T use heading tags for visual styling (use Text with type="strong")

---

## 14. CROSS REFERENCES

### Component Relationships
| If you need... | Use | Not |
|----------------|-----|-----|
| Status indicator (system) | `<s-badge>` | `<s-chip>` |
| Label/tag (user-created) | `<s-chip>` | `<s-badge>` |
| Interactive tag | `<s-clickable-chip>` | `<s-chip>` |
| Navigation in text | `<s-link>` | `<s-button>` |
| Prominent action | `<s-button>` | `<s-link>` |
| Custom interactive area | `<s-clickable>` | `<s-button>` |
| Immediate toggle | `<s-switch>` | `<s-checkbox>` |
| Form selection | `<s-checkbox>` | `<s-switch>` |
| Few options (≤3) | `<s-choice-list>` | `<s-select>` |
| Many options (4+) | `<s-select>` | `<s-choice-list>` |
| Profile image | `<s-avatar>` | `<s-thumbnail>` |
| Product preview | `<s-thumbnail>` | `<s-avatar>` |
| Full image | `<s-image>` | `<s-thumbnail>` |
| 1D layout | `<s-stack>` | `<s-grid>` |
| 2D layout | `<s-grid>` | nested `<s-stack>` |
| Semantic group | `<s-section>` | `<s-box>` |
| Custom styling container | `<s-box>` | `<s-section>` |
| Page message | `<s-banner>` | `<s-badge>` |
| Focused task overlay | `<s-modal>` | `<s-popover>` |
| Context menu | `<s-popover>` | `<s-modal>` |
| Hover info | `<s-tooltip>` | `<s-popover>` |
| Date text input | `<s-date-field>` | `<s-date-picker>` |
| Calendar UI | `<s-date-picker>` | `<s-date-field>` |
| Color text input | `<s-color-field>` | `<s-color-picker>` |
| Color palette UI | `<s-color-picker>` | `<s-color-field>` |

### Slot Reference
| Component | Available Slots |
|-----------|----------------|
| `<s-page>` | children, primary-action, secondary-actions |
| `<s-modal>` | children, primary-action, secondary-actions |
| `<s-banner>` | children, secondary-actions |
| `<s-button-group>` | children, primary-action, secondary-actions |
| `<s-chip>` | children, graphic |
| `<s-clickable-chip>` | children, graphic |
| `<s-choice>` | children, details |
| `<s-popover>` | children |

### Event Naming Convention
| Event | Components | Trigger |
|-------|-----------|---------|
| click | Button, Link, Clickable, Clickable Chip | Element clicked |
| change | All form fields, Choice List, Color Picker, Date Picker | Value committed |
| input | All form fields, Color Picker, Date Picker, Drop Zone | Value changed (real-time) |
| focus | Button, form fields | Element focused |
| blur | Button, form fields | Element blurred |
| dismiss | Banner | Dismiss button clicked |
| afterhide | Banner, Modal, Clickable Chip | After hide animation |
| aftershow | Modal | After show animation |
| show/hide | Modal | Show/hide initiated |
| remove | Clickable Chip | Remove button clicked |
| error | Avatar, Image | Image load failure |
| load | Avatar, Image | Image load success |
| viewchange | Date Field, Date Picker | Calendar month changed |
| droprejected | Drop Zone | File rejected |

---

## 15. ACCESSIBILITY REFERENCE

### WCAG Compliance Checklist
1. **Perceivable**: All images have alt text; color is not sole indicator; contrast ratios met (4.5:1 text, 3:1 icons)
2. **Operable**: All interactive elements keyboard-accessible; no keyboard traps; focus visible; touch targets ≥44px
3. **Understandable**: Labels on all inputs; error messages descriptive; consistent navigation
4. **Robust**: Valid HTML; ARIA roles used correctly; works with screen readers

### Component-Specific A11y
| Component | Requirement |
|-----------|-------------|
| Button (icon-only) | Must have `accessibilityLabel` |
| Image | Must have `alt` (empty for decorative) |
| Avatar | Must have `alt` |
| Form fields | Must have `label` |
| Banner | Automatically announced as alert |
| Modal | Focus trapped; Esc to close; `heading` announced |
| Box (live region) | Use `accessibilityRole="status"` |
| Heading | Auto-levels; don't skip levels |
| Tooltip | Connected via `interestFor` |
| Table | Use proper header/body/cell structure |

### Keyboard Patterns
- **Tab**: Move between interactive elements
- **Enter/Space**: Activate buttons, links, checkboxes
- **Escape**: Close modals, popovers, dropdowns
- **Arrow keys**: Navigate within menus, date pickers

---

## 16. FINAL VALIDATION CHECKLIST

Before delivering generated code, verify:

- [ ] All `<s-image>` have `alt` attribute
- [ ] All icon-only `<s-button>` have `accessibilityLabel`
- [ ] All form fields have `label` property
- [ ] Only ONE `variant="primary"` button per page/section
- [ ] `<s-section>` used for semantic content groups
- [ ] `<s-stack>` or `<s-grid>` used for layouts (not nested divs)
- [ ] Design tokens used for all spacing/color values
- [ ] Events use `on{EventName}` format
- [ ] Slots use `slot="name"` attribute on direct children
- [ ] `commandFor`/`command` used for declarative interactions
- [ ] Error states provided for form validation
- [ ] Loading states handled for async operations
- [ ] Responsive values use `@container` syntax where needed
- [ ] No custom CSS — all styling through component props
- [ ] Destructive actions use `tone="critical"`
- [ ] Modal has both primary and secondary actions
- [ ] Banner has clear next-step actions
- [ ] Table uses proper semantic structure (header-row, body, row, cell)

---

*End of Shopify Polaris Web Components AI-Optimized Reference v2*
