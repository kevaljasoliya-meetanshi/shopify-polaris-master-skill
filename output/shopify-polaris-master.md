# Shopify Polaris Master Context

## Purpose

This document is a comprehensive AI context pack for Shopify Polaris Web Components. It consolidates all official component documentation, patterns, design principles, accessibility rules, and usage examples into a single reference. Feed this file to an AI assistant so it can generate correct, idiomatic Shopify Polaris markup for app interfaces built on the App Home platform.

---

## AI System Rules

1. **ALWAYS use Shopify Polaris Web Components** (`s-*` elements) for all UI generation.
2. **NEVER use Bootstrap, Material UI, Tailwind CSS, Chakra UI, or any other component library.**
3. **NEVER invent component names, properties, events, or slots** that are not documented in this file.
4. **NEVER generate custom CSS classes** for layout or styling â€” use Polaris layout components (`s-stack`, `s-grid`, `s-box`) and their properties instead.
5. **All component tags follow the pattern `s-{component-name}`** (e.g., `s-button`, `s-text-field`, `s-modal`).
6. **Preserve all accessibility attributes** â€” always include `alt`, `accessibilityLabel`, `accessibilityRole`, ARIA attributes where documented.
7. **Use slots exactly as documented** â€” `slot="primary-action"`, `slot="secondary-actions"`, `slot="children"`, `slot="graphic"`, `slot="aside"`, `slot="filters"`, `slot="breadcrumb-actions"`.
8. **Follow Shopify's composition patterns** for page layouts (Homepage, Details, Settings, Index).
9. **Use the Save Bar API** (`data-save-bar` on `<form>`) for forms with save/discard workflows.
10. **Use the Modal API** (`commandFor` / `command="--show"` / `command="--hide"`) for dialogs.
11. **Use the Toast API** (`shopify.toast.show()`) for transient feedback messages.
12. **Include `<script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>`** in HTML documents.

---

## Component Index

### Actions
| Component | Tag | Purpose |
|-----------|-----|---------|
| Button | `s-button` | Triggers actions or navigation |
| Button Group | `s-button-group` | Groups related buttons |
| Clickable | `s-clickable` | Makes content interactive |
| Clickable Chip | `s-clickable-chip` | Interactive labels/categories |
| Link | `s-link` | Text navigation |
| Menu | `s-menu` | Dropdown list of actions |

### Feedback/Status
| Component | Tag | Purpose |
|-----------|-----|---------|
| Badge | `s-badge` | Status indicators |
| Banner | `s-banner` | Important messages |
| Spinner | `s-spinner` | Loading indicator |

### Forms
| Component | Tag | Purpose |
|-----------|-----|---------|
| Checkbox | `s-checkbox` | Binary selections |
| Choice List | `s-choice-list` | Multiple option selection |
| Choice | `s-choice` | Individual option within choice-list |
| Color Field | `s-color-field` | Color input with text entry |
| Color Picker | `s-color-picker` | Visual color palette |
| Date Field | `s-date-field` | Date input with calendar |
| Date Picker | `s-date-picker` | Calendar interface |
| Drop Zone | `s-drop-zone` | File upload drag-and-drop |
| Email Field | `s-email-field` | Email input |
| Money Field | `s-money-field` | Monetary input |
| Number Field | `s-number-field` | Numeric input |
| Password Field | `s-password-field` | Masked password input |
| Search Field | `s-search-field` | Search input |
| Select | `s-select` | Dropdown menu |
| Switch | `s-switch` | Toggle on/off |
| Text Area | `s-text-area` | Multi-line text |
| Text Field | `s-text-field` | Single-line text input |
| URL Field | `s-url-field` | URL input |

### Layout/Structure
| Component | Tag | Purpose |
|-----------|-----|---------|
| Box | `s-box` | Generic container |
| Divider | `s-divider` | Visual separation |
| Grid | `s-grid` | CSS grid layout |
| Grid Item | `s-grid-item` | Grid child element |
| Ordered List | `s-ordered-list` | Numbered list |
| Unordered List | `s-unordered-list` | Bulleted list |
| Page | `s-page` | Page layout |
| Query Container | `s-query-container` | Container query context |
| Section | `s-section` | Content grouping |
| Stack | `s-stack` | Flex layout |
| Table | `s-table` | Data table |

### Overlays
| Component | Tag | Purpose |
|-----------|-----|---------|
| Modal | `s-modal` | Overlay dialog |
| Popover | `s-popover` | Contextual overlay |

### Media/Visuals
| Component | Tag | Purpose |
|-----------|-----|---------|
| Avatar | `s-avatar` | Profile images/initials |
| Icon | `s-icon` | Graphic symbols |
| Image | `s-image` | Embedded images |
| Thumbnail | `s-thumbnail` | Small preview images |

### Typography/Content
| Component | Tag | Purpose |
|-----------|-----|---------|
| Chip | `s-chip` | Static labels/categories |
| Heading | `s-heading` | Section titles |
| Paragraph | `s-paragraph` | Block text content |
| Text | `s-text` | Inline text styling |
| Tooltip | `s-tooltip` | Hover information overlay |

---

## Global Design Principles

1. **Consistency** â€” Use the same components and patterns throughout your app. If `s-badge` represents status in one place, use it everywhere for status.
2. **Clarity** â€” Interfaces should be self-explanatory. Use clear labels, descriptive headings, and appropriate tones.
3. **Efficiency** â€” Minimize merchant effort. Use sensible defaults, auto-complete, and progressive disclosure.
4. **Native Feel** â€” Apps should feel like part of the Shopify admin. Follow Built for Shopify requirements.
5. **Responsive** â€” Use responsive grid templates and container queries for layouts that adapt to screen size.
6. **Progressive Enhancement** â€” Load content progressively, show spinners during async operations, and provide fallback states.

---

## Global Accessibility Rules

1. **All images require alt text** â€” Use descriptive alt for meaningful images, empty alt (`alt=""`) for decorative ones.
2. **All form fields require labels** â€” Use the `label` prop on all form components. Use `labelAccessibilityVisibility="exclusive"` to visually hide but keep accessible.
3. **Color is never the only indicator** â€” Pair tones/colors with text labels or icons.
4. **Focus management** â€” Modal and popover components manage focus automatically. Don't interfere with tab order.
5. **Keyboard navigation** â€” All interactive elements must be keyboard-accessible. Use `commandFor`/`command` for modal triggers.
6. **Screen reader context** â€” Use `accessibilityLabel` for icon-only buttons, `accessibilityVisibility="exclusive"` for screen-reader-only text.
7. **Heading hierarchy** â€” Use `s-heading` inside nested `s-section` components for automatic heading level management (h2â†’h3â†’h4).
8. **ARIA attributes** â€” Use `accessibilityRole` on `s-box` and `s-heading` when semantic roles are needed.
9. **Contrast ratios** â€” Text <24px needs 4.5:1 contrast; text â‰¥24px needs 3:1; icons need 3:1.
10. **Touch targets** â€” Primary controls need at least 44Ã—44px touch area.

---

## Global Layout Rules

1. **Use `s-page` as the root layout** â€” It provides heading, breadcrumbs, primary/secondary actions, and aside slot.
2. **Use `s-section` for content grouping** â€” Sections provide heading, padding, and automatic heading level nesting.
3. **Use `s-grid` for multi-column layouts** â€” Supports responsive `gridTemplateColumns` with container queries.
4. **Use `s-stack` for linear layouts** â€” Direction (inline/block), gap, alignment, and justification.
5. **Use `s-box` for spacing and decoration** â€” Padding, border, borderRadius, background, sizing.
6. **Use `s-divider` for visual separation** â€” Between sections or within cards.
7. **Page sizes** â€” `s-page` supports `inlineSize="small"` (settings), `"base"` (default), `"large"`.
8. **Aside slot** â€” Use `slot="aside"` on `s-box` inside `s-page` for sidebar content on detail pages.
9. **Container queries** â€” Use `@container (inline-size <= Xpx)` syntax in `gridTemplateColumns` for responsive grids.

---

## Global Composition Rules

1. **Page actions** â€” Primary action in `slot="primary-action"`, secondary actions in `slot="secondary-actions"`.
2. **Breadcrumbs** â€” Use `s-link` with `slot="breadcrumb-actions"` inside `s-page`.
3. **Forms with save bar** â€” Wrap in `<form data-save-bar>` for automatic save/discard controls.
4. **Modals** â€” Give modal an `id`, trigger with `commandFor="modal-id" command="--show"`.
5. **Popovers** â€” Give popover an `id`, trigger with `commandFor="popover-id"` on a button.
6. **Tooltips** â€” Give tooltip an `id`, connect with `interestFor="tooltip-id"` on trigger element.
7. **Tables** â€” Use `s-table` > `s-table-header-row` > `s-table-header` + `s-table-body` > `s-table-row` > `s-table-cell`.
8. **Lists** â€” Use `s-ordered-list` or `s-unordered-list` with `s-list-item` children.
9. **Footer help** â€” Place centered help text with links at page bottom using `s-stack alignItems="center"`.

---

## Global Design Tokens

### Gap / Spacing Scale
| Token | Usage |
|-------|-------|
| `none` | No spacing |
| `small-400` | Extra tight (2px) |
| `small-300` | Very tight |
| `small-200` | Tight spacing |
| `small-100` | Compact |
| `small` | Small gap |
| `base` | Default spacing |
| `large` | Large spacing |
| `large-100` | Extra large |
| `large-200` | Very large |
| `large-300` | Maximum |
| `large-400` | Extreme |
| `large-500` | Ultra |

### Colors / Tones
| Tone | Meaning | Color |
|------|---------|-------|
| `auto` | Context-dependent | Inherits |
| `neutral` | General information | Gray |
| `info` | Helpful tips | Blue |
| `success` | Positive outcomes | Green |
| `caution` | Advisory notices | Yellow |
| `warning` | Potential issues | Orange |
| `critical` | Urgent/destructive | Red |

### Sizes
| Size | Context |
|------|---------|
| `small-200` | Extra small |
| `small-100` | Very small |
| `small` | Small |
| `base` | Default |
| `large` | Large |
| `large-100` | Extra large |
| `large-200` | Very large |

### Border / Background
| Value | Usage |
|-------|-------|
| `base` | Standard border/background |
| `strong` | Emphasized |
| `subdued` | De-emphasized background |
| `transparent` | No background |

---




---


---

## Source: avatar.md

# Avatar

The avatar component displays profile images or initials for users, customers, and businesses in a compact visual format. Use avatar to represent people or entities throughout the interface, with automatic fallback to initials when images aren't available.

Avatars support multiple sizes for different contexts and provide consistent color assignment for initials based on the name provided. For product or content preview images, use [thumbnail](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/thumbnail). For full-size images, use [image](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/image).

#### Use cases

* **User representation:** Display user avatars with initials or images.
* **Staff identification:** Show staff member avatars in admin interfaces.
* **Visual recognition:** Help identify users or customers with avatar imagery.
* **Compact displays:** Represent users in space-constrained interfaces.

***

## Properties

Configure the following properties on the avatar component.

* **initials**

  **string**

  **required**

  The initials to display in the avatar when no image is provided or fails to load. Typically one or two characters representing a person's first and last name initials, such as "JD" for John Doe.

* **src**

  **string**

  **required**

  The URL or path to the avatar image. When provided, the image takes priority over `initials`. If the image fails to load or loads slowly, `initials` will be rendered as a fallback.

* **size**

  **"small" | "small-200" | "base" | "large" | "large-200"**

  **Default: 'base'**

  **required**

  The size of the avatar image.

  * `small-200`: Extra small avatar, suitable for compact displays or lists with many items.
  * `small`: Small avatar, good for secondary contexts or tight layouts.
  * `base`: Default size that works well in most contexts.
  * `large`: Large avatar for emphasis or when the avatar is a focal point.
  * `large-200`: Extra large avatar for prominent display.

* **alt**

  **string**

  **required**

  Alternative text that describes the avatar for accessibility.

  Provides a text description of the avatar for users with assistive technology and serves as a fallback when the avatar fails to load. A well-written description enables people with visual impairments to understand non-text content.

  When a screen reader encounters an avatar, it reads this description aloud. When an avatar fails to load, this text displays on screen, helping all users understand what content was intended.

  Learn more about [writing effective alt text](https://www.shopify.com/ca/blog/image-alt-text#4) and the [alt attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#alt).

### Events

The avatar component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **error**

  **OnErrorEventHandler**

  **required**

  A callback fired when the avatar image fails to load.

  Learn more about the [error event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/error_event).

* **load**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the avatar image successfully loads.

  Learn more about the [load event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/load_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Display initials

Identify users visually when no profile image is available. This example displays an avatar with initials derived from a name.

## html

```html
<s-avatar alt="John Doe" initials="JD"></s-avatar>
```

### Show a placeholder avatar

Represent unknown users with a generic icon. This example displays a placeholder avatar when no initials or image are provided.

## html

```html
<s-avatar alt="Customer"></s-avatar>
```

### Load an image with fallback

Display profile photos with graceful error handling. This example presents an avatar with a source image that falls back to initials if the image fails to load.

## html

```html
<s-avatar
  src="/customers/profile-123.jpg"
  initials="MR"
  alt="Maria Rodriguez"
  size="base"
></s-avatar>
```

### Adjust the size

Adapt avatar prominence to different UI contexts. This example demonstrates all five available sizes from `small-200` to `large-200`.

## html

```html
<s-stack direction="inline" gap="base">
  <s-avatar initials="SC" alt="Store customer" size="small-200"></s-avatar>
  <s-avatar initials="MR" alt="Merchant representative" size="small"></s-avatar>
  <s-avatar initials="SM" alt="Store manager" size="base"></s-avatar>
  <s-avatar initials="SF" alt="Staff member" size="large"></s-avatar>
  <s-avatar initials="SO" alt="Store owner" size="large-200"></s-avatar>
</s-stack>
```

### Handle long names

Display initials of varying lengths consistently. This example presents avatars with two, three, and four character initials.

## html

```html
<s-stack direction="inline" gap="base">
  <s-avatar initials="TC" alt="Tech customer" size="base"></s-avatar>
  <s-avatar initials="VIP" alt="VIP customer store" size="base"></s-avatar>
  <s-avatar initials="SHOP" alt="Shopify partner store" size="base"></s-avatar>
</s-stack>
```

### Maintain color consistency

Ensure visual consistency across the interface. This example demonstrates that avatars with identical initials always display the same background color.

## html

```html
<s-stack direction="inline" gap="base">
  <s-avatar initials="AB" alt="Apparel boutique" size="base"></s-avatar>
  <s-avatar initials="CD" alt="Coffee direct" size="base"></s-avatar>
  <s-avatar initials="EF" alt="Electronics franchise" size="base"></s-avatar>
  <s-avatar initials="AB" alt="Art books store" size="base"></s-avatar>
  <!-- Note: Both AB avatars will have the same color -->
</s-stack>
```

### Display in a customer list

Show customer identities in list views. This example pairs avatars with customer names in a vertical stack layout.

## html

```html
<s-stack gap="base">
  <s-stack direction="inline" gap="small">
    <s-avatar
      src="/customers/merchant-alice.jpg"
      initials="AJ"
      alt="Alice's jewelry store"
      size="small"
    ></s-avatar>
    <s-text>Alice's jewelry store</s-text>
  </s-stack>
  <s-stack direction="inline" gap="small">
    <s-avatar initials="BP" alt="Bob's pet supplies" size="small"></s-avatar>
    <s-text>Bob's pet supplies</s-text>
  </s-stack>
  <s-stack direction="inline" gap="small">
    <s-avatar
      src="/customers/charlie-cafe.jpg"
      initials="CC"
      alt="Charlie's coffee corner"
      size="small"
    ></s-avatar>
    <s-text>Charlie's coffee corner</s-text>
  </s-stack>
</s-stack>
```

### Build a merchant profile card

Create a profile layout with multiple components. This example combines an avatar with [section](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/section), [heading](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/heading), and [text](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/text) components.

## html

```html
<s-section>
  <s-stack gap="base">
    <s-stack direction="inline" gap="small">
      <s-avatar
        src="/merchants/premium-store.jpg"
        initials="PS"
        alt="Premium store"
        size="base"
      ></s-avatar>
      <s-stack gap="small-400">
        <s-heading>Premium store</s-heading>
        <s-text color="subdued">Shopify Plus merchant</s-text>
      </s-stack>
    </s-stack>
    <s-text>Monthly revenue: $45,000</s-text>
  </s-stack>
</s-section>
```

***

## Best practices

* **Choose appropriate sizes**: Use smaller sizes for compact contexts like tables and lists, and larger sizes for profile pages where the person is the primary focus.
* **Provide meaningful alt text**: Describe the avatar content like **Sarah Chen** or **Acme Corporation**, or use empty alt text if the name appears next to the avatar as text.
* **Position near related content**: Place avatars adjacent to the names or entities they represent for clear associations in lists, tables, or cards.

***

## Limitations

* Avatar images must be served from URLs accessible by the merchant's browser. If the image is hosted on a different domain, the server must include appropriate `Access-Control-Allow-Origin` headers or the image might fail to load.
* Only standard web image formats (JPEG, PNG, GIF, WebP, SVG) are supported. Unsupported formats will fall back to initials.
* The `initials` prop accepts a string that displays when no image is available. Characters beyond the first two might be truncated. Special characters, emojis, or non-Latin scripts might not render as expected.

***


---

## Source: badge.md

# Badge

The badge component displays status information or indicates completed actions through compact visual indicators. Use badge to communicate object states, order statuses, or system-generated classifications that help users quickly understand item conditions.

Badges support multiple tones and sizes, with optional icons to reinforce status meaning and improve scannability in lists and tables. For user-created labels, categories, or tags, use [chip](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/chip) instead.

#### Use cases

* **Status indicators:** Display order status like "Fulfilled," "Pending," or "Cancelled" for quick visibility.
* **Inventory states:** Show product availability like "In Stock," "Low Stock," or "Out of Stock."
* **Processing status:** Indicate processing states like "Syncing," "Complete," or "Failed."
* **Labels and tags:** Categorize items with labels like "Featured," "New," or "Sale."

***

## Properties

A badge displayed next to an item in the picker to show status or progress. Use badges to highlight important item attributes or states that affect selection decisions.

* **content**

  **string**

  **required**

  The text content of the badge. Keep this short and descriptive (for example, "Draft", "Active", "Incomplete").

* **progress**

  **Progress**

  The progress indicator for the badge. Use this to show completion status for items that have progress states.

* **tone**

  **Tone**

  The visual tone indicating status or importance. Choose a tone that matches the badge's meaning.

### Progress

The progress state for picker badges showing completion status. Use this to indicate how complete an item is: \`'incomplete'\` for not started, \`'partiallyComplete'\` for in progress, or \`'complete'\` for finished.

```ts
'incomplete' | 'partiallyComplete' | 'complete'
```

### Tone

The visual tone for picker badges indicating status or importance. Use different tones to communicate urgency or state: \`'info'\` for neutral information, \`'success'\` for positive states, \`'warning'\` for caution, or \`'critical'\` for urgent issues.

```ts
'info' | 'success' | 'warning' | 'critical'
```

### Slots

The badge component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text label displayed within the badge component, typically a short status indicator or category label.

***

## Examples

### Add status badges with tones

Create badges with different tones to represent statuses. This example shows the tones `auto` (implicit default), `info`, `success`, `caution`, `warning`, and `critical`.

## html

```html
<s-badge>Fulfilled</s-badge>
<s-badge tone="info">Draft</s-badge>
<s-badge tone="success">Active</s-badge>
<s-badge tone="caution">Open</s-badge>
<s-badge tone="warning">On hold</s-badge>
<s-badge tone="critical">Action required</s-badge>
```

### Add icons to status badges

Combine tones with icons to provide stronger visual cues. This example shows product and inventory status badges with icons that reinforce meaning.

## html

```html
<s-stack gap="base">
  <!-- Product status -->
  <s-stack direction="inline" gap="base">
    <s-badge tone="success" icon="view">Active</s-badge>
    <s-badge tone="warning" icon="clock">Scheduled</s-badge>
    <s-badge tone="critical">Archived</s-badge>
  </s-stack>


  <!-- Inventory status -->
  <s-stack direction="inline" gap="base">
    <s-badge tone="success">In stock</s-badge>
    <s-badge tone="warning" icon="alert-triangle">Low stock</s-badge>
    <s-badge tone="critical">Out of stock</s-badge>
  </s-stack>
</s-stack>
```

### Display badges in a table

Place badges inside [table cells](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table) to give merchants a scannable overview of status information. This example shows fulfillment and payment badges in an order table.

## html

```html
<s-table>
  <s-table-header-row>
    <s-table-header>Order</s-table-header>
    <s-table-header>Fulfillment</s-table-header>
    <s-table-header>Payment</s-table-header>
  </s-table-header-row>
  <s-table-body>
    <s-table-row>
      <s-table-cell>#1001</s-table-cell>
      <s-table-cell>
        <s-badge tone="success">Fulfilled</s-badge>
      </s-table-cell>
      <s-table-cell>
        <s-badge tone="success">Paid</s-badge>
      </s-table-cell>
    </s-table-row>
  </s-table-body>
</s-table>
```

### Control badge size for emphasis

Use the `size` property to create visual hierarchy between badges. This example shows the base size for standard usage and the large size for badges that need more prominence.

## html

```html
<s-stack direction="inline" gap="base">
  <s-badge size="base">New</s-badge>
  <s-badge size="large">Attention needed</s-badge>
</s-stack>
```

***

## Best practices

* **Choose the right size:** Use `base` size in table cells, list items, or when showing multiple badges together. Use `large` size for standalone badges that need emphasis, like a primary status indicator at the top of a page.
* **Keep labels to 1-2 words:** Use concise labels like **Fulfilled**, **Partially refunded**, or **Out of stock**. Always use past tense for status labels: **Refunded** not **Refund**.
* **Use appropriate tones:** Apply `critical` for errors or urgent issues needing action, `warning` for problems requiring attention, `success` for positive confirmations, and `info` for neutral statuses. Use consistent tones for the same status across your app.
* **Position in content flow:** Place badges adjacent to the items they describe. In list items, position them near the title. In tables, place them in their own column for scannability.
* **Know when not to use badges:** Badges are static, system-generated indicators. Don't use badges for merchant-created tags or removable items.

***

## Limitations

* Badge text truncates with an ellipsis when it exceeds the available width. Truncated text isn't accessible via tooltip, so keep labels concise.
* Badge text never wraps to multiple lines. Long labels will truncate rather than expand the badge height.
* Only specific predefined icons from the admin icon set are supported. Custom icons or images can't be used. The icon always appears to the left of the text and can't be repositioned.

***


---

## Source: banner.md

# Banner

The banner component highlights important information or required actions prominently within the interface. Use banner to communicate statuses, provide feedback, draw attention to critical updates, or guide users toward necessary actions.

Banners support multiple tones to convey urgency levels, optional actions for next steps, and can be positioned contextually within sections or page-wide at the top. For inline status indicators on individual items, use [badge](https://shopify.dev/docs/api/app-home/polaris-web-components/feedback-and-status-indicators/badge).

#### Use cases

* **Important announcements:** Communicate critical information about app features or requirements.
* **Error messages:** Display prominent error messages that require merchant attention.
* **Success confirmations:** Show success messages for important operations like saves or sync.
* **Warnings:** Alert merchants to potential issues like missing configuration or deprecated features.

***

## Properties

Configure the following properties on the banner component.

* **heading**

  **string**

  **Default: ''**

  **required**

  The heading text displayed at the top of the banner.

* **tone**

  **"info" | "success" | "warning" | "critical" | "auto"**

  **Default: 'auto'**

  **required**

  The semantic meaning and color treatment of the component.

  * `info`: Informational content or helpful tips.
  * `success`: Positive outcomes or successful states.
  * `warning`: Important warnings about potential issues.
  * `critical`: Urgent problems or destructive actions.
  * `auto`: Automatically determined based on context.

* **hidden**

  **boolean**

  **Default: false**

  **required**

  Controls whether the banner is visible or hidden.

  When using a controlled component pattern and the banner is `dismissible`, update this property to `true` when the `dismiss` event fires.

  You can hide the banner programmatically by setting this to `true` even if it's not `dismissible`.

* **dismissible**

  **boolean**

  **Default: false**

  **required**

  Whether the banner displays a close button that allows users to dismiss it.

  When the close button is pressed, the `dismiss` event fires, then `hidden` is set to `true`, any animation completes, and the `afterhide` event fires.

### Events

The banner component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **afterhide**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired after the banner is hidden.

* **dismiss**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the banner is dismissed.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The banner component supports slots for additional content placement within the banner. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The main message content displayed within the banner component, providing important information or guidance to users.

* **secondary-actions**

  **HTMLElement**

  Action buttons displayed at the bottom of the banner that let users respond to the message. Accepts up to two button components with `variant="secondary"` or `variant="auto"`.

***

## Examples

### Add a dismissible info banner

Create an informational banner with a heading and body text. This example shows a basic banner communicating a status update that merchants can dismiss.

## html

```html
<s-banner heading="Order archived" tone="info" dismissible>
  This order was archived on March 7, 2017 at 3:12pm EDT.
</s-banner>
```

### Create a warning banner with buttons for next steps

Use a warning-toned banner with secondary action [buttons](https://shopify.dev/docs/api/app-home/web-components/actions/button) to highlight a problem and give merchants clear next steps. This example shows a shipping weight issue with links to review products and access a setup guide.

## html

```html
<s-banner heading="127 products missing shipping weights" tone="warning">
  Products without weights may show inaccurate shipping rates, leading to
  checkout abandonment.
  <s-button
    slot="secondary-actions"
    variant="secondary"
    href="/admin/products?filter=missing-weights"
  >
    Review products
  </s-button>
  <s-button
    slot="secondary-actions"
    variant="secondary"
    href="javascript:void(0)"
  >
    Setup guide
  </s-button>
</s-banner>
```

### Alert merchants to critical issues requiring action

Use a critical-toned banner to signal an urgent issue that requires immediate merchant action. This example shows a fraud review alert with [buttons](https://shopify.dev/docs/api/app-home/web-components/actions/button) to review order details and adjust settings.

## html

```html
<s-banner heading="Order #1024 flagged for fraud review" tone="critical">
  This order shows multiple risk indicators and cannot be auto-fulfilled. Review
  required within 24 hours to prevent automatic cancellation.
  <s-button
    slot="secondary-actions"
    variant="secondary"
    href="/admin/orders/1024/risk"
  >
    Review order details
  </s-button>
  <s-button
    slot="secondary-actions"
    variant="secondary"
    href="/admin/settings/payments/fraud"
  >
    Adjust fraud settings
  </s-button>
</s-banner>
```

### Confirm a completed action with a dismissible banner

Use a success-toned banner with the `dismissible` property to confirm a completed operation. This example shows a product import confirmation that merchants can dismiss once acknowledged.

## html

```html
<s-banner heading="Products imported" tone="success" dismissible="true">
  Successfully imported 50 products to your store.
</s-banner>
```

***

## Best practices

* **Focus on single actions:** Present one piece of information or required action per banner to maintain clarity and prevent confusion.
* **Keep messages concise:** Write scannable content that merchants can quickly understand without spending time deciphering meaning or next steps.
* **Provide clear actions:** Info, warning, and critical banners should include a call to action with specific next steps so merchants know how to proceed.
* **Make dismissible when appropriate:** Allow merchants to dismiss banners unless immediate action's required. Avoid persistent banners that can't be closed.
* **Position contextually:** Place banners outside sections for page-wide messages or inside sections for contextual messages relevant to specific content.

***

## Limitations

* The dismissed state doesn't persist across page loads or sessions. You must implement your own persistence logic using local storage, cookies, or server-side state.
* Multiple banners stack vertically without built-in prioritization or queueing. If you show multiple banners at once, all appear simultaneously. You must implement banner queueing logic yourself to show one at a time.
* Banners can't be fixed or sticky at the top of the viewport. They scroll with page content.
* Banners don't have built-in truncation or "read more" functionality. Very long banner messages will wrap to multiple lines, creating tall banners that dominate the screen.

***


---

## Source: box.md

# Box

The box component provides a generic, flexible container for custom designs and layouts. Use box to apply styling like backgrounds, padding, borders, or border radius when existing components don't meet your needs, or to nest and group other components.

Box contents maintain their natural size, making it especially useful within layout components that would otherwise stretch their children. For structured layouts, use [stack](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack) or [grid](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/grid).

#### Use cases

* **Spacing control:** Add consistent padding and margins around content groups.
* **Visual containers:** Create visual boundaries around related UI elements.
* **Layout building:** Build complex layouts by nesting Box components with different spacing.
* **Responsive sizing:** Apply responsive sizing that adapts to container width.

***

## Properties

Configure the following properties on the box component.

* **accessibility​Role**

  **AccessibilityRole**

  **Default: 'generic'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

* **background**

  **BackgroundColorKeyword**

  **Default: 'transparent'**

  **required**

  The background color of the component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about [block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum height in horizontal writing modes, or minimum width in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum height in horizontal writing modes, or maximum width in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The width in horizontal writing modes, or height in vertical writing modes. Use this for flow-relative sizing that adapts to text direction. Learn more about [inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum width in horizontal writing modes, or minimum height in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum width in horizontal writing modes, or maximum height in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

* **overflow**

  **"visible" | "hidden"**

  **Default: 'visible'**

  **required**

  The overflow behavior of the element.

  * `visible`: the content that extends beyond the element’s container is visible.
  * `hidden`: clips the content when it is larger than the element’s container. The element will not be scrollable and the users will not be able to access the clipped content by dragging or using a scroll wheel on a mouse.

* **padding**

  **MaybeResponsive\<MaybeAllValuesShorthandProperty\<PaddingKeyword>>**

  **Default: 'none'**

  **required**

  The padding applied to all edges of the component.

  Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) using flow-relative values:

  * 1 value applies to all sides
  * 2 values apply to block (top/bottom) and inline (left/right)
  * 3 values apply to block-start (top), inline (left/right), and block-end (bottom)
  * 4 values apply to block-start (top), inline-end (right), block-end (bottom), and inline-start (left)

  **Examples:** `base`, `large none`, `base large-100 base small`

  Use `auto` to inherit padding from the nearest container with removed padding. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The block-direction padding (top and bottom in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for block-start and block-end.

  **Example:** `large none` applies `large` to the top and `none` to the bottom.

  Overrides the block value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-start padding (top in horizontal writing modes).

  Overrides the block-start value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-end padding (bottom in horizontal writing modes).

  Overrides the block-end value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The inline-direction padding (left and right in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for inline-start and inline-end.

  **Example:** `large none` applies `large` to the left and `none` to the right.

  Overrides the inline value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-start padding (left in LTR writing modes, right in RTL).

  Overrides the inline-start value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-end padding (right in LTR writing modes, left in RTL).

  Overrides the inline-end value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **border**

  **BorderShorthand**

  **Default: 'none' - equivalent to \`none base auto\`.**

  **required**

  A border applied using shorthand syntax to specify width, color, and style in a single property.

* **border​Width**

  **"" | MaybeAllValuesShorthandProperty<"small" | "small-100" | "base" | "large" | "large-100" | "none">**

  **Default: '' - meaning no override**

  **required**

  The thickness of the border on all sides. When set, this overrides the width value specified in the `border` property.

* **border​Style**

  **"" | MaybeAllValuesShorthandProperty\<BoxBorderStyles>**

  **Default: '' - meaning no override**

  **required**

  The visual style of the border on all sides, such as solid, dashed, or dotted. When set, this overrides the style value specified in the `border` property.

* **border​Color**

  **"" | ColorKeyword**

  **Default: '' - meaning no override**

  **required**

  The color of the border using the design system's color scale. When set, this overrides the color value specified in the `border` property.

* **border​Radius**

  **MaybeAllValuesShorthandProperty\<BoxBorderRadii>**

  **Default: 'none'**

  **required**

  The roundedness of the element's corners using the design system's radius scale.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **display**

  **MaybeResponsive<"auto" | "none">**

  **Default: 'auto'**

  **required**

  The outer [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) type of the component. The outer type sets a component's participation in [flow layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flow_layout).

  * `auto` the component's initial value. The actual value depends on the component and context.
  * `none` hides the component from display and removes it from the accessibility tree, making it invisible to screen readers.

### AccessibilityRole

Defines the semantic role of a component for assistive technologies like screen readers. Accessibility roles help users with disabilities understand the purpose and structure of content. These roles map to HTML elements and ARIA roles, providing semantic meaning beyond visual presentation. Use these roles to: - Improve navigation for screen reader users - Provide semantic structure to your UI - Ensure proper interpretation by assistive technologies Learn more about \[ARIA roles]\(https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) in the MDN web docs. - \`main\`: Indicates the primary content area of the page. - \`header\`: Marks a component as a header containing introductory content or navigation. - \`footer\`: Designates content containing information like copyright, navigation links, or privacy statements. - \`section\`: Defines a generic thematic grouping of content that should have a heading or accessible label. - \`aside\`: Marks supporting content that relates to but is separate from the main content. - \`navigation\`: Identifies major groups of navigation links for moving around the site or page. - \`ordered-list\`: Represents a list where the order of items is meaningful. - \`list-item\`: Identifies an individual item within a list. - \`list-item-separator\`: Acts as a visual and semantic divider between items in a list. - \`unordered-list\`: Represents a list where the order of items is not meaningful. - \`separator\`: Creates a divider that separates and distinguishes sections of content. - \`status\`: Defines a live region for advisory information that is not urgent enough to be an alert. - \`alert\`: Marks important, time-sensitive information that requires the user's immediate attention. - \`generic\`: Creates a semantically neutral container element with no inherent meaning. - \`presentation\`: Removes semantic meaning from an element while preserving its visual appearance. - \`none\`: Synonym for \`presentation\`, removes semantic meaning while keeping visual styling.

```ts
'main' | 'header' | 'footer' | 'section' | 'aside' | 'navigation' | 'ordered-list' | 'list-item' | 'list-item-separator' | 'unordered-list' | 'separator' | 'status' | 'alert' | 'generic' | 'presentation' | 'none'
```

### BackgroundColorKeyword

Defines the background color intensity or emphasis level for UI elements. - \`transparent\`: No background, allowing the underlying surface to show through. - \`ColorKeyword\`: Applies color intensity levels (subdued, base, strong) to create spatial emphasis and containment.

```ts
'transparent' | ColorKeyword
```

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### SizeUnitsOrAuto

Represents size values that can also be set to \`auto\` for automatic sizing. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`auto\`: Automatically sizes based on content and layout constraints.

```ts
SizeUnits | 'auto'
```

### SizeUnits

Represents size values in pixels, percentages, or zero. - \`${number}px\`: Absolute size in pixels for fixed dimensions (such as \`100px\`, \`24px\`). - \`${number}%\`: Relative size as a percentage of the parent container (such as \`50%\`, \`100%\`). - \`0\`: Zero size, equivalent to no dimension.

```ts
`${number}px` | `${number}%` | `0`
```

### SizeUnitsOrNone

Represents size values that can also be set to \`none\` to remove the size constraint. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`none\`: No size constraint, allowing unlimited growth.

```ts
SizeUnits | 'none'
```

### MaybeResponsive

Makes a property responsive by allowing it to be set conditionally based on container query conditions. The value can be either a base value or a container query string. - \`T\`: Base value that applies in all conditions. - \`@container${string}\`: Container query string for conditional responsive styling based on container size.

```ts
T | `@container${string}`
```

### MaybeAllValuesShorthandProperty

Represents CSS shorthand properties that accept one to four values. Supports specifying values for all four sides: top, right, bottom, and left. - \`T\`: Single value that applies to all four sides. - \`${T} ${T}\`: Two values for block axis (top/bottom) and inline axis (left/right). - \`${T} ${T} ${T}\`: Three values for block-start (top), inline axis (left/right), and block-end (bottom). - \`${T} ${T} ${T} ${T}\`: Four values for block-start (top), inline-end (right), block-end (bottom), and inline-start (left).

```ts
T | `${T} ${T}` | `${T} ${T} ${T}` | `${T} ${T} ${T} ${T}`
```

### PaddingKeyword

Defines the padding size for elements, using the standard size scale or \`none\` for no padding. - \`SizeKeyword\`: Standard padding sizes from the size scale for consistent spacing. - \`none\`: No padding.

```ts
SizeKeyword | 'none'
```

### SizeKeyword

Defines component sizes using a consistent scale from extra small to extra large. - \`small-500\` through \`small-100\`: Extra small to small sizes, progressively increasing. - \`small\`: Standard small size. - \`base\`: Default medium size that works well in most contexts. - \`large\`: Standard large size. - \`large-100\` through \`large-500\`: Large to extra large sizes, progressively increasing.

```ts
'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500'
```

### MaybeTwoValuesShorthandProperty

Represents CSS shorthand properties that accept one or two values. Supports specifying the same value for both dimensions or different values. - \`T\`: Single value that applies to both dimensions. - \`${T} ${T}\`: Two values for block axis (vertical) and inline axis (horizontal).

```ts
T | `${T} ${T}`
```

### BorderShorthand

Represents a shorthand for defining a border. It can be a combination of size, optionally followed by color, optionally followed by style.

```ts
BorderSizeKeyword | `${BorderSizeKeyword} ${ColorKeyword}` | `${BorderSizeKeyword} ${ColorKeyword} ${BorderStyleKeyword}`
```

### BorderSizeKeyword

Defines the width of borders, using the standard size scale or \`none\` for no border. - \`SizeKeyword\`: Standard border widths from the size scale for consistent thickness. - \`none\`: No border width (removes the border).

```ts
SizeKeyword | 'none'
```

### BorderStyleKeyword

Defines the visual style of borders. - \`none\`: No border is displayed. - \`solid\`: A single solid line. - \`dashed\`: A series of short dashes. - \`dotted\`: A series of dots. - \`auto\`: Automatically determined based on context.

```ts
'none' | 'solid' | 'dashed' | 'dotted' | 'auto'
```

### BoxBorderStyles

Represents the subset of border style values supported by the box component. - \`auto\`: Default border style determined by the system. - \`none\`: No border style (removes the border). - \`solid\`: Continuous line border. - \`dashed\`: Border made up of dashes.

```ts
'auto' | 'none' | 'solid' | 'dashed'
```

### BoxBorderRadii

Represents the subset of border radius values supported by the component. - \`small-200\`: Extra small radius for subtle rounding. - \`small-100\`: Small radius for minimal corner rounding. - \`small\`: Standard small radius. - \`base\`: Medium radius for moderate corner rounding. - \`large\`: Standard large radius for pronounced rounding. - \`large-100\`: Large radius for more prominent corner rounding. - \`large-200\`: Extra large radius for maximum rounding. - \`none\`: No border radius (sharp corners).

```ts
'small' | 'small-200' | 'small-100' | 'base' | 'large' | 'large-100' | 'large-200' | 'none'
```

### Slots

The box component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the box component, which serves as a flexible container for organizing and styling other components.

***

## Examples

### Add a content container

Create a container with padding and optional visual styling. This example shows a plain box and a styled box with background, border, and rounded corners.

## html

```html
<s-box padding="base">Available for iPad, iPhone, and Android.</s-box>


<s-box padding="base" background="subdued" border="base" borderRadius="base">
  Available for iPad, iPhone, and Android.
</s-box>
```

### Adapt spacing with responsive padding

Use responsive padding values with container queries to adapt spacing based on available width. This example shows a shipping notice that adjusts its padding depending on the container size.

## html

```html
<s-query-container>
  <s-box
    padding="@container (inline-size > 400px) base, large-200"
    background="base"
    borderWidth="base"
    borderColor="base"
  >
    <s-paragraph>Your order will be processed within 2-3 business days</s-paragraph>
  </s-box>
</s-query-container>
```

### Announce dynamic updates with a live region

Set the `accessibilityRole` property to `status` to create a live region. When your code updates the text inside this box , screen readers automatically announce the new content. Use this for any content that updates dynamically.

## html

```html
<s-box
  accessibilityRole="status"
  padding="base"
  background="strong"
  borderRadius="base"
>
  <s-paragraph>Syncing inventory: 3 of 10 products updated</s-paragraph>
</s-box>
```

### Add screen-reader-only content

Set the `accessibilityVisibility` property to `exclusive` to hide content visually while keeping it available to screen readers. This example shows a box with pricing context that only assistive technology users can access.

## html

```html
<s-box accessibilityVisibility="exclusive">
  <s-paragraph>Price includes tax and shipping</s-paragraph>
</s-box>
```

### Build nested card layouts

Nest boxes to create hierarchical layouts with distinct visual sections. This example shows an inventory status section and a product sales section organized as cards within a vertical stack.

## html

```html
<s-stack gap="base">
  <!-- Inventory status section -->
  <s-box
    padding="base"
    background="base"
    borderRadius="base"
    borderWidth="base"
    borderColor="base"
  >
    <s-stack gap="base">
      <s-box padding="small-100" background="subdued" borderRadius="small">
        <s-paragraph>In stock: 45 units</s-paragraph>
      </s-box>
      <s-box padding="small-100" background="subdued" borderRadius="small">
        <s-paragraph>Low stock alert: 5 units</s-paragraph>
      </s-box>
    </s-stack>
  </s-box>


  <!-- Product information section -->
  <s-box
    padding="base"
    background="base"
    borderRadius="base"
    borderWidth="base"
    borderColor="base"
  >
    <s-stack gap="base">
      <s-heading>Product sales</s-heading>
      <s-paragraph color="subdued">No recent sales of this product</s-paragraph>
      <s-link>View details</s-link>
    </s-stack>
  </s-box>
</s-stack>
```

***

## Best practices

* **Use for layout and grouping:** The component provides spacing, borders, and backgrounds for organizing content. When you need specific layout patterns like rows or columns, use [stack](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack) or [grid](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/grid) instead. The component works best as a general-purpose container.
* **Consider semantic alternatives first:** Before using the component, check whether a more specific component like [section](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/section) or [banner](https://shopify.dev/docs/api/app-home/polaris-web-components/feedback-and-status-indicators/banner) better describes your content's purpose. Semantic components provide better accessibility and clearer intent.
* **Design for different screen sizes:** Layouts that work on desktop might not work on mobile. Use responsive properties to adjust spacing and layout based on available space rather than creating fixed layouts.
* **Make interactive containers accessible:** When boxes contain interactive content or represent distinct regions, provide appropriate ARIA roles and labels so screen reader users can navigate and understand the interface structure.
* **Avoid excessive nesting:** Deep nesting of boxes creates complex DOM structures and makes styling harder to manage. Look for opportunities to simplify your layout or use more appropriate layout components.

***


---

## Source: button.md

# Button

The button component triggers actions or events, such as submitting forms, opening dialogs, or navigating to other pages. Use button to let users perform specific tasks or initiate interactions throughout the interface.

Buttons support various visual styles, tones, and interaction patterns to communicate intent and hierarchy. They can also function as links, guiding users to internal or external destinations. For navigation-focused interactions within text, use [link](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/link). For grouping multiple related buttons, use [button group](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button-group).

#### Use cases

* **Form submission:** Create submit buttons for forms that save product configurations or settings.
* **Primary actions:** Implement primary actions like "Save changes," "Create resource," or "Apply settings."
* **Secondary actions:** Provide supporting actions such as "Cancel," "Reset," or "View details."
* **Loading states:** Show loading indicators during API calls while preventing duplicate submissions.

***

## Properties

Configure the following properties on the button component.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the button is disabled, preventing it from being clicked or receiving focus.

* **icon**

  **"" | "replace" | "search" | "split" | "link" | "edit" | "info" | "incomplete" | "complete" | "product" | "variant" | "collection" | "select" | "color" | "money" | "order" | "code" | ... 541 more ... | "x-circle-filled"**

  **required**

  An icon displayed inside the button, typically positioned before the button text. Use icons to help users quickly identify the button's action or to improve scannability. Accepts any icon name from the icon library or a custom string identifier.

* **loading**

  **boolean**

  **Default: false**

  **required**

  Whether to replace the button content with a loading indicator while a background action is being performed.

  This also disables the button component.

* **variant**

  **"auto" | "primary" | "secondary" | "tertiary"**

  **Default: 'auto'**

  **required**

  The visual appearance of the button component.

  * `auto`: The variant is automatically determined by the button component's context.
  * `primary`: High emphasis button for the primary action on the page. Should be used sparingly.
  * `secondary`: Medium emphasis button for secondary actions.
  * `tertiary`: Low emphasis button for less important actions.

* **tone**

  **"critical" | "auto" | "neutral"**

  **Default: 'auto'**

  **required**

  The semantic meaning and color treatment of the component.

  * `critical`: Urgent problems or destructive actions.
  * `auto`: Automatically determined based on context.
  * `neutral`: General information without specific intent.

* **target**

  **"auto" | AnyString | "\_blank" | "\_self" | "\_parent" | "\_top"**

  **Default: 'auto'**

  **required**

  The browsing context where the linked URL should be displayed.

  * `auto`: The target is automatically determined based on the origin of the URL.
  * `_blank`: Opens the URL in a new window or tab.
  * `_self`: Opens the URL in the same browsing context as the current one.
  * `_parent`: Opens the URL in the parent browsing context of the current one. If there is no parent, behaves as `_self`.
  * `_top`: Opens the URL in the topmost browsing context (the highest ancestor of the current one). If there is no ancestor, behaves as `_self`.

* **href**

  **string**

  **required**

  The URL to navigate to when clicked. The `click` event fires first, then navigation occurs. If `commandFor` is also set, the command executes instead of navigation.

* **download**

  **string**

  **required**

  Prompts the browser to download the linked URL rather than navigate to it. When set, the value specifies the suggested filename for the downloaded file.

  The filename suggestion is only respected for same-origin URLs, `blob:`, and `data:` schemes. Cross-origin URLs can still trigger downloads, but browsers might ignore the suggested filename.

  Learn more about the [download attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).

* **type**

  **"button" | "reset" | "submit"**

  **Default: 'button'**

  **required**

  The behavior of the button component.

  * `button`: Used to indicate the component acts as a button, meaning it has no default action.
  * `reset`: Used to indicate the component acts as a reset button, meaning it resets the closest form (returning fields to their default values).
  * `submit`: Used to indicate the component acts as a submit button, meaning it submits the closest form.

  This property is ignored if the component supports `href` or `commandFor`/`command` and one of them is set.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **command**

  **'--auto' | '--show' | '--hide' | '--toggle'**

  **Default: '--auto'**

  **required**

  The action that [command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command) should take when this component is activated.

  * `--auto`: A default action for the target component.
  * `--show`: Shows the target component.
  * `--hide`: Hides the target component.
  * `--toggle`: Toggles the visibility of the target component.

* **command​For**

  **string**

  **required**

  The component that [commandFor](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor) should act on when this component is activated.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

### AnyString

A utility type that enables autocomplete for specific string literals while still accepting any string value. By intersecting \`string\` with an empty object type, this prevents TypeScript from widening literal types, preserving IDE suggestions for known values while maintaining flexibility for custom strings.

```ts
string & {}
```

### Events

The button component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the button loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **click**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the button is clicked.

  Learn more about the [click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event).

* **focus**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the button receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The button component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The label text or elements displayed inside the button component, describing the action that will be performed when clicked.

***

## Examples

### Add a basic button

Create a button with a text label to let merchants trigger an action. This example shows the basic button component with default styling.

## html

```html
<s-button>Save</s-button>
```

### Add primary and secondary buttons

Create buttons for actions like saving, creating, or navigating. This example shows primary and secondary buttons with clear, action-oriented labels.

## html

```html
<s-button variant="primary">Add Product</s-button>
<s-button variant="secondary">Save Theme</s-button>
```

### Set visual emphasis with variants

Use variants to establish a clear visual hierarchy between primary, secondary, and supplementary actions. This example shows all four variant options: primary, secondary, tertiary, and auto.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button variant="primary">Primary</s-button>
  <s-button variant="secondary">Secondary</s-button>
  <s-button variant="tertiary">Tertiary</s-button>
  <s-button variant="auto">Auto</s-button>
</s-stack>
```

### Communicate intent with tones

Apply tones to signal the purpose and potential impact of an action through color. This example shows critical tone for destructive actions, neutral tone for less prominent actions, and the default auto tone.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button tone="critical">Delete</s-button>
  <s-button tone="neutral">Save draft</s-button>
  <s-button>Continue</s-button>
</s-stack>
```

### Add an icon alongside a text label

Combine an icon with a text label to help merchants identify what a button does. This example shows a button with both a text label and an icon to reinforce the action.

## html

```html
<s-button icon="plus">Add product</s-button>
```

### Create compact icon-only buttons for toolbars

Create icon-only buttons to save space in dense interfaces like toolbars and action bars. This example shows multiple icon-only buttons with an `accessibilityLabel` for screen reader support.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button
    icon="duplicate"
    variant="tertiary"
    accessibilityLabel="Duplicate product"
  ></s-button>
  <s-button
    icon="view"
    variant="tertiary"
    accessibilityLabel="Preview product"
  ></s-button>
  <s-button
    icon="menu-horizontal"
    variant="tertiary"
    accessibilityLabel="More actions"
  ></s-button>
</s-stack>
```

### Show loading feedback during async operations

Add a loading state to prevent duplicate submissions and reassure merchants that an action is being processed. This example shows buttons with the loading prop across different variants.

## html

```html
<!-- Product save operation -->
<s-button loading variant="primary">Saving product...</s-button>


<!-- Bulk inventory update -->
<s-button loading variant="secondary">Updating 247 variants...</s-button>


<!-- Order fulfillment -->
<s-button loading tone="neutral">Processing shipment...</s-button>
```

### Disable buttons and submit forms

Disable buttons to prevent interaction when prerequisites are not met, and set type to submit to integrate with HTML forms. This example shows a disabled button alongside a submit button.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button disabled>Save draft</s-button>
  <s-button type="submit" variant="primary">Save product</s-button>
</s-stack>
```

### Use buttons for navigation and downloads

Set the `href` property to make buttons navigate like links while maintaining button styling. This example shows internal navigation, opening external URLs in new tabs, and triggering file downloads.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button href="javascript:void(0)">View products</s-button>
  <s-button href="javascript:void(0)" target="_blank">Help docs</s-button>
  <s-button href="javascript:void(0)" download="sales-report.csv">
    Export data
  </s-button>
</s-stack>
```

### Confirm destructive actions with critical tone

Pair a cancel button with a critical-toned action button to help merchants avoid accidental destructive operations. This example shows a confirmation pattern for deleting a resource.

## html

```html
<s-stack direction="inline" gap="base">
  <s-button variant="secondary">Cancel</s-button>
  <s-button variant="primary" tone="critical">Delete variant</s-button>
</s-stack>
```

### Trigger actions on other components

Use `commandFor` to connect a button to another component by ID, triggering built-in actions like toggling a popover or showing a modal. This example shows a button that opens a popover with a list of additional actions.

## html

```html
<s-button commandFor="actions-popover">More actions</s-button>


<s-popover id="actions-popover">
  <s-stack direction="block">
    <s-button variant="tertiary">Export products</s-button>
    <s-button variant="tertiary">Import products</s-button>
    <s-button variant="tertiary">Print labels</s-button>
  </s-stack>
</s-popover>
```

***

## Best practices

* **Label buttons clearly:** Use strong, actionable verbs that clearly and accurately describe the action (like **Save**, **Edit**, or **Add tags**). Write labels in sentence case and avoid unnecessary words and articles (like **a**, **an**, **the**). Don't use punctuation.
* **Use appropriate button tones:** Apply established button tones appropriately. Use critical tone only for destructive actions that are difficult or impossible to undo. Match the tone to the action's impact and importance.
* **Establish clear hierarchy:** Prioritize the most important actions to avoid confusion. Use primary buttons for main actions, secondary buttons for supporting actions, and tertiary buttons for supplementary actions.
* **Position consistently:** Place buttons in consistent locations throughout the interface to create predictable interaction patterns.
* **Icon-only buttons:** For icon-only buttons, always use `accessibilityLabel` to describe the action for screen reader users.

***

## Limitations

* When using `href` for navigation, external URLs (domains outside Shopify admin) might be blocked or show security warnings depending on the extension context and merchant's browser security settings.
* Setting `loading={true}` provides visual feedback and prevents form submission or multiple clicks. You must implement additional logic to debounce or disable the button action during async operations.
* Icon-only buttons have a minimum touch target size but don't expand to fill available space. They maintain a fixed size based on the icon and padding, which might create layout inconsistencies if mixed with text buttons in the same container.
* Disabled buttons (`disabled={true}`) are removed from the tab order and can't receive keyboard focus. If you disable a button temporarily (for example, while waiting for form validation), then provide visible text explaining why it's disabled. For async operations, use `loading` over `disabled` because `loading` communicates that an action is in progress.

***


---

## Source: button-group.md

# Button group

The button group component displays multiple related buttons in a structured layout. Use button group to organize action buttons together, creating clear visual hierarchies and helping users understand available options.

Button groups support various layouts including segmented appearances for tightly related options like view switching or filter controls. For individual actions, use [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button).

#### Use cases

* **Action groups:** Group related buttons together with consistent spacing and alignment.
* **Primary and secondary:** Combine primary and secondary actions in organized groups.
* **Responsive layouts:** Create button groups that adapt to different screen sizes.
* **Horizontal arrangement:** Arrange multiple buttons horizontally with proper spacing.

***

## Properties

Configure the following properties on the button group component.

* **gap**

  **"base" | "none"**

  **Default: 'base'**

  **required**

  The spacing between buttons in the group.

  * `base`: Standard spacing that provides clear visual separation between buttons.
  * `none`: No spacing, creating a connected button group.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

### Slots

The button group component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The buttons displayed within the button group component, which are arranged together as a cohesive set of related actions.

* **primary-action**

  **HTMLElement**

  The main action for this group, displayed with high visual emphasis. Accepts a single button with `variant="primary"`.

  Use this for the primary action you want users to take. This can't be used when `gap="none"`.

* **secondary-actions**

  **HTMLElement**

  Supporting actions displayed with less emphasis than the primary action. Accepts one or more button components with `variant="secondary"` or `variant="auto"`.

  Use these for alternative or less critical actions.

***

## Examples

### Group a primary and secondary action

Group related buttons together with a primary action and secondary options. This example shows a button group with a save button and a cancel button.

## html

```html
<s-button-group>
  <s-button slot="primary-action">Save</s-button>
  <s-button slot="secondary-actions">Cancel</s-button>
</s-button-group>
```

### Add bulk action buttons

Present multiple secondary actions for operating on selected items. This example shows archive, export, and delete buttons grouped together for bulk operations.

## html

```html
<s-button-group>
  <s-button slot="secondary-actions">Archive</s-button>
  <s-button slot="secondary-actions">Export</s-button>
  <s-button slot="secondary-actions" tone="critical">Delete</s-button>
</s-button-group>
```

### Add icons to grouped buttons

Add icons to grouped buttons to help merchants identify each action. This example shows duplicate, archive, and delete buttons with icons.

## html

```html
<s-button-group>
  <s-button slot="secondary-actions" icon="duplicate">Duplicate</s-button>
  <s-button slot="secondary-actions" icon="archive">Archive</s-button>
  <s-button slot="secondary-actions" icon="delete" tone="critical">
    Delete
  </s-button>
</s-button-group>
```

### Create a segmented button group

Remove the gap between buttons to create a segmented control for toggling between views or options. This example shows day, week, and month buttons joined together with no spacing.

## html

```html
<s-button-group gap="none">
  <s-button slot="secondary-actions">Day</s-button>
  <s-button slot="secondary-actions">Week</s-button>
  <s-button slot="secondary-actions">Month</s-button>
</s-button-group>
```

### Confirm a destructive action

Pair a cancel button with a critical action for destructive confirmation flows. This example shows a cancel and delete button grouped together for a confirmation dialog.

## html

```html
<s-button-group>
  <s-button slot="secondary-actions">Cancel</s-button>
  <s-button slot="secondary-actions" tone="critical">Delete product</s-button>
</s-button-group>
```

***

## Best practices

* **Group related actions:** Organize related calls to action together to create clear action hierarchies and help merchants understand available options.
* **Maintain visual hierarchy:** Use primary variants for main actions and secondary or tertiary variants for supporting actions to guide merchant attention.
* **Limit action count:** Avoid including too many buttons, which can overwhelm merchants and create decision paralysis.
* **Use segmented appearance for toggles:** Apply the segmented appearance for tightly related options like view switching or filter controls.
* **Separate destructive actions:** Position destructive actions appropriately and use critical tone to prevent accidental activation.

***


---

## Source: checkbox.md

# Checkbox

The checkbox component provides a clear way for users to make selections, such as agreeing to terms, enabling settings, or choosing multiple items from a list. Use checkbox to create binary on/off controls or multi-select interfaces where users can select any combination of options.

Checkboxes support labels, help text, error states, and an indeterminate state for "select all" functionality when working with grouped selections. For settings that take effect immediately, use [switch](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/switch) instead.

#### Use cases

* **Feature toggles:** Enable or disable features in product or store configuration interfaces.
* **Multi-select options:** Allow merchants to select multiple options from a list of settings.
* **Agreement confirmation:** Collect agreement for terms, policies, or destructive actions.
* **Bulk selection:** Enable selection of multiple items for batch operations.

***

## Properties

Configure the following properties on the checkbox component.

* **indeterminate**

  **boolean**

  **required**

  Whether the checkbox displays in an indeterminate state (neither checked nor unchecked), typically used to indicate partial selection in hierarchical lists.

  This visual state takes priority over the `checked` prop in appearance only. The form submission value is still determined by the `checked` prop.

  If `indeterminate` has not been explicitly set and hasn't been modified by user interaction, it returns the value of `defaultIndeterminate`.

* **default​Indeterminate**

  **boolean**

  **Default: false**

  **required**

  The initial indeterminate state for uncontrolled components. Use this when you want the checkbox to start in an indeterminate state but don't need to control it afterward.

  This value applies until `indeterminate` is explicitly set or the user changes the checkbox state by clicking.

* **checked**

  **boolean**

  **Default: false**

  **required**

  Whether the control is currently checked. Use this for controlled components where you manage the checked state.

* **value**

  **string**

  **required**

  The value used in form data when the checkbox is checked.

* **default​Checked**

  **boolean**

  **Default: false**

  **required**

  The initial checked state for uncontrolled components. Use this when you want the control to start checked but don't need to control its state afterward.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text label displayed next to the checkbox that describes what the checkbox controls. Clicking the label will also toggle the checkbox state.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field needs a value. This requirement adds semantic value to the field, but it will not cause an error to appear automatically. If you want to present an error when this field is empty, you can do so with the `error` property.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The checkbox component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the checkbox value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the checkbox.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Select an option

Let users toggle a single option on or off. This example displays a checkbox with a label and helper text providing additional context.

## html

```html
<s-checkbox
  label="Require a confirmation step"
  details="Ensure all criteria are met before proceeding"
></s-checkbox>
```

### Show an indeterminate state

Indicate partial selection in bulk actions. This example displays a "select all" checkbox in an indeterminate state when some items are checked.

## html

```html
<s-stack gap="small">
  <s-checkbox
    label="Select all items"
    indeterminate
  ></s-checkbox>
  <s-divider></s-divider>
  <s-checkbox label="Item 1" checked></s-checkbox>
  <s-checkbox label="Item 2"></s-checkbox>
  <s-checkbox label="Item 3"></s-checkbox>
</s-stack>
```

### Show a validation error

Communicate when a required selection is missing. This example displays an error message when the terms checkbox isn't checked.

## html

```html
<s-checkbox
  label="I agree to the terms"
  error="You must accept the terms to continue"
></s-checkbox>
```

### Show a disabled checkbox

Indicate when an option isn't available. This example presents a disabled checkbox with helper text explaining how to enable it.

## html

```html
<s-checkbox
  label="Advanced settings"
  disabled
  details="Contact your administrator to enable advanced settings"
></s-checkbox>
```

### Group multiple checkboxes

Organize related options together. This example groups multiple checkboxes in a settings panel with individual helper text.

## html

```html
<s-stack gap="base">
  <s-checkbox label="Show only published products" checked></s-checkbox>
  <s-checkbox
    label="Enable inventory tracking"
    details="Track inventory levels and receive low stock alerts"
    checked
  ></s-checkbox>
  <s-checkbox
    label="View customer data"
    details="Allow staff to access customer contact information and order history"
  ></s-checkbox>
</s-stack>
```

### Validate in real time

Provide immediate feedback on required selections. This example demonstrates validation with an error message when the checkbox is unchecked.

## html

```html
<s-section>
  <s-stack gap="base" justifyContent="start">
    <s-text-field label="Name"></s-text-field>
    <s-checkbox
      label="I agree to the terms"
      error="You must accept the terms to continue"
    ></s-checkbox>
  </s-stack>
</s-section>
```

***

## Best practices

* **Ensure independence**: Each checkbox should work independently from others, allowing merchants to select any combination of options.
* **Always include labels**: Provide descriptive labels when checkboxes activate or deactivate settings to ensure clarity.
* **Order logically**: List checkboxes in a logical sequence like alphabetical, numerical, or time-based to help merchants find options easily.
* **Use indeterminate state appropriately**: Apply the indeterminate state for "select all" functionality when only some items in a group are selected.
* **Provide help text**: Include descriptive details text to give additional context about checkbox options when needed.

***


---

## Source: chip.md

# Chip

The chip component displays static labels, categories, or attributes that help classify and organize content. Use chip to show product tags, categories, or metadata near the items they describe, helping users identify items with similar properties.

Chips support multiple visual variants for different levels of emphasis and can include icons to provide additional visual context. For system-generated status indicators, use [badge](https://shopify.dev/docs/api/app-home/polaris-web-components/feedback-and-status-indicators/badge). For interactive or removable chips, use [clickable chip](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/clickable-chip).

#### Use cases

* **Static labels:** Display non-interactive tags or labels to categorize content.
* **Status indicators:** Show category or attribute labels alongside content.
* **Content classification:** Help merchants identify items with shared properties.
* **Compact metadata:** Display compact attribute labels in lists or cards.

***

## Properties

Configure the following properties on the chip component.

* **color**

  **ColorKeyword**

  **Default: 'base'**

  **required**

  The color emphasis level that controls visual intensity.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### Slots

The chip component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text label displayed within the chip component, typically representing a selected filter, tag, or removable item.

* **graphic**

  **HTMLElement**

  An optional icon to display at the start of the chip. Accepts only icon components.

***

## Examples

### Add a basic chip

Create a chip with a text label to categorize or tag content. This example shows the basic chip component with default styling.

## html

```html
<s-chip color="base" accessibilityLabel="Product status">Active</s-chip>
```

### Set visual weight with color variants

Use color variants to control the visual emphasis of chips. This example shows `subdued` chips for secondary metadata, `base` chips for standard tags, and `strong` chips for important information.

## html

```html
<s-stack direction="inline" gap="base">
  <s-chip color="subdued" accessibilityLabel="Secondary information">
    Draft
  </s-chip>
  <s-chip color="base" accessibilityLabel="Standard information">
    Published
  </s-chip>
  <s-chip color="strong" accessibilityLabel="Important status">
    <s-icon slot="graphic" type="check" size="small"></s-icon>
    Verified
  </s-chip>
</s-stack>
```

### Add an icon to reinforce meaning

Combine an icon with a text label to make chip meanings clearer. This example shows a chip with an icon in the graphic slot to visually reinforce the category.

## html

```html
<s-chip color="strong" accessibilityLabel="Product category">
  <s-icon slot="graphic" type="catalog-product" size="small"></s-icon>
  Electronics
</s-chip>
```

### Handle long text with truncation

Display chips with long labels in constrained spaces. This example shows how chip text automatically truncates with an ellipsis when the content exceeds the container width.

## html

```html
<s-box maxInlineSize="200px">
  <s-stack gap="base">
    <s-chip color="base" accessibilityLabel="Long product name">
      This is a very long product name that will be truncated with ellipsis when
      it exceeds the container width
    </s-chip>
    <s-chip color="strong" accessibilityLabel="Long category name">
      <s-icon slot="graphic" type="catalog-product" size="small"></s-icon>
      Electronics and computer accessories category with extended description
    </s-chip>
  </s-stack>
</s-box>
```

***

## Best practices

* **Use chips to label and categorize content:** Chip works best for displaying tags, statuses, and categories that help merchants quickly understand content attributes. Don't use chips for actions—they're visual indicators, not buttons. For interactive or dismissible chips, use [clickable chip](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/clickable-chip) instead.
* **Keep chip text concise and scannable:** Short labels like "Featured" or "On sale" are instantly recognizable. Long chip text defeats the purpose of quick scanning and might truncate, hiding important information.
* **Choose the right visual weight:** Use subdued chips for secondary metadata, standard chips for typical tags and categories, and strong chips for important or verified information that needs emphasis.
* **Position chips near what they describe:** Place chips adjacent to the items they categorize for immediate context. In lists, position chips consistently to help merchants scan efficiently.
* **Add icons to reinforce meaning:** Icons can make chip meanings clearer at a glance, especially for status indicators or commonly recognized categories.

***

## Limitations

* Chip text is single-line only and truncates with an ellipsis when space is limited. There's no built-in way to show the full text on hover or through tooltips.
* Only predefined style variants are available. Custom colors, borders, or backgrounds can't be applied to chips.
* Icons in chips must come from the standard icon library. Custom icons, images, or other graphics aren't supported.

***


---

## Source: choice.md

# Migrate to the Polaris choice component

The Polaris choice component renders a single selectable option inside a choice list. It replaces the previous [`Choice`](https://shopify.dev/docs/api/checkout-ui-extensions/2025-07/ui-components/forms/choice) component and is available as [`<s-choice>`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list#choice) in API versions 2025-10 and newer.

`<s-choice>` must always be used inside an [`<s-choice-list>`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list) parent.

***

## Updated properties

The following properties are different in the Polaris choice component.

### primary​Content, secondary​Content, and details

The previous `Choice` component used the `primaryContent`, `secondaryContent`, and `details` props to render content inside each choice. The Polaris choice component expresses these as children and slots.

| Previous prop | New pattern |
| - | - |
| `primaryContent` | `slot="details"` on the child element. |
| `secondaryContent` | `slot="secondary-content"` on the child element. |
| `details` | `slot="selected-content"` on the child element. |

These props are ignored on the default `Choice` `variant="base"`, so the previous code must use `variant="group"` for them to render. In the Polaris version, set `variant="block"` on the parent `<s-choice-list>` to get the equivalent layout.

## Migrating content props

##### Latest (Preact)

```tsx
import "@shopify/ui-extensions/preact";
import { render } from "preact";

export default function extension() {
render(<Extension />, document.body);
}

function Extension() {
return (
  <s-choice-list name="shipping" variant="block">
    <s-choice value="express" defaultSelected>
      Express shipping
      <s-text slot="details">Express shipping</s-text>
      <s-text slot="secondary-content">$15.00</s-text>
      <s-text slot="selected-content">Tracking included</s-text>
    </s-choice>
  </s-choice-list>
);
}
```

##### Pre-Polaris (2025-07)

```tsx
import {
reactExtension,
ChoiceList,
Choice,
} from "@shopify/ui-extensions-react/checkout";

export default reactExtension("purchase.checkout.block.render", () => (
<Extension />
));

function Extension() {
return (
  <ChoiceList name="shipping" value="express" variant="group">
    <Choice
      id="express"
      primaryContent="Express shipping"
      secondaryContent="$15.00"
      details="Tracking included"
    >
      Express shipping
    </Choice>
  </ChoiceList>
);
}
```

***

## New properties

The Polaris choice component introduces the following new properties:

| New prop | Type | Description |
| - | - | - |
| [`value`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list#choiceelementprops-propertydetail-value) | `string` | Sets the value submitted with the form when the choice is selected. |
| [`selected`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list#choiceelementprops-propertydetail-selected) | `boolean` | Sets the choice's selected state for controlled usage. |
| [`defaultSelected`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list#choiceelementprops-propertydetail-defaultselected) | `boolean` | Sets the initial selected state for uncontrolled usage. |
| [`error`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/forms/choice-list#choiceelementprops-propertydetail-error) | `boolean` | Associates the choice with the error passed to the parent `<s-choice-list>`. |

***

## New slots

The Polaris choice component introduces a new slot for always-visible helper text alongside the choice.

| New slot | Description |
| - | - |
| `details` | Always-visible helper text for the choice. |

***

## Removed properties

### tertiary​Content

The previous `Choice` `tertiaryContent` prop is no longer supported. Use the `details` slot for additional content, or restructure the layout to use the other available slots.

***


---

## Source: choice-list.md

# Choice list

The choice list component presents multiple options for single or multiple selections. Use it when merchants need to choose from a defined set of options, such as filtering results or collecting preferences.

The component supports both single selection (radio button behavior) and multiple selection (checkbox behavior) modes. It includes configurable labels, help text, and validation. For compact dropdown selection with four or more options, use [select](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/select).

#### Use cases

* **Radio groups:** Create single-selection option groups presented as radio buttons.
* **Checkbox groups:** Allow multiple selections from a list of related options.
* **Settings options:** Present configuration choices in structured, accessible formats.
* **Filter controls:** Build filtering interfaces with multiple selection criteria.

***

## Properties

Configure the following properties on the choice list component.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction. When `true`, the `disabled` property on any child choices is ignored.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **multiple**

  **boolean**

  **Default: false**

  **required**

  Whether multiple choices can be selected.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **values**

  **string\[]**

  **required**

  An array of `value` attributes for the currently selected options. When provided, this property automatically sets the `selected` state on child option components that have matching `value` attributes. Options with values included in this array will be marked as selected, while others will be unselected.

### Events

The choice list component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the choice list selection changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **input**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the user inputs data into the choice list.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Choice

The choice component creates individual selectable options within a choice list. Use choice to define each option that merchants can select, supporting both single selection (radio buttons) and multiple selection (checkboxes) modes.

Choice components support labels, help text, and custom content through slots, providing flexible option presentation within choice lists.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the checkbox is disabled, preventing user interaction. Disabled checkboxes appear dimmed and their values aren't submitted with forms.

* **selected**

  **boolean**

  **Default: false**

  **required**

  Whether the option is currently selected. Use this for controlled components where you manage the selection state.

* **value**

  **string**

  **required**

  The value submitted with the form when this checkbox is checked. If not specified, the default value is "on".

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **default​Selected**

  **boolean**

  **Default: false**

  **required**

  The initial selected state for uncontrolled components. Use this when you want the option to start selected but don't need to control its state afterward.

### Slots

The choice list component supports slots for additional content placement within each choice. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The label text or elements that identify this selectable choice to users.

  The label is produced by extracting and concatenating the text nodes from the provided content; any markup or element structure is ignored.

* **details**

  **HTMLElement**

  Additional text to provide context or guidance for the input.

  This text is displayed along with the input and its label to offer more information or instructions to the user.

***

## Examples

### Add a single-select choice list

Present a group of options for merchants to choose from using radio buttons. This example shows a single-select choice list component with a label, help text, and an `onChange` handler.

## html

```html
<script>
  const handleChange = (event) =>
    console.log('Values: ', event.currentTarget.values);
</script>
<s-choice-list
  label="Company name"
  name="Company name"
  details="The company name will be displayed on the checkout page."
  onChange="handleChange(event)"
>
  <s-choice value="hidden">Hidden</s-choice>
  <s-choice value="optional">Optional</s-choice>
  <s-choice value="required">Required</s-choice>
</s-choice-list>
```

### Pre-select a default option

Set a default selection so merchants see a pre-selected option when the form loads. This example shows a single-select choice list with one option already selected.

## html

```html
<s-choice-list label="Product visibility" name="visibility">
  <s-choice value="hidden">Hidden</s-choice>
  <s-choice value="optional">Optional</s-choice>
  <s-choice value="required" selected>Required</s-choice>
</s-choice-list>
```

### Enable multiple selections with details

Allow merchants to select more than one option using checkboxes instead of radio buttons. This example shows a multi-select choice list with descriptive details on each option.

## html

```html
<s-choice-list label="Checkout options" name="checkout" multiple>
  <s-choice value="shipping" selected>
    Use the shipping address as the billing address by default
    <s-text slot="details">
      Reduces the number of fields required to check out. The billing address
      can still be edited.
    </s-text>
  </s-choice>
  <s-choice value="confirmation">
    Require a confirmation step
    <s-text slot="details">
      Customers must review their order details before purchasing.
    </s-text>
  </s-choice>
</s-choice-list>
```

### Show a validation error

Display an error message when a selection is invalid or a required choice has not been made. This example shows a choice list with a static error message.

## html

```html
<s-choice-list
  label="Product visibility"
  error="Please select an option"
>
  <s-choice value="hidden">Hidden</s-choice>
  <s-choice value="optional">Optional</s-choice>
  <s-choice value="required">Required</s-choice>
</s-choice-list>
```

### Disable a choice list

Disable a choice list to prevent interaction while keeping the current selection visible. This example shows a disabled choice list with a pre-selected option.

## html

```html
<s-choice-list label="Account type" name="account-type" disabled>
  <s-choice value="basic" selected>Basic</s-choice>
  <s-choice value="advanced">Advanced</s-choice>
  <s-choice value="enterprise">Enterprise</s-choice>
</s-choice-list>
```

***

## Best practices

* **Choose appropriate selection modes:** Use single selection for mutually exclusive options like payment methods or shipping speeds. Enable `multiple` when merchants can select more than one.
* **Write clear, specific labels:** Use choice labels that describe the outcome, like **Email notifications for new orders** rather than just **Email**. Keep labels concise but descriptive enough that merchants understand each option without additional explanation.
* **Write clear titles:** Use titles that pose a clear question or statement, like **Which shipping method?** or **Select notification preferences**. Avoid vague titles like **Options** or **Settings**.
* **Add context to complex choices:** Use the `details` slot on individual choices (for example, `<s-text slot="details">`) to explain implications when needed.
* **Provide actionable validation:** Show specific error messages like **Please select at least one notification preference** rather than generic **Required field**.

***

## Limitations

* The component doesn't include search, filtering, or lazy loading. For large option sets (20+ choices), consider using a [select](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/select) dropdown instead.
* Rendering 50+ checkboxes or radio buttons can cause noticeable performance issues, especially on mobile devices. Consider pagination, virtualization, or alternative UI patterns for large lists.
* The component is either single-selection (radio buttons) or multiple-selection (checkboxes) for all choices. You can't mix both types in the same list.
* Component types other than choice can't be used as options within the choice list.

***


---

## Source: clickable.md

# Clickable

The clickable component wraps content to make it interactive and clickable. Use it when you need more styling control than [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) or [link](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/link) provide, such as custom backgrounds, padding, or borders around your clickable content.

Clickable supports button, link, and submit modes with built-in accessibility properties for keyboard navigation and screen reader support.

#### Use cases

* **Custom interactive areas:** Create clickable areas without button styling for cards or panels.
* **Interactive content:** Make text, images, or complex layouts clickable while preserving appearance.
* **Subtle interactions:** Implement interactions where button styling would be too prominent.
* **Custom navigation:** Build custom navigation elements with click handlers.

***

## Properties

Configure the following properties on the clickable component.

* **disabled**

  **boolean**

  **required**

  Whether the component is disabled, preventing clicks and focus. When disabled, the `click` event won't fire and click events from child elements stop propagating immediately. Interactive child elements can still receive focus and be interacted with. This doesn't apply visual styling by default. You shouldapply disabled styling as needed.

* **loading**

  **boolean**

  **required**

  Whether the component is in a loading state, which indicates to assistive technology that an action is in progress and prevents interaction.

* **target**

  **"auto" | AnyString | "\_blank" | "\_self" | "\_parent" | "\_top"**

  **Default: 'auto'**

  **required**

  The browsing context where the linked URL should be displayed.

  * `auto`: The target is automatically determined based on the origin of the URL.
  * `_blank`: Opens the URL in a new window or tab.
  * `_self`: Opens the URL in the same browsing context as the current one.
  * `_parent`: Opens the URL in the parent browsing context of the current one. If there is no parent, behaves as `_self`.
  * `_top`: Opens the URL in the topmost browsing context (the highest ancestor of the current one). If there is no ancestor, behaves as `_self`.

* **href**

  **string**

  **required**

  The URL to navigate to when clicked. The `click` event fires first, then navigation occurs. If `commandFor` is also set, the command executes instead of navigation.

* **download**

  **string**

  **required**

  Prompts the browser to download the linked URL rather than navigate to it. When set, the value specifies the suggested filename for the downloaded file.

  The filename suggestion is only respected for same-origin URLs, `blob:`, and `data:` schemes. Cross-origin URLs can still trigger downloads, but browsers might ignore the suggested filename.

  Learn more about the [download attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).

* **type**

  **"button" | "reset" | "submit"**

  **Default: 'button'**

  **required**

  The behavior of the button component.

  * `button`: Used to indicate the component acts as a button, meaning it has no default action.
  * `reset`: Used to indicate the component acts as a reset button, meaning it resets the closest form (returning fields to their default values).
  * `submit`: Used to indicate the component acts as a submit button, meaning it submits the closest form.

  This property is ignored if the component supports `href` or `commandFor`/`command` and one of them is set.

* **accessibility​Role**

  **AccessibilityRole**

  **Default: 'generic'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

* **background**

  **BackgroundColorKeyword**

  **Default: 'transparent'**

  **required**

  The background color of the component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about [block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum height in horizontal writing modes, or minimum width in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum height in horizontal writing modes, or maximum width in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The width in horizontal writing modes, or height in vertical writing modes. Use this for flow-relative sizing that adapts to text direction. Learn more about [inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum width in horizontal writing modes, or minimum height in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum width in horizontal writing modes, or maximum height in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

* **overflow**

  **"visible" | "hidden"**

  **Default: 'visible'**

  **required**

  The overflow behavior of the element.

  * `visible`: the content that extends beyond the element’s container is visible.
  * `hidden`: clips the content when it is larger than the element’s container. The element will not be scrollable and the users will not be able to access the clipped content by dragging or using a scroll wheel on a mouse.

* **padding**

  **MaybeResponsive\<MaybeAllValuesShorthandProperty\<PaddingKeyword>>**

  **Default: 'none'**

  **required**

  The padding applied to all edges of the component.

  Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) using flow-relative values:

  * 1 value applies to all sides
  * 2 values apply to block (top/bottom) and inline (left/right)
  * 3 values apply to block-start (top), inline (left/right), and block-end (bottom)
  * 4 values apply to block-start (top), inline-end (right), block-end (bottom), and inline-start (left)

  **Examples:** `base`, `large none`, `base large-100 base small`

  Use `auto` to inherit padding from the nearest container with removed padding. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The block-direction padding (top and bottom in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for block-start and block-end.

  **Example:** `large none` applies `large` to the top and `none` to the bottom.

  Overrides the block value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-start padding (top in horizontal writing modes).

  Overrides the block-start value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-end padding (bottom in horizontal writing modes).

  Overrides the block-end value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The inline-direction padding (left and right in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for inline-start and inline-end.

  **Example:** `large none` applies `large` to the left and `none` to the right.

  Overrides the inline value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-start padding (left in LTR writing modes, right in RTL).

  Overrides the inline-start value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-end padding (right in LTR writing modes, left in RTL).

  Overrides the inline-end value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **border**

  **BorderShorthand**

  **Default: 'none' - equivalent to \`none base auto\`.**

  **required**

  A border applied using shorthand syntax to specify width, color, and style in a single property.

* **border​Width**

  **"" | MaybeAllValuesShorthandProperty<"small" | "small-100" | "base" | "large" | "large-100" | "none">**

  **Default: '' - meaning no override**

  **required**

  The thickness of the border on all sides. When set, this overrides the width value specified in the `border` property.

* **border​Style**

  **"" | MaybeAllValuesShorthandProperty\<BoxBorderStyles>**

  **Default: '' - meaning no override**

  **required**

  The visual style of the border on all sides, such as solid, dashed, or dotted. When set, this overrides the style value specified in the `border` property.

* **border​Color**

  **"" | ColorKeyword**

  **Default: '' - meaning no override**

  **required**

  The color of the border using the design system's color scale. When set, this overrides the color value specified in the `border` property.

* **border​Radius**

  **MaybeAllValuesShorthandProperty\<BoxBorderRadii>**

  **Default: 'none'**

  **required**

  The roundedness of the element's corners using the design system's radius scale.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **display**

  **MaybeResponsive<"auto" | "none">**

  **Default: 'auto'**

  **required**

  The outer [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) type of the component. The outer type sets a component's participation in [flow layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flow_layout).

  * `auto` the component's initial value. The actual value depends on the component and context.
  * `none` hides the component from display and removes it from the accessibility tree, making it invisible to screen readers.

* **command**

  **'--auto' | '--show' | '--hide' | '--toggle'**

  **Default: '--auto'**

  **required**

  The action that [command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command) should take when this component is activated.

  * `--auto`: A default action for the target component.
  * `--show`: Shows the target component.
  * `--hide`: Hides the target component.
  * `--toggle`: Toggles the visibility of the target component.

* **command​For**

  **string**

  **required**

  The component that [commandFor](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor) should act on when this component is activated.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

### AnyString

A utility type that enables autocomplete for specific string literals while still accepting any string value. By intersecting \`string\` with an empty object type, this prevents TypeScript from widening literal types, preserving IDE suggestions for known values while maintaining flexibility for custom strings.

```ts
string & {}
```

### AccessibilityRole

Defines the semantic role of a component for assistive technologies like screen readers. Accessibility roles help users with disabilities understand the purpose and structure of content. These roles map to HTML elements and ARIA roles, providing semantic meaning beyond visual presentation. Use these roles to: - Improve navigation for screen reader users - Provide semantic structure to your UI - Ensure proper interpretation by assistive technologies Learn more about \[ARIA roles]\(https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) in the MDN web docs. - \`main\`: Indicates the primary content area of the page. - \`header\`: Marks a component as a header containing introductory content or navigation. - \`footer\`: Designates content containing information like copyright, navigation links, or privacy statements. - \`section\`: Defines a generic thematic grouping of content that should have a heading or accessible label. - \`aside\`: Marks supporting content that relates to but is separate from the main content. - \`navigation\`: Identifies major groups of navigation links for moving around the site or page. - \`ordered-list\`: Represents a list where the order of items is meaningful. - \`list-item\`: Identifies an individual item within a list. - \`list-item-separator\`: Acts as a visual and semantic divider between items in a list. - \`unordered-list\`: Represents a list where the order of items is not meaningful. - \`separator\`: Creates a divider that separates and distinguishes sections of content. - \`status\`: Defines a live region for advisory information that is not urgent enough to be an alert. - \`alert\`: Marks important, time-sensitive information that requires the user's immediate attention. - \`generic\`: Creates a semantically neutral container element with no inherent meaning. - \`presentation\`: Removes semantic meaning from an element while preserving its visual appearance. - \`none\`: Synonym for \`presentation\`, removes semantic meaning while keeping visual styling.

```ts
'main' | 'header' | 'footer' | 'section' | 'aside' | 'navigation' | 'ordered-list' | 'list-item' | 'list-item-separator' | 'unordered-list' | 'separator' | 'status' | 'alert' | 'generic' | 'presentation' | 'none'
```

### BackgroundColorKeyword

Defines the background color intensity or emphasis level for UI elements. - \`transparent\`: No background, allowing the underlying surface to show through. - \`ColorKeyword\`: Applies color intensity levels (subdued, base, strong) to create spatial emphasis and containment.

```ts
'transparent' | ColorKeyword
```

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### SizeUnitsOrAuto

Represents size values that can also be set to \`auto\` for automatic sizing. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`auto\`: Automatically sizes based on content and layout constraints.

```ts
SizeUnits | 'auto'
```

### SizeUnits

Represents size values in pixels, percentages, or zero. - \`${number}px\`: Absolute size in pixels for fixed dimensions (such as \`100px\`, \`24px\`). - \`${number}%\`: Relative size as a percentage of the parent container (such as \`50%\`, \`100%\`). - \`0\`: Zero size, equivalent to no dimension.

```ts
`${number}px` | `${number}%` | `0`
```

### SizeUnitsOrNone

Represents size values that can also be set to \`none\` to remove the size constraint. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`none\`: No size constraint, allowing unlimited growth.

```ts
SizeUnits | 'none'
```

### MaybeResponsive

Makes a property responsive by allowing it to be set conditionally based on container query conditions. The value can be either a base value or a container query string. - \`T\`: Base value that applies in all conditions. - \`@container${string}\`: Container query string for conditional responsive styling based on container size.

```ts
T | `@container${string}`
```

### MaybeAllValuesShorthandProperty

Represents CSS shorthand properties that accept one to four values. Supports specifying values for all four sides: top, right, bottom, and left. - \`T\`: Single value that applies to all four sides. - \`${T} ${T}\`: Two values for block axis (top/bottom) and inline axis (left/right). - \`${T} ${T} ${T}\`: Three values for block-start (top), inline axis (left/right), and block-end (bottom). - \`${T} ${T} ${T} ${T}\`: Four values for block-start (top), inline-end (right), block-end (bottom), and inline-start (left).

```ts
T | `${T} ${T}` | `${T} ${T} ${T}` | `${T} ${T} ${T} ${T}`
```

### PaddingKeyword

Defines the padding size for elements, using the standard size scale or \`none\` for no padding. - \`SizeKeyword\`: Standard padding sizes from the size scale for consistent spacing. - \`none\`: No padding.

```ts
SizeKeyword | 'none'
```

### SizeKeyword

Defines component sizes using a consistent scale from extra small to extra large. - \`small-500\` through \`small-100\`: Extra small to small sizes, progressively increasing. - \`small\`: Standard small size. - \`base\`: Default medium size that works well in most contexts. - \`large\`: Standard large size. - \`large-100\` through \`large-500\`: Large to extra large sizes, progressively increasing.

```ts
'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500'
```

### MaybeTwoValuesShorthandProperty

Represents CSS shorthand properties that accept one or two values. Supports specifying the same value for both dimensions or different values. - \`T\`: Single value that applies to both dimensions. - \`${T} ${T}\`: Two values for block axis (vertical) and inline axis (horizontal).

```ts
T | `${T} ${T}`
```

### BorderShorthand

Represents a shorthand for defining a border. It can be a combination of size, optionally followed by color, optionally followed by style.

```ts
BorderSizeKeyword | `${BorderSizeKeyword} ${ColorKeyword}` | `${BorderSizeKeyword} ${ColorKeyword} ${BorderStyleKeyword}`
```

### BorderSizeKeyword

Defines the width of borders, using the standard size scale or \`none\` for no border. - \`SizeKeyword\`: Standard border widths from the size scale for consistent thickness. - \`none\`: No border width (removes the border).

```ts
SizeKeyword | 'none'
```

### BorderStyleKeyword

Defines the visual style of borders. - \`none\`: No border is displayed. - \`solid\`: A single solid line. - \`dashed\`: A series of short dashes. - \`dotted\`: A series of dots. - \`auto\`: Automatically determined based on context.

```ts
'none' | 'solid' | 'dashed' | 'dotted' | 'auto'
```

### BoxBorderStyles

Represents the subset of border style values supported by the box component. - \`auto\`: Default border style determined by the system. - \`none\`: No border style (removes the border). - \`solid\`: Continuous line border. - \`dashed\`: Border made up of dashes.

```ts
'auto' | 'none' | 'solid' | 'dashed'
```

### BoxBorderRadii

Represents the subset of border radius values supported by the component. - \`small-200\`: Extra small radius for subtle rounding. - \`small-100\`: Small radius for minimal corner rounding. - \`small\`: Standard small radius. - \`base\`: Medium radius for moderate corner rounding. - \`large\`: Standard large radius for pronounced rounding. - \`large-100\`: Large radius for more prominent corner rounding. - \`large-200\`: Extra large radius for maximum rounding. - \`none\`: No border radius (sharp corners).

```ts
'small' | 'small-200' | 'small-100' | 'base' | 'large' | 'large-100' | 'large-200' | 'none'
```

### Events

The clickable component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the component loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **click**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the component is clicked.

  Learn more about the [click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event).

* **focus**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the component receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The clickable component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the clickable component, which makes any content interactive and clickable without the semantic meaning of a button or link.

***

## Examples

### Create a custom interactive element

Build custom interactive elements with flexible styling that [button](https://shopify.dev/docs/api/app-home/web-components/actions/button) or [link](https://shopify.dev/docs/api/app-home/web-components/actions/link) don't support. This example shows two clickable elements with different background and border styles.

## html

```html
<s-clickable padding="base">Create Store</s-clickable>


<s-clickable
  border="base"
  padding="base"
  background="subdued"
  borderRadius="base"
>
  View Shipping Settings
</s-clickable>
```

### Navigate to a URL

Set the `href` property to make a clickable element navigate like a link. This example shows a clickable component that opens a URL in a new browser tab.

## html

```html
<s-clickable href="javascript:void(0)" target="_blank">
  Visit Shopify
</s-clickable>
```

### Create a form submit button

Use a clickable component as a form submit button with a disabled state to prevent premature submission. This example shows a disabled submit-type clickable component with a border and padding.

## html

```html
<s-clickable type="submit" disabled border="base" padding="base">
  Save changes
</s-clickable>
```

### Add a clickable action to a section

Add a clickable button alongside descriptive content in a section. This example shows a styled clickable button inside a box with a heading and description.

## html

```html
<s-box padding="large-400" background="base" borderRadius="small-200">
  <s-stack gap="large-300">
    <s-heading>Product settings</s-heading>
    <s-text>Configure your product inventory and pricing settings.</s-text>
    <s-clickable background="base" padding="base" borderRadius="small">
      <s-text type="strong">Configure settings</s-text>
    </s-clickable>
  </s-stack>
</s-box>
```

### Add an accessibility label

Add an accessibility label to provide screen readers with more context than the visible text alone. This example shows a clickable delete button with a descriptive label for assistive technologies.

## html

```html
<s-clickable
  accessibilityLabel="Delete product winter collection jacket"
  background="base"
  padding="base"
  borderRadius="small"
>
  <s-text>Delete</s-text>
</s-clickable>
```

### Describe a disabled link with an accessibility label

Disable a clickable link while providing an accessibility label that explains why the feature is unavailable. This example shows a disabled navigation element with a descriptive label for screen readers.

## html

```html
<s-clickable
  href="javascript:void(0)"
  disabled
  accessibilityLabel="This link is currently unavailable"
>
  <s-text>Unavailable feature</s-text>
</s-clickable>
```

***

## Best practices

* **Provide accessibility labels:** Always include `accessibilityLabel` for elements without visible text to ensure screen reader users understand the element's purpose.
* **Choose appropriate modes:** Use button mode for triggering actions, link mode for navigation, and submit mode for form submissions.
* **Indicate disabled state:** When disabling clickable elements, provide clear visual feedback and explanatory text about why the element's unavailable.

***


---

## Source: clickable-chip.md

# Clickable chip

The clickable chip component displays interactive labels or categories that users can click or remove. Use clickable chip to show filter tags, selected options, or merchant-created labels that users need to interact with or dismiss.

Clickable chips support multiple visual variants, optional icons, and can function as both clickable buttons and removable tags for flexible interaction patterns. For non-interactive labels, use [chip](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/chip).

#### Use cases

* **Removable tags:** Display removable tags or labels that perform actions when clicked.
* **Interactive filters:** Show active filters as clickable chips that can be modified or removed.
* **Action chips:** Create chips that trigger actions or open dialogs when clicked.
* **Selection management:** Display selected items as chips with click handlers for modification.

***

## Properties

Configure the following properties on the clickable chip component.

* **color**

  **ColorKeyword**

  **Default: 'base'**

  **required**

  The color emphasis level that controls visual intensity.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **removable**

  **boolean**

  **Default: false**

  **required**

  Whether the chip displays a remove button for dismissal. When clicked, the `remove` callback fires.

* **hidden**

  **boolean**

  **Default: false**

  **required**

  Whether the chip is hidden from view. When using controlled component pattern with `removable` chips, update this property when the `remove` event fires. For non-removable chips, manually toggle this property to show or hide the chip.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the chip is disabled, preventing any user interaction.

* **href**

  **string**

  **required**

  The URL to navigate to when clicked. The `click` event fires first, then navigation occurs. If `commandFor` is also set, the command executes instead of navigation.

* **command**

  **'--auto' | '--show' | '--hide' | '--toggle'**

  **Default: '--auto'**

  **required**

  The action that [command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command) should take when this component is activated.

  * `--auto`: A default action for the target component.
  * `--show`: Shows the target component.
  * `--hide`: Hides the target component.
  * `--toggle`: Toggles the visibility of the target component.

* **command​For**

  **string**

  **required**

  The component that [commandFor](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor) should act on when this component is activated.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### Events

The clickable chip component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **afterhide**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired after the chip is hidden.

* **click**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the chip is clicked.

  Learn more about the [click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event).

* **remove**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the chip is removed.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The clickable chip component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text label displayed within the chip, which represents an interactive filter, tag, or selectable item.

* **graphic**

  **HTMLElement**

  An optional icon to display at the start of the chip. Accepts only icon components.

***

## Examples

### Add a clickable chip with default styling

Create an interactive chip that merchants can click to trigger an action. This example shows a clickable chip component with default styling.

## html

```html
<s-clickable-chip>Clickable chip</s-clickable-chip>
```

### Apply color variants to chips

Use the `color` property to visually distinguish chips by importance or category. This example shows three chips with `base`, `subdued`, and `strong` color variants.

## html

```html
<s-stack direction="inline" gap="base">
  <s-clickable-chip color="base" accessibilityLabel="Filter by active products">
    Active
  </s-clickable-chip>
  <s-clickable-chip
    color="subdued"
    accessibilityLabel="Filter by draft products"
  >
    Draft
  </s-clickable-chip>
  <s-clickable-chip
    color="strong"
    accessibilityLabel="Filter by archived products"
  >
    Archived
  </s-clickable-chip>
</s-stack>
```

### Add an icon and a remove button to a chip

Add an icon and a remove button so merchants can see the status and dismiss the chip. This example shows a removable chip with a check circle icon in the graphic slot.

## html

```html
<s-clickable-chip
  color="strong"
  accessibilityLabel="Remove status filter"
  removable
>
  <s-icon slot="graphic" type="check-circle"></s-icon>
  In progress
</s-clickable-chip>
```

### Use a chip as a link

Set the `href` property to make a chip link to another page when clicked. This example shows a subdued chip with a product icon that acts as a link.

## html

```html
<s-clickable-chip
  color="subdued"
  href="javascript:void(0)"
  accessibilityLabel="View T-shirt product"
>
  <s-icon slot="graphic" type="product"></s-icon>
  T-shirt
</s-clickable-chip>
```

### Disable a clickable chip

Disable a chip to prevent interaction while keeping it visible. This example shows a disabled chip with an accessibility label explaining the inactive state.

## html

```html
<s-clickable-chip
  color="base"
  disabled
  accessibilityLabel="Status filter (disabled)"
>
  Inactive
</s-clickable-chip>
```

***

## Best practices

* **Keep labels to 1-3 words:** Aim for labels like **Electronics**, **Summer sale**, or **Clearance items**.
* **Choose color variants by importance:** Use `subdued` for less important or secondary chips, `base` (default) for standard selections, and `strong` to emphasize primary or active selections.
* **Make remove action clear:** When chips are removable, ensure the remove button's visible and has clear hover/focus states.
* **Group related chips together:** Use an inline [stack](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack) to arrange multiple chips horizontally with consistent spacing.

***


---

## Source: color-field.md

# Color field

The color field component allows users to select colors through an integrated color picker or direct text input. Use color field for theme colors, brand colors, or any color selection to provide both visual and text-based color input methods.

Color fields support hex color codes, color preview swatches, and validation to ensure users select or enter valid color values. For a standalone visual color palette interface without text input, use [color picker](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/color-picker).

#### Use cases

* **Color input:** Collect color values through text input with hex color validation.
* **Manual entry:** Enable manual hex color entry for precise color specification.
* **Color codes:** Input color codes for themes, branding, or product attributes.
* **Keyboard input:** Provide keyboard-friendly color input alternative to color pickers.

***

## Properties

Configure the following properties on the color field component.

* **alpha**

  **boolean**

  **Default: false**

  **required**

  Whether to enable alpha (transparency) channel selection in the color picker, allowing users to choose semi-transparent colors.

* **value**

  **string**

  **required**

  The currently selected color value. Accepts multiple input formats:

  * Hex: `#RGB`, `#RRGGBB`, `#RRGGBBAA` (3, 6, or 8 digits)
  * RGB/RGBA: `rgb(255, 0, 0)` or `rgb(255 0 0)` (comma or space-separated)
  * HSL/HSLA: `hsl(0, 100%, 50%)` or `hsl(0 100% 50%)`

  Returns an empty string if the value is invalid. The `change` event always emits values in hex format.

* **autocomplete**

  **"on" | "off"**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The color field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the color field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the color field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the color field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the color field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Pick a color

Display a labeled color field with a pre-selected hex value.

## html

```html
<s-color-field
  label="Brand color"
  value="#FF0000"
></s-color-field>
```

### Add a label

Identify the color field's purpose clearly. This example displays a labeled color field with a name attribute for form submission.

## html

```html
<s-stack gap="base">
  <s-color-field label="Brand color" name="color" value="#FF0000"></s-color-field>
</s-stack>
```

### Mark as required

Ensure users provide a color value before submitting. This example presents a required color field that must have a value.

## html

```html
<s-stack gap="base">
  <s-color-field label="Brand color" value="#FF0000" required></s-color-field>
</s-stack>
```

### Enable alpha transparency

Allow selection of semi-transparent colors. This example displays a color field with alpha enabled, presenting an RGBA value with 50% opacity.

## html

```html
<s-stack gap="base">
  <s-color-field
    label="Background color"
    value="rgba(255, 0, 0, 0.5)"
    alpha
  ></s-color-field>
</s-stack>
```

### Show a validation error

Communicate color format problems clearly. This example demonstrates an error message when an invalid hex code is entered.

## html

```html
<s-stack gap="base">
  <s-color-field
    label="Brand color"
    name="brandColor"
    value="#invalid"
    error="Please enter a valid color format (hex, rgb, or rgba)"
    required
  ></s-color-field>
</s-stack>
```

### Add helper text

Guide users on how the color will be used. This example adds helper text beneath the field explaining the color's purpose.

## html

```html
<s-stack gap="base">
  <s-color-field
    label="Primary color"
    value="#1a73e8"
    details="Main brand color used for buttons and links"
  ></s-color-field>
</s-stack>
```

### Show a read-only field

Show a color value without allowing changes. This example presents a read-only color field displaying a locked value.

## html

```html
<s-stack gap="base">
  <s-color-field label="System color" name="color" value="#1a73e8" readOnly></s-color-field>
</s-stack>
```

### Combine multiple fields in a form

Build a complete theme customization interface. This example combines multiple color fields for primary, secondary, and overlay colors with helper text.

## html

```html
<s-stack gap="base">
  <s-section>
    <s-heading>Theme settings</s-heading>
    <s-stack gap="base">
      <s-color-field
        label="Primary brand color"
        name="primaryColor"
        value="#1a73e8"
        defaultValue="#1a73e8"
        details="This color will be used for buttons, links, and brand elements"
        required
      ></s-color-field>
      <s-color-field
        label="Secondary color"
        name="secondaryColor"
        value="#34a853"
        details="Used for secondary actions and accents"
      ></s-color-field>
      <s-color-field
        label="Background overlay"
        name="overlayColor"
        value="rgba(0, 0, 0, 0.5)"
        alpha
        details="Background color for modal overlays and dropdowns"
      ></s-color-field>
    </s-stack>
  </s-section>
</s-stack>
```

### Validate in real time

Provide immediate feedback on color format validity. This example demonstrates real-time validation that checks hex format as the user types.

## html

```html
<s-section>
  <s-stack gap="base" justifyContent="start">
    <s-text-field label="Theme name"></s-text-field>
    <s-color-field
      label="Brand color"
      name="Color"
      value="#invalid"
      error="Please enter a valid color format"
      required
    ></s-color-field>
  </s-stack>
</s-section>
```

***

## Best practices

* **Label by specific purpose:** Use labels that describe exactly what the color affects (**Button background color**, **Heading text color**, or **Border accent color** rather than generic **Color**).
* **Pre-populate when editing:** Always show the current color value when editing existing settings so merchants understand what they're changing from.

***

## Limitations

* The component always outputs values in hex format. While it accepts multiple input formats (hex, RGB, HSL), the `change` event emits values in hex: 6-digit (`#RRGGBB`) or 8-digit with alpha (`#RRGGBBAA`).

***


---

## Source: color-picker.md

# Color picker

The color picker component allows users to select colors from a visual color palette interface. Use color picker to provide an intuitive, visual way for users to choose colors for themes, branding, or design customization.

Color pickers support multiple color formats, predefined color swatches, and interactive selection to make color choice easy and accurate. For combined visual and text-based color input with validation, use [color field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/color-field).

#### Use cases

* **Brand customization:** Allow merchants to select brand colors for themes or templates.
* **Product attributes:** Capture color selections for product variants or attributes.
* **UI customization:** Enable color selection for custom UI elements or styling.
* **Visual configuration:** Select colors for charts, reports, or visual displays.

***

## Properties

Configure the following properties on the color picker component.

* **alpha**

  **boolean**

  **Default: false**

  **required**

  Whether to enable alpha (transparency) channel selection in the color picker, allowing users to choose semi-transparent colors.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

* **default​Value**

  **string**

  **required**

  The initial color value when the field first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts interacting, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **value**

  **string**

  **required**

  The currently selected color value. Accepts multiple input formats:

  * Hex: `#RGB`, `#RRGGBB`, `#RRGGBBAA` (3, 6, or 8 digits)
  * RGB/RGBA: `rgb(255, 0, 0)` or `rgb(255 0 0)` (comma or space-separated)
  * HSL/HSLA: `hsl(0, 100%, 50%)` or `hsl(0 100% 50%)`

  Returns an empty string if the value is invalid. The `change` event always emits values in hex format.

* **form​Reset​Callback**

  **() => void**

  **required**

  A callback that fires when the containing form is reset (using the form's `reset()` method or a reset button). When triggered, the component's `value` reverts to its `defaultValue`.

### Events

The color picker component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the color picker value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **input**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the user inputs data into the color picker.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Pick a color

Display the default color picker with hue and saturation controls.

## html

```html
<s-color-picker value="#FF0000"></s-color-picker>
```

### Enable alpha transparency

Allow users to select semi-transparent colors. This example displays a color picker with an alpha slider for adjusting opacity levels.

## html

```html
<s-box padding="large" border="base" borderRadius="base">
  <s-color-picker
    value="#FF0000FF"
    alpha
    name="color-with-alpha"
  ></s-color-picker>
</s-box>
```

***

## Best practices

* **Initialize with current values:** When editing existing colors, always set the picker's initial value to the current color. This shows merchants what they're changing from and maintains context.
* **Show preview of final result:** If possible, show how the selected color will look in its actual context (like previewing a button color on a button) alongside the picker.
* **Pair with color field for precision:** Use the component for visual selection combined with a [color field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/color-field) for precise hex input. This gives merchants both visual intuition and exact control.

***

## Limitations

* The 2D color gradient area requires mouse/touch interaction. Keyboard users can only navigate between major UI elements (hue slider, alpha slider) but can't make fine-grained color adjustments in the gradient itself.
* The picker operates in the HSL color space and outputs values in hex format. Colors from other color spaces (like CMYK or LAB) might not be precisely represented, and might shift during conversion.
* On touch devices, selecting precise colors in the gradient can be difficult due to finger size obscuring the selection point. The picker works best with mouse or stylus input for fine color selection.

***


---

## Source: date-field.md

# Date field

The date field component captures date input with a consistent interface for date selection and proper validation. Use it to collect date information in forms, scheduling interfaces, or data entry workflows.

The component supports manual text entry. For visual calendar-based selection, consider using [date picker](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/date-picker).

#### Use cases

* **Date selection:** Collect single dates for scheduling, deadlines, or effective dates.
* **Date ranges:** Pair two date fields for start and end dates in reporting or scheduling workflows.
* **Date restrictions:** Limit selectable dates to valid ranges or business days using `allow`, `disallow`, and `allowDays` props.
* **Scheduling workflows:** Set launch dates, promotion start dates, or deadline dates in configuration forms.

***

## Properties

Configure the following properties on the date field component.

* **allow**

  **string**

  **Default: ""**

  **required**

  Specifies which dates can be selected as a comma-separated list. An empty string (default) allows all dates.

  **Formats:**

  * `YYYY-MM-DD`: Single date
  * `YYYY-MM`: Whole month
  * `YYYY`: Whole year
  * `start--end`: Date range (inclusive, unbounded if start/end omitted)

  **Examples:**

  * `2024-02--2025`: February 2024 through end of 2025
  * `2024-05-09, 2024-05-11`: Only May 9th and 11th, 2024

* **disallow**

  **string**

  **Default: ""**

  **required**

  Specifies which dates can't be selected as a comma-separated list. These dates are excluded from those specified in `allow`. An empty string (default) has no effect.

  **Formats:**

  * `YYYY-MM-DD`: Single date
  * `YYYY-MM`: Whole month
  * `YYYY`: Whole year
  * `start--end`: Date range (inclusive, unbounded if start/end omitted)

  **Examples:**

  * `--2024-02`: All dates before February 2024
  * `2024-05-09, 2024-05-11`: May 9th and 11th, 2024

* **allow​Days**

  **string**

  **Default: ""**

  **required**

  Specifies which days of the week can be selected as a comma-separated list. Further restricts dates from `allow` and `disallow`. An empty string (default) has no effect.

  **Valid days**: `sunday`, `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`

  **Example:** `saturday, sunday` (only weekends)

* **disallow​Days**

  **string**

  **Default: ""**

  **required**

  Specifies which days of the week can't be selected as a comma-separated list. Excludes days from `allowDays` and intersects with `allow` and `disallow`. An empty string (default) has no effect.

  **Valid days**: `sunday`, `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`

  **Example:** `saturday, sunday` (no weekends)

* **view**

  **string**

  **required**

  The currently displayed month in `YYYY-MM` format. When changed, the `viewchange` callback is triggered. Defaults to `defaultView`.

* **default​View**

  **string**

  **required**

  The default month to display in `YYYY-MM` format. Used until the `view` callback is set by user interaction or programmatically. Defaults to the current month in the user's locale.

* **autocomplete**

  **DateAutocompleteField**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **Default: ""**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

* **value**

  **string**

  **Default: ""**

  **required**

  The currently selected date in `YYYY-MM-DD` format. An empty string means no date is selected.

### DateAutocompleteField

Represents autocomplete values that are valid for date input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for date-based inputs. Available values: - \`bday\` - Complete birthday date - \`bday-day\` - Day component of a birthday (1-31) - \`bday-month\` - Month component of a birthday (1-12) - \`bday-year\` - Year component of a birthday (1990) - \`cc-expiry\` - Complete credit card expiration date - \`cc-expiry-month\` - Month component of a credit card expiration date (1-12) - \`cc-expiry-year\` - Year component of a credit card expiration date (2025)

```ts
'bday-day' | 'bday-month' | 'bday-year' | 'bday' | 'cc-expiry-month' | 'cc-expiry-year' | 'cc-expiry'
```

### Events

The date field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the date field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the date field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the date field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the date field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

* **invalid**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the date field value is invalid.

  Learn more about the [invalid event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/invalid_event).

* **viewchange**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the calendar view changes (such as when navigating between months).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic date field

Add a date field to let merchants select a date using a built-in calendar picker. This example shows a basic date field with a default view and pre-selected value.

## html

```html
<s-date-field defaultView="2025-09" defaultValue="2025-09-01"></s-date-field>
```

### Collect a date with a label and placeholder

Collect a date from merchants with a labeled input and placeholder text. This example shows a date field configured with a label, name, and placeholder.

## html

```html
<s-date-field
  label="Order date"
  name="orderDate"
  placeholder="Select date"
></s-date-field>
```

### Pre-populate with an existing date

Pre-populate a date field so merchants can review or edit a provided date. This example shows a date field with a value already set.

## html

```html
<s-date-field
  label="Shipping date"
  name="shippingDate"
  value="2024-03-15"
></s-date-field>
```

### Restrict selectable days of the week

Restrict which days of the week merchants can select, such as excluding weekends. This example shows a date field that only allows weekday selections.

## html

```html
<s-date-field
  label="Delivery date"
  name="deliveryDate"
  disallowDays="[0, 6]"
  details="Delivery available Monday through Friday only"
></s-date-field>
```

### Allow only specific dates

Limit selection to a specific set of dates, such as available appointment slots. This example shows a date field that only allows dates from a predefined list.

## html

```html
<s-date-field
  label="Available appointment dates"
  name="appointmentDate"
  allow='["2024-03-20", "2024-03-22", "2024-03-25", "2024-03-27"]'
  details="Select from available time slots"
></s-date-field>
```

### Show a validation error

Display an error message when a required date is missing or an invalid date is entered. This example shows a date field with a static error and the required attribute.

## html

```html
<s-date-field
  label="Event date"
  name="eventDate"
  required
  error="Select a valid event date"
></s-date-field>
```

### Disable or make a date field read-only

Prevent editing by making a date field read-only or fully disabled. This example shows a read-only field for viewing a creation date and a disabled field for an archived date.

## html

```html
<s-stack gap="base">
  <s-date-field
    label="Creation date"
    name="createdDate"
    value="2024-01-01"
    readOnly
  ></s-date-field>


  <s-date-field
    label="Archived date"
    name="archivedDate"
    value="2024-02-15"
    disabled
  ></s-date-field>
</s-stack>
```

### Use date fields in a form

Combine date fields with other form elements like text fields and buttons. This example shows a complete order form with a required date, a weekday-restricted delivery date, and a submit button.

## html

```html
<form>
  <s-stack gap="base">
    <s-text-field
      label="Customer name"
      name="customerName"
      required
    ></s-text-field>


    <s-date-field
      label="Order date"
      name="orderDate"
      value="2024-03-15"
      required
    ></s-date-field>


    <s-date-field
      label="Requested delivery date"
      name="deliveryDate"
      disallowDays="[0, 6]"
      details="Weekdays only"
    ></s-date-field>


    <s-button type="submit" variant="primary">Process order</s-button>
  </s-stack>
</form>
```

### Select a date range with two fields

Pair two date fields to let merchants define a start and end date for a range. This example shows side-by-side date fields for selecting a report period.

## html

```html
<s-stack gap="base">
  <s-heading>Sales report period</s-heading>


  <s-stack direction="inline" gap="base">
    <s-date-field
      label="Start date"
      name="startDate"
      id="report-start"
    ></s-date-field>


    <s-date-field
      label="End date"
      name="endDate"
      id="report-end"
    ></s-date-field>
  </s-stack>


  <s-button variant="primary">Generate report</s-button>
</s-stack>
```

### Validate a date field dynamically

Validate a date field in real time and update the error message as the merchant interacts. This example shows a required date field that clears its error once a valid date is selected.

## html

```html
<s-date-field
  label="Event date"
  name="eventDate"
  required
  error="Select a valid event date"
></s-date-field>
```

***

## Best practices

* **Use smart defaults:** Pre-populate fields with sensible dates when editing existing data or suggesting common selections.
* **Restrict dates appropriately:** Use the `allow` and `disallow` properties to restrict selectable dates for your use case (like only future dates for scheduling or only weekdays for business operations).
* **Explain date constraints:** Use the `details` property to clarify requirements like "Select a date within the next 30 days" or "Must be a future date."
* **Write actionable error messages:** Provide clear validation messages for invalid dates that help merchants correct their input.

***


---

## Source: date-picker.md

# Date picker

The date picker component allows merchants to select dates using a calendar interface. Use it when merchants benefit from seeing dates in context of the full month, such as selecting dates relative to today or needing weekday context.

The component supports single dates, multiple dates, and date ranges. For text date entry, use [date field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/date-field).

#### Use cases

* **Visual date selection:** Provide calendar-based date selection with visual context.
* **Quick date navigation:** Enable fast navigation between months and years.
* **Date validation:** Enforce date constraints like minimum/maximum dates or disabled dates.
* **User-friendly input:** Offer intuitive date selection without requiring manual formatting.

***

## Date​Picker

Configure the following properties on the date picker component.

* **default​View**

  **string**

  **required**

  The default month to display in `YYYY-MM` format. Used until the `view` callback is set by user interaction or programmatically. Defaults to the current month in the user's locale.

* **view**

  **string**

  **required**

  The currently displayed month in `YYYY-MM` format. When changed, the `viewchange` callback is triggered. Defaults to `defaultView`.

* **allow**

  **string**

  **Default: ""**

  **required**

  Specifies which dates can be selected as a comma-separated list. An empty string (default) allows all dates.

  **Formats:**

  * `YYYY-MM-DD`: Single date
  * `YYYY-MM`: Whole month
  * `YYYY`: Whole year
  * `start--end`: Date range (inclusive, unbounded if start/end omitted)

  **Examples:**

  * `2024-02--2025`: February 2024 through end of 2025
  * `2024-05-09, 2024-05-11`: Only May 9th and 11th, 2024

* **disallow**

  **string**

  **Default: ""**

  **required**

  Specifies which dates can't be selected as a comma-separated list. These dates are excluded from those specified in `allow`. An empty string (default) has no effect.

  **Formats:**

  * `YYYY-MM-DD`: Single date
  * `YYYY-MM`: Whole month
  * `YYYY`: Whole year
  * `start--end`: Date range (inclusive, unbounded if start/end omitted)

  **Examples:**

  * `--2024-02`: All dates before February 2024
  * `2024-05-09, 2024-05-11`: May 9th and 11th, 2024

* **allow​Days**

  **string**

  **Default: ""**

  **required**

  Specifies which days of the week can be selected as a comma-separated list. Further restricts dates from `allow` and `disallow`. An empty string (default) has no effect.

  **Valid days**: `sunday`, `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`

  **Example:** `saturday, sunday` (only weekends)

* **disallow​Days**

  **string**

  **Default: ""**

  **required**

  Specifies which days of the week can't be selected as a comma-separated list. Excludes days from `allowDays` and intersects with `allow` and `disallow`. An empty string (default) has no effect.

  **Valid days**: `sunday`, `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`

  **Example:** `saturday, sunday` (no weekends)

* **type**

  **"single" | "range"**

  **Default: "single"**

  **required**

  The type of date selection allowed.

  * `single`: Select a single date
  * `range`: Select a date range

* **default​Value**

  **string**

  **Default: ""**

  **required**

  The initially selected date(s) when the component first renders. An empty string means no date is initially selected.

  * Single date in `YYYY-MM-DD` format when `type` is set to `"single"`
  * Date range in `YYYY-MM-DD--YYYY-MM-DD` format (inclusive) when `type` is set to `"range"`

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

* **value**

  **string**

  **Default: ""**

  **required**

  The currently selected date(s). An empty string means no date is selected.

  * Single date in `YYYY-MM-DD` format when `type` is set to `"single"`
  * Date range in `YYYY-MM-DD--YYYY-MM-DD` format (inclusive) when `type` is set to `"range"`

### Events

The date picker component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the date picker loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the date picker value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the date picker receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the user inputs data into the date picker.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

* **viewchange**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the calendar view changes, such as when navigating between months.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a date range picker

Add a calendar picker for selecting a date or date range. This example shows a range-type date picker with a pre-selected date range and a specific month view.

## html

```html
<s-date-picker
  view="2025-05"
  type="range"
  value="2025-05-28--2025-05-31"
></s-date-picker>
```

### Select a single date

Configure the picker for single date selection when merchants need to choose one specific date. This example shows a single-type date picker with a pre-selected date and month view.

## html

```html
<s-date-picker
  type="single"
  name="delivery-date"
  value="2024-01-15"
  view="2024-01"
></s-date-picker>
```

### Restrict selectable dates to a range

Restrict which dates merchants can select by defining an allowed range. This example shows a date picker that blocks past dates and limits selection to a specific month.

## html

```html
<!-- Disable past dates and far future dates -->
<s-date-picker
  type="single"
  name="appointment-date"
  disallow="past"
  allow="2024-06-01--2024-06-31"
  view="2024-06"
></s-date-picker>
```

### Capture date selections with on​Change

Capture the selected date when the merchant makes a change so you can update your app state. This example shows a range picker inside a form with an `onChange` handler that stores the selected value.

## html

```html
<form>
  <s-text-field
    label="Order number"
    placeholder="Search orders..."
  ></s-text-field>
  <s-date-picker
    type="range"
    name="order-date-range"
    value="2024-01-01--2024-01-31"
    view="2024-01"
  ></s-date-picker>
  <s-button type="submit">Apply filters</s-button>
</form>
```

### Add quick preset date range buttons

Add preset buttons so merchants can quickly select common date ranges like "Last 7 days" or "This month." This example shows a range picker with quick-selection buttons that programmatically update the selected value.

## html

```html
<!-- Quick date selection with onChange callback -->
<s-stack gap="base">
  <s-button-group>
    <s-button slot="secondary-actions" id="last-7-days">Last 7 days</s-button>
    <s-button slot="secondary-actions" id="last-30-days">Last 30 days</s-button>
    <s-button slot="secondary-actions" id="this-month">This month</s-button>
  </s-button-group>
  <s-date-picker
    type="range"
    name="analytics-period"
    id="analytics-picker"
    value="2025-01-01--2025-01-31"
    view="2025-01"
    onChange="console.log('Date range changed:', event.currentTarget.value)"
  ></s-date-picker>
  <s-text id="selected-range">
    Selected range: 2025-01-01--2025-01-31
  </s-text>
</s-stack>


<script>
  const picker = document.getElementById('analytics-picker');
  const display = document.getElementById('selected-range');


  // Handle picker changes
  picker.addEventListener('change', (event) => {
    display.textContent = `Selected range: ${event.currentTarget.value}`;
  });


  // Quick selection buttons
  document.getElementById('last-7-days').addEventListener('click', () => {
    picker.value = '2025-01-07--2025-01-13';
    display.textContent = 'Selected range: 2025-01-07--2025-01-13';
  });


  document.getElementById('last-30-days').addEventListener('click', () => {
    picker.value = '2024-12-14--2025-01-13';
    display.textContent = 'Selected range: 2024-12-14--2025-01-13';
  });


  document.getElementById('this-month').addEventListener('click', () => {
    picker.value = '2025-01-01--2025-01-31';
    display.textContent = 'Selected range: 2025-01-01--2025-01-31';
  });
</script>
```

***

## Best practices

* **Use smart defaults:** Pre-populate the picker with sensible dates to speed up the selection process.
* **Provide quick selections:** Offer preset date options for common selections (like **Today**, **Last 7 days**, or **This month**) to improve usability.
* **Use date ranges when appropriate:** Enable range selection mode when merchants need to select start and end dates for reports, analytics, or time-based filters.
* **Restrict dates appropriately:** Use the `allow` and `disallow` properties to prevent selection of invalid dates for your specific use case.
* **Provide adequate space:** Ensure sufficient spacing around the picker to avoid interfering with on-screen keyboards or other interactive elements.
* **Consider alternatives for distant dates:** Navigating month-by-month becomes impractical for dates more than a few years away. For dates outside a 5-10 year range, consider providing date presets or manual year input.

***


---

## Source: divider.md

# Divider

The divider component creates clear visual separation between elements in the interface. Use divider to separate distinct content groups in forms, settings panels, lists, or page sections, helping users scan and understand content organization.

Dividers support both horizontal and vertical orientations, along with different visual strengths for varying levels of emphasis. For more structured content grouping with headings, use [section](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/section).

#### Use cases

* **Section separation:** Separate distinct sections in forms or settings panels.
* **Visual breaks:** Create visual breaks between groups of related content.
* **Content organization:** Improve readability by dividing long forms into digestible sections.
* **Hierarchy:** Establish clear hierarchy in complex interfaces with multiple content groups.

***

## Properties

Configure the following properties on the divider component.

* **direction**

  **"inline" | "block"**

  **Default: 'inline'**

  **required**

  The orientation of the divider line, using [logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values).

  * `inline`: Horizontal divider for separating vertically stacked content
  * `block`: Vertical divider for separating horizontally arranged content

* **color**

  **"base" | "strong"**

  **Default: 'base'**

  **required**

  The visual prominence of the divider line.

  * `base`: Standard divider for most separations (default)
  * `strong`: More prominent divider for major section breaks

***

## Examples

### Add a horizontal divider

Create a horizontal divider to visually separate content sections. This example shows the default divider with base color and inline direction.

## html

```html
<s-divider></s-divider>
```

### Increase visual emphasis with a strong divider

Use the `color` property to display a more prominent divider that marks a major section break. This example shows a strong-colored divider for increased visual emphasis.

## html

```html
<s-divider color="strong"></s-divider>
```

### Create a vertical divider between inline items

Use the `direction` property to create a vertical divider between horizontally arranged items. This example shows a vertical divider separating text items in an inline stack.

## html

```html
<s-stack direction="inline" gap="base">
  <s-text>Item 1</s-text>
  <s-divider direction="block"></s-divider>
  <s-text>Item 2</s-text>
</s-stack>
```

### Separate form sections with a divider

Place a divider between groups of form fields to visually distinguish related sections. This example shows a divider separating store details from contact information fields.

## html

```html
<s-stack gap="base">
  <s-text-field label="Store name"></s-text-field>
  <s-text-field label="Description"></s-text-field>
  <s-divider></s-divider>
  <s-text-field label="Email address"></s-text-field>
  <s-text-field label="Phone number"></s-text-field>
</s-stack>
```

***

## Best practices

* **Use for truly distinct boundaries:** Dividers work best when separating fundamentally different content sections. Overusing dividers creates visual clutter and makes interfaces feel fragmented. Consider whether whitespace alone could achieve the same grouping.
* **Match visual weight to hierarchy:** The divider's prominence should reflect the importance of the separation. Major section breaks can support stronger visual dividers, while minor groupings need subtler separation or just whitespace.
* **Align with layout direction:** The divider's orientation should match your content flow. A horizontal divider between vertically stacked items or a vertical divider between horizontally arranged items creates clear, predictable separation.
* **Prefer whitespace for subtle grouping:** Whitespace often provides cleaner visual grouping than dividers. Before adding a divider, try using spacing properties on your layout components. Dividers should enhance clarity, not replace thoughtful spacing.

***


---

## Source: drop-zone.md

# Drop zone

The drop zone component lets users upload files through drag-and-drop or by clicking to browse. Use for file uploads such as images, documents, or CSV imports.

The component provides visual feedback during drag operations and supports file type validation through the `accept` property. Rejected files trigger the `droprejected` event for custom error handling.

#### Use cases

* **File uploads:** Enable drag-and-drop file uploading for product images, documents, or media assets.
* **Bulk imports:** Allow merchants to upload CSV or spreadsheet files for bulk data imports.
* **Media management:** Provide an intuitive interface for uploading and managing media files with type validation.
* **Document collection:** Collect documents like invoices, certificates, or compliance files with file type restrictions.

***

## Properties

Configure the following properties on the drop zone component.

* **accept**

  **string**

  **Default: ''**

  **required**

  A string representing the types of files that are accepted by the drop zone. This string is a comma-separated list of unique file type specifiers which can be one of the following:

  * A file extension starting with a period (".") character (e.g. .jpg, .pdf, .doc)
  * A valid MIME type string with no extensions

  If omitted, all file types are accepted.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or contents of the item. When set, it will be announced to buyers using assistive technologies and will provide them with more context.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **multiple**

  **boolean**

  **Default: false**

  **required**

  Whether multiple files can be selected or dropped at once.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **value**

  **string**

  **Default: ''**

  **required**

  This sets the input value for a file type, which cannot be set programatically, so it can only be reset.

* **files**

  **File\[]**

  **Default: \[]**

  **required**

  An array of File objects representing the files currently selected by the user.

  This property is read-only and cannot be directly modified. To clear the selected files, set the `value` prop to an empty string or null.

### Events

The drop zone component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener\<typeof tagName>**

  **required**

  A callback fired when the drop zone value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **droprejected**

  **CallbackEventListener\<typeof tagName>**

  **required**

  A callback fired when a dropped file is rejected due to file type or size restrictions.

* **input**

  **CallbackEventListener\<typeof tagName>**

  **required**

  A callback fired when the user inputs data into the drop zone.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Accept file uploads

Let users upload files by dragging or clicking to browse. This example creates a basic upload area with default prompts.

## html

```html
<s-drop-zone
  label="Upload"
  accessibilityLabel="Upload image of type jpg, png, or gif"
  accept=".jpg,.png,.gif"
  multiple
  onInput="console.log('onInput', event.currentTarget?.value)"
  onChange="console.log('onChange', event.currentTarget?.value)"
  onDropRejected="console.log('onDropRejected', event.currentTarget?.value)"
></s-drop-zone>
```

### Allow multiple file uploads

Accept multiple files in a single interaction. This example uses the `multiple` attribute with a custom label.

## html

```html
<s-drop-zone label="Drop files to upload" multiple></s-drop-zone>
```

### Upload images

Preview uploaded images before submission. This example generates thumbnails after file selection.

## html

```html
<s-drop-zone accept="image/*" label="Upload images" multiple></s-drop-zone>
```

### Require file upload

Ensure files are provided before form submission. This example enforces validation using the `required` attribute.

## html

```html
<s-drop-zone name="file" required label="Upload file"></s-drop-zone>
```

### Disable uploads during processing

Block uploads while files are being processed. This example demonstrates the `disabled` state during an active upload.

## html

```html
<s-drop-zone label="Upload not available" disabled></s-drop-zone>
```

### Restrict file types

Accept only specific file formats. This example restricts uploads to PDF and DOC files using the `accept` property.

## html

```html
<s-drop-zone
  accept=".pdf,.doc,.docx"
  label="Upload documents"
  multiple
></s-drop-zone>
```

### Show upload errors

Communicate why an upload failed. This example displays error messaging when files are rejected.

## html

```html
<s-drop-zone
  label="Upload file"
  error="File size must be less than 5mb"
></s-drop-zone>
```

### Configure accessibility labels

Support screen reader users with clear labels. This example configures custom accessibility announcements.

## html

```html
<s-drop-zone
  label="Upload files"
  accessibilityLabel="Upload files using drag and drop or file selector"
  labelAccessibilityVisibility="exclusive"
  multiple
></s-drop-zone>
```

### Upload with validation

Handle the complete upload lifecycle with validation and feedback. This example combines type and size validation, error states, and disabled state during processing.

## html

```html
<s-drop-zone 
  id="upload" 
  label="Product images" 
  accept="image/*" 
  multiple
></s-drop-zone>


<script>
  const dropzone = document.getElementById('upload');


  dropzone.addEventListener('change', async (e) => {
    const files = e.currentTarget.files;


    // Validate size (5MB max per file)
    const maxSize = 5 * 1024 * 1024;
    if (files.some(f => f.size > maxSize)) {
      dropzone.error = 'Files must be under 5MB';
      return;
    }
    dropzone.error = '';


    // Disable during upload
    dropzone.disabled = true;


    const formData = new FormData();
    files.forEach(f => formData.append('images[]', f));


    try {
      await fetch('/api/upload', { method: 'POST', body: formData });
      dropzone.value = ''; // Clear for next upload
      // Show success feedback
    } catch (error) {
      dropzone.error = 'Upload failed. Please try again.';
    } finally {
      dropzone.disabled = false;
    }
  });


  dropzone.addEventListener('droprejected', () => {
    dropzone.error = 'Only image files are accepted';
  });
</script>
```

***

## Best practices

* Set clear file type and size restrictions using the `accept` property.
* Use the `droprejected` event to display meaningful error messages when uploads fail validation.
* Consider using `disabled` to prevent uploads during processing.

***

## Limitations

* File size validation must be handled in your event handler; the component only validates file types.
* The `change` event provides the file list but does not automatically upload files.
* Multiple file selection requires the `multiple` attribute to be set.

***


---

## Source: email-field.md

# Email field

The email field component captures email address input. Use it to collect email information in forms, customer profiles, or contact workflows.

Email field doesn't perform automatic email validation. Implement your own validation logic, and use the `error` property to display validation results. For general text input, use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field).

#### Use cases

* **Contact information:** Collect merchant or customer email addresses for notifications.
* **User management:** Capture email addresses when adding team members or collaborators.
* **Communication settings:** Configure email preferences for order updates or shipping notifications.
* **Form validation:** Provide email-specific validation with appropriate keyboard on mobile.

***

## Properties

Configure the following properties on the email field component.

* **autocomplete**

  **"on" | "off" | EmailAutocompleteField | \`section-${string} email\` | \`section-${string} home email\` | \`section-${string} mobile email\` | \`section-${string} fax email\` | \`section-${string} pager email\` | "shipping email" | "shipping home email" | "shipping mobile email" | ... 16 more ... | \`section-${string} billing p...**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **value**

  **string**

  **required**

  The current email address value in the field. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input. The field validates this value as an email address format when the user finishes editing.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### EmailAutocompleteField

Represents autocomplete values that are valid for email input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for email inputs. Available values: - \`email\` - Primary email address - \`home email\` - Home email address - \`mobile email\` - Mobile device email address - \`fax email\` - Fax machine email address - \`pager email\` - Pager device email address

```ts
'email' | 'home email' | 'mobile email' | 'fax email' | 'pager email'
```

### Events

The email field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the email field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the email field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the email field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the email field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic email field

Collect an email address from merchants with a labeled input and helper text. This example shows a basic email field with a placeholder and details text.

## html

```html
<s-email-field
  label="Email"
  placeholder="bernadette.lapresse@jadedpixel.com"
  details="Used for sending notifications"
></s-email-field>
```

### Show an error with help text

Display an error message and help text to guide merchants toward entering a valid email. This example shows a required email field with both a details hint and an error message.

## html

```html
<s-stack gap="base">
  <s-email-field
    label="Contact email"
    details="We'll send your order confirmation here"
    error="Please enter a valid email address"
    required
  ></s-email-field>
</s-stack>
```

### Make an email field read-only

Display an existing email address that merchants can see but not edit. This example shows a read-only email field with a pre-filled value.

## html

```html
<s-stack gap="base">
  <s-email-field
    label="Account email"
    value="user@example.com"
    readOnly
  ></s-email-field>
</s-stack>
```

### Disable an email field

Disable an email field to prevent all interaction while keeping the value visible. This example shows a disabled field with a pre-filled email address.

## html

```html
<s-email-field
  label="Account email"
  value="admin@example.com"
  disabled
></s-email-field>
```

### Set character length constraints

Set minimum and maximum character lengths to add validation beyond the standard email format check. This example shows a required email field with minLength and maxLength constraints.

## html

```html
<s-stack gap="base">
  <s-email-field
    label="Business email"
    minLength="5"
    maxLength="100"
    required
  ></s-email-field>
</s-stack>
```

***

## Best practices

* **Write descriptive labels:** Use specific labels like **Customer Email**, **Receipt Email Address**, or **Order Notification Email** rather than generic **Email** or **Email Address**.
* **Provide context in details:** Use `details` for additional context like "Required for digital receipts" or "We'll send order updates to this address."
* **Show format examples in placeholders:** Use placeholders like **<you@example.com>** or **<support@yourstore.com>** to demonstrate expected format, but don't repeat the label text.
* **Write actionable error messages:** Provide clear validation messages like "Please enter a valid email address" or "Email must include @ symbol" that help merchants correct their input.

***

## Limitations

* Email addresses can't exceed 254 characters total per RFC 5321. Setting `maxLength` higher than 254 allows values that will fail during email delivery.
* Different browsers implement email validation differently. Always validate email format server-side for critical functionality.

***


---

## Source: grid.md

# Grid

The grid component organizes content in a matrix of rows and columns to create responsive page layouts. Use grid to build complex, multi-column layouts that adapt to different screen sizes and maintain consistent alignment.

Grid follows the CSS grid layout pattern and supports flexible column configurations, gap spacing, and alignment properties for precise layout control. For simpler linear layouts (horizontal or vertical), use [stack](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack).

#### Use cases

* **Grid layouts:** Create responsive grid layouts with configurable columns.
* **Card arrangements:** Arrange cards or content in grid patterns.
* **Responsive design:** Build layouts that adapt column counts based on screen size.
* **Equal spacing:** Maintain equal spacing between grid items.

***

## Properties

Configure the following properties on the grid component.

* **grid​Template​Columns**

  **string**

  **Default: 'none'**

  **required**

  The columns in the grid and their sizes.

  Accepts:

  * [Track sizing values](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout#fixed_and_flexible_track_sizes), such as `1fr auto`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported track sizing values as a query value

* **grid​Template​Rows**

  **string**

  **Default: 'none'**

  **required**

  The rows in the grid and their sizes.

  Accepts:

  * [Track sizing values](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout#fixed_and_flexible_track_sizes), such as `1fr auto`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported track sizing values as a query value

* **justify​Items**

  **"" | JustifyItemsKeyword**

  **Default: '' - meaning no override**

  **required**

  Aligns the grid items along the inline axis.

* **align​Items**

  **"" | AlignItemsKeyword**

  **Default: '' - meaning no override**

  **required**

  Aligns the grid items along the block axis.

* **place​Items**

  **AlignItemsKeyword | "normal normal" | "normal stretch" | "normal baseline" | "normal first baseline" | "normal last baseline" | "normal start" | "normal end" | ... 188 more ... | "safe center safe center"**

  **Default: 'normal normal'**

  **required**

  A shorthand property for `justify-items` and `align-items`.

* **justify​Content**

  **"" | JustifyContentKeyword**

  **Default: '' - meaning no override**

  **required**

  Aligns the grid along the inline axis. This overrides the inline value of `placeContent`.

* **align​Content**

  **"" | AlignContentKeyword**

  **Default: '' - meaning no override**

  **required**

  Aligns the grid along the block axis. This overrides the block value of `placeContent`.

* **place​Content**

  **"normal normal" | "normal stretch" | "normal start" | "normal end" | "normal center" | "normal unsafe start" | "normal unsafe end" | "normal unsafe center" | "normal safe start" | ... 229 more ... | "space-evenly space-evenly"**

  **Default: 'normal normal'**

  **required**

  A shorthand property for `justify-content` and `align-content`.

* **gap**

  **MaybeResponsive\<MaybeTwoValuesShorthandProperty\<SpacingKeyword>>**

  **Default: 'none'**

  **required**

  Adjusts spacing between elements.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value applied to both axes, such as `large-100`
  * A pair of values, such as `large-100 large-500`, to set the inline and block axes respectively
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **row​Gap**

  **MaybeResponsive<"" | SpacingKeyword>**

  **Default: '' - meaning no override**

  **required**

  s spacing between elements in the block axis. This overrides the row value of `gap`.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value, such as `large-100`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **column​Gap**

  **MaybeResponsive<"" | SpacingKeyword>**

  **Default: '' - meaning no override**

  **required**

  Adjusts spacing between elements in the inline axis. This overrides the column value of `gap`.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value, such as `large-100`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **accessibility​Role**

  **AccessibilityRole**

  **Default: 'generic'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

* **background**

  **BackgroundColorKeyword**

  **Default: 'transparent'**

  **required**

  The background color of the component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about [block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum height in horizontal writing modes, or minimum width in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum height in horizontal writing modes, or maximum width in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The width in horizontal writing modes, or height in vertical writing modes. Use this for flow-relative sizing that adapts to text direction. Learn more about [inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum width in horizontal writing modes, or minimum height in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum width in horizontal writing modes, or maximum height in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

* **overflow**

  **"visible" | "hidden"**

  **Default: 'visible'**

  **required**

  The overflow behavior of the element.

  * `visible`: the content that extends beyond the element’s container is visible.
  * `hidden`: clips the content when it is larger than the element’s container. The element will not be scrollable and the users will not be able to access the clipped content by dragging or using a scroll wheel on a mouse.

* **padding**

  **MaybeResponsive\<MaybeAllValuesShorthandProperty\<PaddingKeyword>>**

  **Default: 'none'**

  **required**

  The padding applied to all edges of the component.

  Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) using flow-relative values:

  * 1 value applies to all sides
  * 2 values apply to block (top/bottom) and inline (left/right)
  * 3 values apply to block-start (top), inline (left/right), and block-end (bottom)
  * 4 values apply to block-start (top), inline-end (right), block-end (bottom), and inline-start (left)

  **Examples:** `base`, `large none`, `base large-100 base small`

  Use `auto` to inherit padding from the nearest container with removed padding. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The block-direction padding (top and bottom in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for block-start and block-end.

  **Example:** `large none` applies `large` to the top and `none` to the bottom.

  Overrides the block value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-start padding (top in horizontal writing modes).

  Overrides the block-start value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-end padding (bottom in horizontal writing modes).

  Overrides the block-end value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The inline-direction padding (left and right in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for inline-start and inline-end.

  **Example:** `large none` applies `large` to the left and `none` to the right.

  Overrides the inline value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-start padding (left in LTR writing modes, right in RTL).

  Overrides the inline-start value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-end padding (right in LTR writing modes, left in RTL).

  Overrides the inline-end value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **border**

  **BorderShorthand**

  **Default: 'none' - equivalent to \`none base auto\`.**

  **required**

  A border applied using shorthand syntax to specify width, color, and style in a single property.

* **border​Width**

  **"" | MaybeAllValuesShorthandProperty<"small" | "small-100" | "base" | "large" | "large-100" | "none">**

  **Default: '' - meaning no override**

  **required**

  The thickness of the border on all sides. When set, this overrides the width value specified in the `border` property.

* **border​Style**

  **"" | MaybeAllValuesShorthandProperty\<BoxBorderStyles>**

  **Default: '' - meaning no override**

  **required**

  The visual style of the border on all sides, such as solid, dashed, or dotted. When set, this overrides the style value specified in the `border` property.

* **border​Color**

  **"" | ColorKeyword**

  **Default: '' - meaning no override**

  **required**

  The color of the border using the design system's color scale. When set, this overrides the color value specified in the `border` property.

* **border​Radius**

  **MaybeAllValuesShorthandProperty\<BoxBorderRadii>**

  **Default: 'none'**

  **required**

  The roundedness of the element's corners using the design system's radius scale.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **display**

  **MaybeResponsive<"auto" | "none">**

  **Default: 'auto'**

  **required**

  The outer [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) type of the component. The outer type sets a component's participation in [flow layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flow_layout).

  * `auto` the component's initial value. The actual value depends on the component and context.
  * `none` hides the component from display and removes it from the accessibility tree, making it invisible to screen readers.

### JustifyItemsKeyword

Justify items defines the default justify-self for all items of the box, giving them all a default way of justifying each box along the appropriate axis. Learn more about the \[justify-items property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items).

```ts
'normal' | 'stretch' | BaselinePosition | OverflowPosition | ContentPosition
```

### BaselinePosition

Represents baseline alignment positions used to align items relative to their baselines. - \`baseline\`: Aligns to the baseline of the parent. - \`first baseline\`: Aligns to the first baseline of the parent. - \`last baseline\`: Aligns to the last baseline of the parent.

```ts
'baseline' | 'first baseline' | 'last baseline'
```

### OverflowPosition

Represents content positioning with overflow behavior control. Use \`safe\` to prevent content from becoming inaccessible when it overflows, or \`unsafe\` to allow overflow regardless of accessibility.

```ts
`unsafe ${ContentPosition}` | `safe ${ContentPosition}`
```

### ContentPosition

Defines the position of content along an axis. - \`center\`: Centers the content. - \`start\`: Aligns content to the start. - \`end\`: Aligns content to the end.

```ts
'center' | 'start' | 'end'
```

### AlignItemsKeyword

Align items sets the align-self value on all direct children as a group. Learn more about the \[align-items property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/align-items).

```ts
'normal' | 'stretch' | BaselinePosition | OverflowPosition | ContentPosition
```

### JustifyContentKeyword

Justify content defines how the browser distributes space between and around content items along the main-axis of a flex container, and the inline axis of a grid container. Learn more about the \[justify-content property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content).

```ts
'normal' | ContentDistribution | OverflowPosition | ContentPosition
```

### ContentDistribution

Defines how space is distributed between and around content items in flex and grid layouts. - \`space-between\`: Distributes items evenly with the first item at the start and last at the end. - \`space-around\`: Distributes items evenly with equal space around each item. - \`space-evenly\`: Distributes items evenly with equal space between them. - \`stretch\`: Stretches items to fill the container.

```ts
'space-between' | 'space-around' | 'space-evenly' | 'stretch'
```

### AlignContentKeyword

Align content sets the distribution of space between and around content items along a flexbox's cross axis, or a grid or block-level element's block axis. Learn more about the \[align-content property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/align-content).

```ts
'normal' | BaselinePosition | ContentDistribution | OverflowPosition | ContentPosition
```

### MaybeResponsive

Makes a property responsive by allowing it to be set conditionally based on container query conditions. The value can be either a base value or a container query string. - \`T\`: Base value that applies in all conditions. - \`@container${string}\`: Container query string for conditional responsive styling based on container size.

```ts
T | `@container${string}`
```

### MaybeTwoValuesShorthandProperty

Represents CSS shorthand properties that accept one or two values. Supports specifying the same value for both dimensions or different values. - \`T\`: Single value that applies to both dimensions. - \`${T} ${T}\`: Two values for block axis (vertical) and inline axis (horizontal).

```ts
T | `${T} ${T}`
```

### SpacingKeyword

Defines the spacing size between elements, using the standard size scale or \`none\` for no spacing.

```ts
SizeKeyword | 'none'
```

### SizeKeyword

Defines component sizes using a consistent scale from extra small to extra large. - \`small-500\` through \`small-100\`: Extra small to small sizes, progressively increasing. - \`small\`: Standard small size. - \`base\`: Default medium size that works well in most contexts. - \`large\`: Standard large size. - \`large-100\` through \`large-500\`: Large to extra large sizes, progressively increasing.

```ts
'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500'
```

### AccessibilityRole

Defines the semantic role of a component for assistive technologies like screen readers. Accessibility roles help users with disabilities understand the purpose and structure of content. These roles map to HTML elements and ARIA roles, providing semantic meaning beyond visual presentation. Use these roles to: - Improve navigation for screen reader users - Provide semantic structure to your UI - Ensure proper interpretation by assistive technologies Learn more about \[ARIA roles]\(https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) in the MDN web docs. - \`main\`: Indicates the primary content area of the page. - \`header\`: Marks a component as a header containing introductory content or navigation. - \`footer\`: Designates content containing information like copyright, navigation links, or privacy statements. - \`section\`: Defines a generic thematic grouping of content that should have a heading or accessible label. - \`aside\`: Marks supporting content that relates to but is separate from the main content. - \`navigation\`: Identifies major groups of navigation links for moving around the site or page. - \`ordered-list\`: Represents a list where the order of items is meaningful. - \`list-item\`: Identifies an individual item within a list. - \`list-item-separator\`: Acts as a visual and semantic divider between items in a list. - \`unordered-list\`: Represents a list where the order of items is not meaningful. - \`separator\`: Creates a divider that separates and distinguishes sections of content. - \`status\`: Defines a live region for advisory information that is not urgent enough to be an alert. - \`alert\`: Marks important, time-sensitive information that requires the user's immediate attention. - \`generic\`: Creates a semantically neutral container element with no inherent meaning. - \`presentation\`: Removes semantic meaning from an element while preserving its visual appearance. - \`none\`: Synonym for \`presentation\`, removes semantic meaning while keeping visual styling.

```ts
'main' | 'header' | 'footer' | 'section' | 'aside' | 'navigation' | 'ordered-list' | 'list-item' | 'list-item-separator' | 'unordered-list' | 'separator' | 'status' | 'alert' | 'generic' | 'presentation' | 'none'
```

### BackgroundColorKeyword

Defines the background color intensity or emphasis level for UI elements. - \`transparent\`: No background, allowing the underlying surface to show through. - \`ColorKeyword\`: Applies color intensity levels (subdued, base, strong) to create spatial emphasis and containment.

```ts
'transparent' | ColorKeyword
```

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### SizeUnitsOrAuto

Represents size values that can also be set to \`auto\` for automatic sizing. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`auto\`: Automatically sizes based on content and layout constraints.

```ts
SizeUnits | 'auto'
```

### SizeUnits

Represents size values in pixels, percentages, or zero. - \`${number}px\`: Absolute size in pixels for fixed dimensions (such as \`100px\`, \`24px\`). - \`${number}%\`: Relative size as a percentage of the parent container (such as \`50%\`, \`100%\`). - \`0\`: Zero size, equivalent to no dimension.

```ts
`${number}px` | `${number}%` | `0`
```

### SizeUnitsOrNone

Represents size values that can also be set to \`none\` to remove the size constraint. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`none\`: No size constraint, allowing unlimited growth.

```ts
SizeUnits | 'none'
```

### MaybeAllValuesShorthandProperty

Represents CSS shorthand properties that accept one to four values. Supports specifying values for all four sides: top, right, bottom, and left. - \`T\`: Single value that applies to all four sides. - \`${T} ${T}\`: Two values for block axis (top/bottom) and inline axis (left/right). - \`${T} ${T} ${T}\`: Three values for block-start (top), inline axis (left/right), and block-end (bottom). - \`${T} ${T} ${T} ${T}\`: Four values for block-start (top), inline-end (right), block-end (bottom), and inline-start (left).

```ts
T | `${T} ${T}` | `${T} ${T} ${T}` | `${T} ${T} ${T} ${T}`
```

### PaddingKeyword

Defines the padding size for elements, using the standard size scale or \`none\` for no padding. - \`SizeKeyword\`: Standard padding sizes from the size scale for consistent spacing. - \`none\`: No padding.

```ts
SizeKeyword | 'none'
```

### BorderShorthand

Represents a shorthand for defining a border. It can be a combination of size, optionally followed by color, optionally followed by style.

```ts
BorderSizeKeyword | `${BorderSizeKeyword} ${ColorKeyword}` | `${BorderSizeKeyword} ${ColorKeyword} ${BorderStyleKeyword}`
```

### BorderSizeKeyword

Defines the width of borders, using the standard size scale or \`none\` for no border. - \`SizeKeyword\`: Standard border widths from the size scale for consistent thickness. - \`none\`: No border width (removes the border).

```ts
SizeKeyword | 'none'
```

### BorderStyleKeyword

Defines the visual style of borders. - \`none\`: No border is displayed. - \`solid\`: A single solid line. - \`dashed\`: A series of short dashes. - \`dotted\`: A series of dots. - \`auto\`: Automatically determined based on context.

```ts
'none' | 'solid' | 'dashed' | 'dotted' | 'auto'
```

### BoxBorderStyles

Represents the subset of border style values supported by the box component. - \`auto\`: Default border style determined by the system. - \`none\`: No border style (removes the border). - \`solid\`: Continuous line border. - \`dashed\`: Border made up of dashes.

```ts
'auto' | 'none' | 'solid' | 'dashed'
```

### BoxBorderRadii

Represents the subset of border radius values supported by the component. - \`small-200\`: Extra small radius for subtle rounding. - \`small-100\`: Small radius for minimal corner rounding. - \`small\`: Standard small radius. - \`base\`: Medium radius for moderate corner rounding. - \`large\`: Standard large radius for pronounced rounding. - \`large-100\`: Large radius for more prominent corner rounding. - \`large-200\`: Extra large radius for maximum rounding. - \`none\`: No border radius (sharp corners).

```ts
'small' | 'small-200' | 'small-100' | 'base' | 'large' | 'large-100' | 'large-200' | 'none'
```

### Slots

The grid component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The child elements displayed within the grid component, which are arranged in a flexible grid layout with configurable columns, rows, and spacing.

***

## Grid item

The grid item component represents a single cell within a grid layout, allowing you to control how content is positioned and sized within the grid. Use grid item as a child of grid to specify column span, row span, and positioning for individual content areas.

Grid item supports precise placement control through column and row properties, enabling you to create complex layouts where different items occupy varying amounts of space or appear in specific grid positions.

* **grid​Column**

  **"auto" | \`span ${number}\`**

  **Default: 'auto'**

  **required**

  The number of columns the item will span across.

  Learn more about the [grid-column property](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-column).

* **grid​Row**

  **"auto" | \`span ${number}\`**

  **Default: 'auto'**

  **required**

  The number of rows the item will span across.

  Learn more about the [grid-row property](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-row).

* **accessibility​Role**

  **AccessibilityRole**

  **Default: 'generic'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

* **background**

  **BackgroundColorKeyword**

  **Default: 'transparent'**

  **required**

  The background color of the component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about [block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum height in horizontal writing modes, or minimum width in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum height in horizontal writing modes, or maximum width in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The width in horizontal writing modes, or height in vertical writing modes. Use this for flow-relative sizing that adapts to text direction. Learn more about [inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum width in horizontal writing modes, or minimum height in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum width in horizontal writing modes, or maximum height in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

* **overflow**

  **"visible" | "hidden"**

  **Default: 'visible'**

  **required**

  The overflow behavior of the element.

  * `visible`: the content that extends beyond the element’s container is visible.
  * `hidden`: clips the content when it is larger than the element’s container. The element will not be scrollable and the users will not be able to access the clipped content by dragging or using a scroll wheel on a mouse.

* **padding**

  **MaybeResponsive\<MaybeAllValuesShorthandProperty\<PaddingKeyword>>**

  **Default: 'none'**

  **required**

  The padding applied to all edges of the component.

  Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) using flow-relative values:

  * 1 value applies to all sides
  * 2 values apply to block (top/bottom) and inline (left/right)
  * 3 values apply to block-start (top), inline (left/right), and block-end (bottom)
  * 4 values apply to block-start (top), inline-end (right), block-end (bottom), and inline-start (left)

  **Examples:** `base`, `large none`, `base large-100 base small`

  Use `auto` to inherit padding from the nearest container with removed padding. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The block-direction padding (top and bottom in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for block-start and block-end.

  **Example:** `large none` applies `large` to the top and `none` to the bottom.

  Overrides the block value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-start padding (top in horizontal writing modes).

  Overrides the block-start value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-end padding (bottom in horizontal writing modes).

  Overrides the block-end value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The inline-direction padding (left and right in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for inline-start and inline-end.

  **Example:** `large none` applies `large` to the left and `none` to the right.

  Overrides the inline value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-start padding (left in LTR writing modes, right in RTL).

  Overrides the inline-start value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-end padding (right in LTR writing modes, left in RTL).

  Overrides the inline-end value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **border**

  **BorderShorthand**

  **Default: 'none' - equivalent to \`none base auto\`.**

  **required**

  A border applied using shorthand syntax to specify width, color, and style in a single property.

* **border​Width**

  **"" | MaybeAllValuesShorthandProperty<"small" | "small-100" | "base" | "large" | "large-100" | "none">**

  **Default: '' - meaning no override**

  **required**

  The thickness of the border on all sides. When set, this overrides the width value specified in the `border` property.

* **border​Style**

  **"" | MaybeAllValuesShorthandProperty\<BoxBorderStyles>**

  **Default: '' - meaning no override**

  **required**

  The visual style of the border on all sides, such as solid, dashed, or dotted. When set, this overrides the style value specified in the `border` property.

* **border​Color**

  **"" | ColorKeyword**

  **Default: '' - meaning no override**

  **required**

  The color of the border using the design system's color scale. When set, this overrides the color value specified in the `border` property.

* **border​Radius**

  **MaybeAllValuesShorthandProperty\<BoxBorderRadii>**

  **Default: 'none'**

  **required**

  The roundedness of the element's corners using the design system's radius scale.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **display**

  **MaybeResponsive<"auto" | "none">**

  **Default: 'auto'**

  **required**

  The outer [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) type of the component. The outer type sets a component's participation in [flow layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flow_layout).

  * `auto` the component's initial value. The actual value depends on the component and context.
  * `none` hides the component from display and removes it from the accessibility tree, making it invisible to screen readers.

### Slots

The grid item component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the grid item component, which represents a single cell in the grid layout and can span multiple columns or rows.

***

## Examples

### Add a grid layout with column spans

Create a grid layout with columns and grid items that span them. This example shows a two-column grid with a full-width header row and two equal columns below.

## html

```html
<s-grid
  gridTemplateColumns="repeat(2, 1fr)"
  gap="small"
  justifyContent="center"
>
  <s-grid-item gridColumn="span 2" border="base" borderStyle="dashed">
    Summary of sales
  </s-grid-item>
  <s-grid-item gridColumn="span 1" border="base" borderStyle="dashed">
    Orders
  </s-grid-item>
  <s-grid-item gridColumn="auto" border="base" borderStyle="dashed">
    Customers
  </s-grid-item>
</s-grid>
```

### Create a two-column layout

Create a simple two-column layout. This example uses a 12-column grid system with equal-width columns.

## html

```html
<s-grid gridTemplateColumns="repeat(12, 1fr)" gap="base">
  <s-grid-item gridColumn="span 6" gridRow="span 1">
    <s-section>
      <s-text>Left column</s-text>
    </s-section>
  </s-grid-item>
  <s-grid-item gridColumn="span 6" gridRow="span 1">
    <s-section>
      <s-text>Right column</s-text>
    </s-section>
  </s-grid-item>
</s-grid>
```

### Build layouts with column spans

Use a 12-column grid system with spans to create full-width, half-width, and third-width column arrangements. This example shows multiple rows with progressively narrower columns.

## html

```html
<s-stack gap="base">
  <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="base">
    <s-grid-item gridColumn="span 12" gridRow="span 1">
      <s-section>
        <s-text>Full width field</s-text>
      </s-section>
    </s-grid-item>
    <s-grid-item gridColumn="span 6" gridRow="span 2">
      <s-section>
        <s-text>Half width field</s-text>
      </s-section>
    </s-grid-item>
    <s-grid-item gridColumn="span 6" gridRow="span 2">
      <s-section>
        <s-text>Half width field</s-text>
      </s-section>
    </s-grid-item>
    <s-grid-item gridColumn="span 4" gridRow="span 3">
      <s-section>
        <s-text>Third width field</s-text>
      </s-section>
    </s-grid-item>
    <s-grid-item gridColumn="span 4" gridRow="span 3">
      <s-section>
        <s-text>Third width field</s-text>
      </s-section>
    </s-grid-item>
    <s-grid-item gridColumn="span 4" gridRow="span 3">
      <s-section>
        <s-text>Third width field</s-text>
      </s-section>
    </s-grid-item>
  </s-grid>
</s-stack>
```

### Create a responsive grid with container queries

Use the `gridTemplateColumns` property with container queries to automatically adjust the column count based on available width. This example shows a grid that switches from a single column in narrow containers to three columns in wider ones.

## html

```html
<s-stack gap="base">
  <s-text type="strong">Narrow container (375px)</s-text>
  <s-box inlineSize="375px">
    <s-query-container>
      <s-grid
        gridTemplateColumns="@container (inline-size > 400px) 1fr 1fr 1fr, 1fr"
        gap="base"
      >
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 1</s-text>
          </s-box>
        </s-grid-item>
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 2</s-text>
          </s-box>
        </s-grid-item>
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 3</s-text>
          </s-box>
        </s-grid-item>
      </s-grid>
    </s-query-container>
  </s-box>


  <s-text type="strong">Wide container (450px)</s-text>
  <s-box inlineSize="450px">
    <s-query-container>
      <s-grid
        gridTemplateColumns="@container (inline-size > 400px) 1fr 1fr 1fr, 1fr"
        gap="base"
      >
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 1</s-text>
          </s-box>
        </s-grid-item>
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 2</s-text>
          </s-box>
        </s-grid-item>
        <s-grid-item>
          <s-box padding="small" background="subdued">
            <s-text>Item 3</s-text>
          </s-box>
        </s-grid-item>
      </s-grid>
    </s-query-container>
  </s-box>
</s-stack>
```

***

## Best practices

* **Design for different screen sizes:** Layouts that work well on desktop often fail on mobile. Plan how your grid should reflow or reconfigure for smaller screens rather than creating a fixed layout that doesn't adapt.
* **Keep spacing consistent:** Consistent spacing between grid items creates visual rhythm and makes layouts easier to scan. Avoid mixing different spacing approaches within the same grid.
* **Consider content overflow:** Grid cells have fixed dimensions, but content length varies. Plan how your layout handles content that's too long or too wide, whether through wrapping, truncation, or scrolling.
* **Use semantic alternatives when appropriate:** Before using the component, consider whether simpler layout components would work. Grid's power comes with complexity, so use it when you need its specific capabilities.

***

## Limitations

* The component doesn't support CSS subgrid for aligning nested grid tracks with parent grids. If you need nested grids to align with parent grid lines, you'll need to manually coordinate the sizing or use a different layout approach.

***


---

## Source: grid-item.md

# Migrate to the Polaris grid item component

The Polaris grid item component controls how a child spans columns and rows within a grid layout. It replaces the previous [`GridItem`](https://shopify.dev/docs/api/checkout-ui-extensions/2025-07/ui-components/layout-and-structure/griditem) component and is available as [`<s-grid-item>`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/layout-and-structure/grid#grid-item) in API versions 2025-10 and newer.

***

## Updated properties

The following properties are different in the Polaris grid item component.

### column​Span

The previous `GridItem` `columnSpan` prop is now called [`gridColumn`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/layout-and-structure/grid#griditemelementprops-propertydetail-gridcolumn). The value format changes from a number to a CSS grid span string.

| Previous pattern | New pattern | Migration notes |
| - | - | - |
| `columnSpan={2}` | `gridColumn="span 2"` | Number values must be specified as `"span N"` strings. |
| Not specified | `gridColumn="auto"` | Default behavior is `"auto"` in both versions. |

## Migrating columnSpan to gridColumn

##### Latest (Preact)

```tsx
import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  return (
    <s-grid gridTemplateColumns="1fr 1fr 1fr">
      <s-grid-item gridColumn="span 2">
        <s-text>Spans 2 columns</s-text>
      </s-grid-item>
      <s-text>Regular item</s-text>
    </s-grid>
  );
}
```

##### Pre-Polaris (2025-07)

```tsx
import {
  reactExtension,
  Grid,
  GridItem,
  Text,
} from '@shopify/ui-extensions-react/checkout';

export default reactExtension(
  'purchase.checkout.block.render',
  () => <Extension />,
);

function Extension() {
  return (
    <Grid columns={['fill', 'fill', 'fill']}>
      <GridItem columnSpan={2}>
        <Text>Spans 2 columns</Text>
      </GridItem>
      <Text>Regular item</Text>
    </Grid>
  );
}
```

### row​Span

The previous `GridItem` `rowSpan` prop is now called [`gridRow`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/layout-and-structure/grid#griditemelementprops-propertydetail-gridrow). The value format changes from a number to a CSS grid span string.

| Previous pattern | New pattern | Migration notes |
| - | - | - |
| `rowSpan={3}` | `gridRow="span 3"` | Number values must be specified as `"span N"` strings. |
| Not specified | `gridRow="auto"` | Default behavior is `"auto"` in both versions. |

## Migrating rowSpan to gridRow

##### Latest (Preact)

```tsx
import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  return (
    <s-grid gridTemplateColumns="1fr 1fr" gridTemplateRows="auto auto auto">
      <s-grid-item gridRow="span 2">
        <s-text>Spans 2 rows</s-text>
      </s-grid-item>
      <s-text>Row 1</s-text>
      <s-text>Row 2</s-text>
    </s-grid>
  );
}
```

##### Pre-Polaris (2025-07)

```tsx
import {
  reactExtension,
  Grid,
  GridItem,
  Text,
} from '@shopify/ui-extensions-react/checkout';

export default reactExtension(
  'purchase.checkout.block.render',
  () => <Extension />,
);

function Extension() {
  return (
    <Grid columns={['fill', 'fill']} rows={['auto', 'auto', 'auto']}>
      <GridItem rowSpan={2}>
        <Text>Spans 2 rows</Text>
      </GridItem>
      <Text>Row 1</Text>
      <Text>Row 2</Text>
    </Grid>
  );
}
```

**Responsive values:**

If you used `Style.default().when()` to make this property responsive, container queries replace the `Style` helper. Wrap your content in `<s-query-container>` and use `@container` syntax in the property value. Learn more in [Migrate StyleHelper to container queries](https://shopify.dev/docs/apps/build/checkout/migrate-to-web-components/style-helper).

***

## New properties

The Polaris grid item component introduces the following new properties:

| New prop | Type | Description |
| - | - | - |
| [`accessibilityLabel`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/layout-and-structure/grid#griditemelementprops-propertydetail-accessibilitylabel) | `string` | Label for assistive technologies. |
| [`accessibilityVisibility`](https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/layout-and-structure/grid#griditemelementprops-propertydetail-accessibilityvisibility) | `'visible'` \| `'hidden'` \| `'exclusive'` | Controls visibility for assistive technologies. |

***


---

## Source: heading.md

# Heading

The heading component renders hierarchical titles to communicate the structure and organization of page content. Use heading to create section titles and content headers that help users understand information hierarchy and navigate content.

Heading levels adjust automatically based on nesting within parent [section](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/section) components, ensuring meaningful and accessible page outlines without manual level management.

#### Use cases

* **Section titles:** Create clear section titles that establish content hierarchy.
* **Page headers:** Provide descriptive headers for modal actions or block extensions.
* **Content organization:** Organize complex forms or interfaces with logical heading structures.
* **Visual hierarchy:** Establish visual hierarchy using different heading levels.

***

## Properties

Configure the following properties on the heading component.

* **accessibility​Role**

  **"none" | "presentation" | "heading"**

  **Default: 'heading'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

  * `none`: Completely hides the element and its content from assistive technologies
  * `presentation`: Removes semantic meaning, making the image purely decorative and ignored by screen readers.
  * `img`: Identifies the element as an image that conveys meaningful information to users.

* **line​Clamp**

  **number**

  **Default: Infinity - no truncation is applied**

  **required**

  The maximum number of lines to display before truncating the text content.

  Learn more about the [-webkit-line-clamp property](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp).

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

### Slots

The heading component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The heading text displayed within the heading component, which provides a title or section header for content.

***

## Examples

### Add a basic heading

Create a heading for a content section. This example shows the basic heading component with default styling and automatic heading level assignment.

## html

```html
<s-heading>Online store dashboard</s-heading>
```

### Truncate long headings with line clamping

Limit the number of visible lines in a heading using the `lineClamp` property. This example shows a heading truncated to two lines with an ellipsis, useful for long product names in constrained layouts.

## html

```html
<s-box inlineSize="200px">
  <s-heading lineClamp="2">
    Premium organic cotton t-shirt with sustainable manufacturing practices
  </s-heading>
</s-box>
```

### Customize accessibility roles and visibility

Configure the heading's ARIA role and visibility for assistive technologies. This example shows a heading with `accessibilityRole` set to presentation and `accessibilityVisibility` set to hidden, removing it from the document outline.

## html

```html
<s-heading accessibilityRole="presentation" accessibilityVisibility="hidden">
  Sale badge
</s-heading>
```

### Create a heading hierarchy with nested sections

Nest headings inside section components to automatically assign appropriate heading levels (h2, h3, h4). This example shows how the heading level increments with each nested section, creating proper document structure for screen readers.

## html

```html
<s-section>
  <s-heading>Order information</s-heading>
  <!-- Renders as h2 -->
  <s-section>
    <s-heading>Shipping details</s-heading>
    <!-- Renders as h3 -->
    <s-section>
      <s-heading>Tracking updates</s-heading>
      <!-- Renders as h4 -->
    </s-section>
  </s-section>
</s-section>
```

***

## Best practices

* **Use headings to structure content hierarchy:** The component creates a clear outline of your interface that helps merchants navigate and understand content organization. Every major section should have a heading.
* **Let the component handle semantic levels:** The component automatically assigns appropriate HTML heading levels (h2, h3, h4) based on nesting depth. This ensures proper document structure for screen readers without manual management.
* **Write clear, descriptive headings:** Headings should clearly describe the section they introduce. Avoid vague headings like "Details" when "Product details" or "Customer details" would be clearer.
* **Use line clamping sparingly:** Line clamping helps manage long headings in constrained spaces like cards, but truncated headings can hide important information. Only clamp when it's absolutely necessary.
* **Maintain consistent styling within contexts:** Use similar heading styles for similar content types. For example, all card headings in a list should look the same.

***

## Limitations

* Heading levels (h2, h3, h4) are determined automatically based on nesting depth. You can't set a specific heading level, but you can remove heading semantics entirely by setting `accessibilityRole` to `"presentation"` or `"none"`.
* Line clamping truncates text visually but doesn't provide a way to show the full heading text on hover or through other interactions. Truncated content might not be fully accessible to screen readers.

***


---

## Source: icon.md

# Icon

The icon component renders graphic symbols to visually communicate actions, status, and navigation throughout the interface. Use icon to reinforce button actions, indicate status states, or provide wayfinding cues that help users understand available functionality.

Icons support multiple sizes, tones for semantic meaning, and can be integrated with other components like [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button), [badge](https://shopify.dev/docs/api/app-home/polaris-web-components/feedback-and-status-indicators/badge), and [chip](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/chip) to enhance visual communication.

#### Use cases

* **Visual indicators:** Add visual indicators to buttons for actions like save, delete, or edit.
* **Status communication:** Display status icons for success, warning, error, or informational states.
* **Navigation cues:** Provide visual cues in links or navigation elements.
* **Feature identification:** Help merchants quickly identify features or sections with icons.

***

## Properties

Configure the following properties on the icon component.

* **color**

  **"base" | "subdued"**

  **Default: 'base'**

  **required**

  The color emphasis level that controls visual intensity.

  * `base`: Primary color for body text, standard UI elements, and general content with good readability.
  * `subdued`: Deemphasized color for secondary text, supporting labels, and less critical interface elements.

* **tone**

  **"info" | "success" | "warning" | "critical" | "auto" | "neutral" | "caution"**

  **Default: 'auto'**

  **required**

  The semantic meaning and color treatment of the component.

  * `info`: Informational content or helpful tips.
  * `success`: Positive outcomes or successful states.
  * `warning`: Important warnings about potential issues.
  * `critical`: Urgent problems or destructive actions.
  * `auto`: Automatically determined based on context.
  * `neutral`: General information without specific intent.
  * `caution`: Advisory notices that need attention.

* **type**

  **"" | "replace" | "search" | "split" | "link" | "edit" | "info" | "incomplete" | "complete" | "product" | "variant" | "collection" | "select" | "color" | "money" | "order" | "code" | ... 541 more ... | "x-circle-filled"**

  **required**

  The icon to display from the icon library.

  Set to a valid icon name to display that icon. To hide the icon completely, use an empty string `''`. To reserve the icon's space without displaying an icon, use `'empty'`.

* **size**

  **"small" | "base"**

  **Default: 'base'**

  **required**

  The size of the icon.

  * `small`: Smaller icon suitable for inline use within text or compact UI elements.
  * `base`: Default size that works well for standalone icons and standard use cases.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

***

## Examples

### Display icons

Add visual cues to help users understand available actions. This example displays common icons for home, orders, products, and settings.

## html

```html
<s-stack direction="inline" gap="base">
  <s-icon type="home"></s-icon>
  <s-icon type="order"></s-icon>
  <s-icon type="product"></s-icon>
  <s-icon type="settings"></s-icon>
</s-stack>
```

### Apply semantic tones

Communicate status through color-coded icons. This example displays icons with warning, success, info, and caution tones.

## html

```html
<s-stack direction="inline" gap="base">
  <s-icon type="alert-circle" tone="warning"></s-icon>
  <s-icon type="check-circle" tone="success"></s-icon>
  <s-icon type="info" tone="info"></s-icon>
  <s-icon type="alert-triangle" tone="caution"></s-icon>
</s-stack>
```

### Reduce the size

Fit icons into tight layouts without losing clarity. This example uses a small-sized icon that takes up minimal space.

## html

```html
<s-icon type="search" size="small"></s-icon>
```

### Apply subdued color

De-emphasize icons for secondary content. This example displays a subdued icon with lower contrast for supporting information.

## html

```html
<s-icon type="question-circle" color="subdued"></s-icon>
```

### Add an ID

Target icons in scripts or stylesheets. This example adds an ID attribute for JavaScript event handling or custom CSS styling.

## html

```html
<s-icon type="settings" id="settings-icon"></s-icon>
```

### Connect to related content

Improve accessibility for screen reader users. This example connects an icon to related interactive content using the `interest` attribute.

## html

```html
<s-tooltip id="info-tooltip">
  SKU must be unique across all products and cannot be changed after creation
</s-tooltip>
<s-icon type="info" tone="info" interestFor="info-tooltip" />
```

### Use in buttons

Reinforce button actions with visual cues. This example places icons in buttons for add and delete actions with appropriate tones.

## html

```html
<s-button-group>
  <s-button slot="secondary-actions" icon="plus">Add product</s-button>
  <s-button slot="secondary-actions" icon="delete" tone="critical">
    Delete
  </s-button>
</s-button-group>
```

### Use in badges

Enhance status badges with visual indicators. This example pairs badges with icons for active and pending states.

## html

```html
<s-stack direction="inline" gap="base">
  <s-badge tone="success" icon="check-circle">Active</s-badge>
  <s-badge tone="warning" icon="alert-triangle">Pending</s-badge>
</s-stack>
```

***

## Available icons

Search and filter across all the available icons:

***

## Best practices

* **Use icons to support actions and status, not decorate**: Icons should clarify what an action does or indicate state. Use the trash icon for delete actions, a checkmark for completed status, or a warning icon for errors. Avoid adding icons purely for visual interest.
* **Maintain consistency across your interface**: Always use the same icon for the same action or concept throughout your extension. If you use a pencil for edit in one place, use it everywhere. Inconsistent icon usage confuses merchants.
* **Pair icons with text labels whenever possible**: Icons work best as visual reinforcement alongside text. Without text, even common icons can be ambiguous—a gear might mean settings, preferences, or configuration. Only use icons alone in space-constrained contexts like icon-only buttons with proper accessibility labels.
* **Choose icons that are universally recognizable**: Stick to icons with established meanings like magnifying glass (search), trash (delete), and plus (add). Test any icon you're unsure about—if it needs explanation, it's not the right choice.
* **Use semantic tones to communicate meaning**: Apply tones like `critical` for destructive actions, `success` for positive states, and `warning` for caution. Tones should convey information, not serve as decoration.

***

## Limitations

* Icons are limited to the predefined set provided by the component. Custom SVG icons, icon fonts, or external icon libraries aren't supported.
* Icons can't be animated or include interactive states beyond color changes. For complex graphics or illustrations, use the [image](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/image) component instead.
* Icon color is determined by the `tone` and `color` properties. Custom colors or gradients aren't available.

***


---

## Source: image.md

# Image

The image component embeds images within the interface with control over presentation and loading behavior. Use image to visually illustrate concepts, showcase products, display user content, or support tasks and interactions with visual context.

Images support responsive sizing, alt text for accessibility, aspect ratio control, and loading states for progressive enhancement. For small preview images in lists or tables, use [thumbnail](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/thumbnail). For profile images, use [avatar](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/avatar).

#### Use cases

* **Product visuals:** Display product images in configuration interfaces or recommendations.
* **Branding:** Show app logos or brand imagery in action modals.
* **Visual guides:** Provide visual instructions or examples for complex configurations.
* **Marketing content:** Display promotional banners or feature announcements.

***

## Properties

* **id**

  **string**

  **required**

* **original​Src**

  **string**

  **required**

* **alt​Text**

  **string**

### Events

The image component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **error**

  **OnErrorEventHandler**

  **required**

  A callback fired when the image fails to load.

  Learn more about the [error event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/error_event).

* **load**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the image successfully loads.

  Learn more about the [load event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/load_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Display a product thumbnail

Display a product thumbnail with metadata in a grid layout. This example demonstrates how to control image sizing with `aspectRatio`, `objectFit`, and `inlineSize`, and round corners with `borderRadius`.

## html

```html
<s-grid gridTemplateColumns="80px 1fr" gap="base" alignItems="center">
  <s-image
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Indoor plant"
    aspectRatio="1/1"
    objectFit="cover"
    borderRadius="base"
    inlineSize="fill"
  />
  <s-stack gap="small">
    <s-text type="strong">Indoor Plant</s-text>
    <s-text color="subdued">SKU: PLT-001</s-text>
    <s-text tone="success">In stock</s-text>
  </s-stack>
</s-grid>
```

### Set an aspect ratio

Control image proportions with a fixed aspect ratio. This example displays a 16:9 image that scales to fill its container using `objectFit="cover"`, with lazy loading for performance.

## html

```html
<s-image
  src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
  alt="Featured product"
  aspectRatio="16/9"
  objectFit="cover"
  loading="lazy"
></s-image>
```

### Use responsive images

Set up responsive image sources using `srcSet` and `sizes`. This example demonstrates how to configure the browser to select appropriate image sources based on viewport width.

## html

```html
<s-image
  src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
  srcSet="https://cdn.shopify.com/static/sample-product/House-Plant1.png 400w,
          https://cdn.shopify.com/static/sample-product/House-Plant1.png 800w"
  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 400px"
  alt="Product detail"
  aspectRatio="16/9"
  objectFit="cover"
></s-image>
```

### Add border styling

Add visual emphasis with border styling. This example displays an image with border width, color, and rounded corners.

## html

```html
<s-box inlineSize="300px">
  <s-image
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Product thumbnail"
    borderWidth="large"
    borderStyle="solid"
    borderColor="strong"
    borderRadius="large"
    objectFit="cover"
    aspectRatio="1/1"
  ></s-image>
</s-box>
```

### Mark as decorative

Hide images from screen readers when purely decorative. This example presents an image with empty `alt` text and `presentation` role for accessibility.

## html

```html
<s-image
  src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
  alt=""
  accessibilityRole="presentation"
  objectFit="cover"
></s-image>
```

### Use in a grid layout

Build a product image gallery with consistent sizing using [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid). This example arranges three product photos in a row, each constrained to a square with rounded corners so they line up evenly.

## html

```html
<s-grid gridTemplateColumns="repeat(3, 150px)" gap="base" alignItems="center">
  <s-image
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Main view"
    aspectRatio="1/1"
    objectFit="cover"
    borderRadius="base"
    inlineSize="fill"
  ></s-image>
  <s-image
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Side view"
    aspectRatio="1/1"
    objectFit="cover"
    borderRadius="base"
    inlineSize="fill"
  ></s-image>
  <s-image
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Detail view"
    aspectRatio="1/1"
    objectFit="cover"
    borderRadius="base"
    inlineSize="fill"
  ></s-image>
</s-grid>
```

***

## Useful for

* Adding illustrations and photos.

***

## Best practices

* Use high-resolution, optimized images.
* Use intentionally to add clarity and guide users.

***

## Content guidelines

Alt text should be accurate, concise, and descriptive:

* Indicate it's an image: "Image of", "Photo of".
* Focus on description: "Image of a woman with curly brown hair smiling".

***


---

## Source: link.md

# Link

The link component makes text interactive, allowing users to navigate to other pages or perform specific actions. Use link for navigation, external references, or triggering actions while maintaining standard link semantics and accessibility.

Links support standard URLs, custom protocols, navigation within Shopify admin pages, and can open in new windows for external destinations. For prominent actions or form submissions, use [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) instead.

#### Use cases

* **External resources:** Link to external documentation, help articles, or related tools.
* **Admin navigation:** Navigate to other Shopify admin pages or resource details.
* **App pages:** Link between different pages or sections within your app.
* **Help and support:** Provide access to support resources or additional information.

***

## Properties

Configure the following properties on the link component.

* **tone**

  **"critical" | "auto" | "neutral"**

  **Default: 'auto'**

  **required**

  The semantic meaning and color treatment of the component.

  * `critical`: Urgent problems or destructive actions.
  * `auto`: Automatically determined based on context.
  * `neutral`: General information without specific intent.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **href**

  **string**

  **required**

  The URL to navigate to when clicked. The `click` event fires first, then navigation occurs. If `commandFor` is also set, the command executes instead of navigation.

* **target**

  **"auto" | AnyString | "\_blank" | "\_self" | "\_parent" | "\_top"**

  **Default: 'auto'**

  **required**

  The browsing context where the linked URL should be displayed.

  * `auto`: The target is automatically determined based on the origin of the URL.
  * `_blank`: Opens the URL in a new window or tab.
  * `_self`: Opens the URL in the same browsing context as the current one.
  * `_parent`: Opens the URL in the parent browsing context of the current one. If there is no parent, behaves as `_self`.
  * `_top`: Opens the URL in the topmost browsing context (the highest ancestor of the current one). If there is no ancestor, behaves as `_self`.

* **download**

  **string**

  **required**

  Prompts the browser to download the linked URL rather than navigate to it. When set, the value specifies the suggested filename for the downloaded file.

  The filename suggestion is only respected for same-origin URLs, `blob:`, and `data:` schemes. Cross-origin URLs can still trigger downloads, but browsers might ignore the suggested filename.

  Learn more about the [download attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).

* **lang**

  **string**

  **required**

  The language of the text content. Use this when the text is in a different language than the rest of the page, allowing assistive technologies such as screen readers to invoke the correct pronunciation. The value should be a valid language subtag from the [IANA language subtag registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry).

* **command**

  **'--auto' | '--show' | '--hide' | '--toggle'**

  **Default: '--auto'**

  **required**

  The action that [command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command) should take when this component is activated.

  * `--auto`: A default action for the target component.
  * `--show`: Shows the target component.
  * `--hide`: Hides the target component.
  * `--toggle`: Toggles the visibility of the target component.

* **command​For**

  **string**

  **required**

  The component that [commandFor](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor) should act on when this component is activated.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

### AnyString

A utility type that enables autocomplete for specific string literals while still accepting any string value. By intersecting \`string\` with an empty object type, this prevents TypeScript from widening literal types, preserving IDE suggestions for known values while maintaining flexibility for custom strings.

```ts
string & {}
```

### Events

The link component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **click**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the link is clicked.

  Learn more about the [click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The link component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text or elements displayed within the link component, which navigates users to a different location when activated.

***

## Examples

### Add a basic link

Add an inline link to let merchants navigate to another page. This example shows a basic text link with an `href` property.

## html

```html
<s-link href="#beep">fulfilling orders</s-link>
```

### Embed links in paragraph text

Embed links within a [Paragraph](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/paragraph) so merchants can navigate to related content inline. This example shows two links inside a paragraph that inherit the surrounding text tone.

## html

```html
<s-paragraph>
  Your product catalog is empty. Start by <s-link href="javascript:void(0)">adding your first product</s-link> or <s-link href="javascript:void(0)">importing existing inventory</s-link>.
</s-paragraph>
```

### Add links inside a banner

Place links inside banners to provide direct actions alongside important notifications. This example shows a link inside an info banner prompting merchants to create a campaign.

## html

```html
<s-banner tone="info">
  <s-paragraph>
    Black Friday campaigns are now available!
    <s-link href="javascript:void(0)">Create your campaign</s-link>
  </s-paragraph>
</s-banner>
```

### Add links inside a box container

Place links inside a box container to provide navigation within a visually distinct content area. This example shows two links inside a bordered box with background and padding.

## html

```html
<s-box padding="base" background="base" borderWidth="base" borderColor="base">
  <s-paragraph>
    Boost your store's conversion with professional themes. <s-link href="javascript:void(0)">Browse theme store</s-link> or <s-link href="javascript:void(0)">customize your current theme</s-link>.
  </s-paragraph>
</s-box>
```

### Trigger a file download

Use the `download` property to trigger a file download when the link is clicked. This example shows a link that downloads a CSV file for customer data export.

## html

```html
<s-paragraph>
  Export your customer data for marketing analysis. <s-link href="javascript:void(0)" download="customer-export.csv">Download customer list</s-link>
</s-paragraph>
```

### Open external links in a new tab

Open external URLs in a new tab so merchants stay on the current page. This example shows two links with `target="_blank"` pointing to external documentation.

## html

```html
<s-box padding="base">
  <s-paragraph>
    Need help with policies? Read our <s-link href="javascript:void(0)" target="_blank">billing docs</s-link> or review the <s-link href="javascript:void(0)" target="_blank">terms of service</s-link>.
  </s-paragraph>
</s-box>
```

### Set the language for a link

Set the `lang` property so screen readers pronounce the link text correctly. This example shows a French-language link with the `lang` attribute set.

## html

```html
<s-paragraph>
  Voir en français: <s-link lang="fr">Gérer les produits</s-link>
</s-paragraph>
```

### Match link tone to surrounding context

Configure links that inherit the tone of their parent paragraph and match the surrounding context. This example shows links inside paragraphs with six different tones.

## html

```html
<s-stack gap="base">
  <s-paragraph>
    Default tone: <s-link>View orders</s-link>
  </s-paragraph>


  <s-paragraph tone="success">
    Neutral tone: <s-link>Inventory help</s-link>
  </s-paragraph>


  <s-paragraph tone="critical">
    Critical tone: <s-link>Close store</s-link>
  </s-paragraph>


  <s-paragraph tone="warning">
    Warning tone: <s-link>Update billing info</s-link>
  </s-paragraph>


  <s-paragraph tone="info">
    Info tone: <s-link>Learn more about reports</s-link>
  </s-paragraph>


  <s-paragraph tone="caution">
    Subdued tone: <s-link>View archived products</s-link>
  </s-paragraph>
</s-stack>
```

***

## Best practices

* **Open external links in new tabs:** Use `target="_blank"` only for external URLs (like help documentation or partner sites). Keep internal admin links in the same tab to maintain workflow context.

***

## Limitations

* Links within extensions have limited control over navigation behavior in the Shopify admin. Some admin navigation patterns might override link behavior for consistency.
* Links with `target="_blank"` automatically get `rel="noopener noreferrer"` for security, but external URLs are still subject to browser security policies. Some browsers might block external navigation from extensions or show security warnings.
* Links don't have a built-in loading or disabled state. If clicking a link triggers a slow navigation or async operation, you must implement loading feedback yourself.
* The `download` attribute for forcing file downloads has inconsistent browser support. It works reliably for same-origin files but might be ignored for cross-origin resources. Safari on iOS doesn't support the download attribute at all.

***


---

## Source: menu.md

# Menu

The menu component displays a list of actions that can be performed on a resource or within a specific context. Use menu to present multiple related actions in a compact dropdown format, reducing visual clutter while maintaining discoverability.

Menus support action grouping, icons for visual clarity, and keyboard navigation for efficient interaction.

#### Use cases

* **Dropdown menus:** Create dropdown menus with selectable options.
* **Action menus:** Provide menus of actions for resources or contexts.
* **Navigation menus:** Build navigation interfaces with menu components.
* **Contextual options:** Display contextual options in menu format.

***

## Properties

Configure the following properties on the menu component.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

### Slots

The menu component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The items displayed within the menu. Only accepts button and section components. Use button for individual menu actions and section to group related items.

***

## Examples

### Add a basic actions menu

Add a dropdown menu of actions triggered by a button. This example shows a menu with three icon buttons including a critical delete action.

## html

```html
<s-button commandFor="customer-menu">Edit customer</s-button>


<s-menu id="customer-menu" accessibilityLabel="Customer actions">
  <s-button icon="merge">Merge customer</s-button>
  <s-button icon="incoming">Request customer data</s-button>
  <s-button icon="delete" tone="critical">Delete customer</s-button>
</s-menu>
```

### Organize items into sections

Organize menu items into labeled groups so merchants can find related actions. This example shows two sections with headings separating product actions from export options.

## html

```html
<s-button commandFor="organized-menu">Bulk actions</s-button>


<s-menu id="organized-menu" accessibilityLabel="Organized menu">
  <s-section heading="Product actions">
    <s-button icon="edit">Edit selected</s-button>
    <s-button icon="duplicate">Duplicate selected</s-button>
    <s-button icon="archive">Archive selected</s-button>
  </s-section>
  <s-section heading="Export options">
    <s-button icon="export">Export as CSV</s-button>
    <s-button icon="print">Print barcodes</s-button>
  </s-section>
</s-menu>
```

### Add links and disabled items to a menu

Mix link-based, standard, and disabled buttons in a single menu. This example shows a menu with a link that opens in a new tab, a disabled action, and a download link.

## html

```html
<s-button commandFor="mixed-menu">Options</s-button>


<s-menu id="mixed-menu" accessibilityLabel="Mixed menu options">
  <s-button href="javascript:void(0)" target="_blank">
    View product page
  </s-button>
  <s-button disabled>Unavailable action</s-button>
  <s-button download href="javascript:void(0)">Download report</s-button>
</s-menu>
```

### Mix sections with root-level actions

Combine sections with root-level items to separate grouped actions from standalone ones like a destructive action. This example shows two sections for customer management alongside a root-level delete button.

## html

```html
<s-button commandFor="customer-menu">Edit customer</s-button>


<s-menu id="customer-menu" accessibilityLabel="Customer actions">
  <s-section heading="Customer management">
    <s-button icon="edit">Edit customer</s-button>
    <s-button icon="email">Send email</s-button>
    <s-button icon="order">View orders</s-button>
  </s-section>
  <s-section heading="Account actions">
    <s-button icon="reset">Reset password</s-button>
    <s-button icon="lock">Disable account</s-button>
  </s-section>
  <s-button tone="critical" icon="delete">Delete customer</s-button>
</s-menu>
```

### Build a settings menu with sections

Build a settings-style menu with multiple sections and a standalone action at the bottom. This example shows account and store settings sections with a root-level sign-out link.

## html

```html
<s-button icon="settings" commandFor="admin-settings">Settings</s-button>


<s-menu id="admin-settings" accessibilityLabel="Settings menu">
  <s-section heading="Account">
    <s-button icon="profile">Profile settings</s-button>
    <s-button icon="lock">Security</s-button>
    <s-button>Billing information</s-button>
  </s-section>
  <s-section heading="Store">
    <s-button icon="store">Store settings</s-button>
    <s-button>Payment providers</s-button>
    <s-button icon="delivery">Shipping rates</s-button>
  </s-section>
  <s-button href="javascript:void(0)" icon="person-exit">Sign out</s-button>
</s-menu>
```

### Trigger a menu from an icon-only button

Use an icon-only button as the menu trigger for a compact "more actions" pattern. This example shows a three-dot icon button that opens a menu with common product actions.

## html

```html
<s-button
  icon="menu-horizontal"
  variant="tertiary"
  accessibilityLabel="More actions"
  commandFor="more-actions-menu"
></s-button>


<s-menu id="more-actions-menu" accessibilityLabel="More actions">
  <s-button icon="edit">Edit product</s-button>
  <s-button icon="duplicate">Duplicate product</s-button>
  <s-button icon="archive">Archive product</s-button>
  <s-button icon="delete" tone="critical">Delete product</s-button>
</s-menu>
```

***

## Best practices

* **Reserve for secondary actions:** Place primary actions directly in the UI (like **Save** in the page header). Use menus for less frequent or destructive actions (like **Archive**, **Duplicate**, or **Export data**) that shouldn't take up permanent space.
* **Write action-oriented labels:** Use the `{verb}+{noun}` format: **Edit details**, **Export as CSV**, **Duplicate product**, **Archive order**. Never use vague labels like **Options**, **More**, or **Settings**.
* **Group related actions with sections:** When you have 4+ menu items, organize into sections with headings: group **Edit details**, **Duplicate product** under **Manage**, and **Archive product**, **Delete product** under **Danger zone**.
* **Use icons to reinforce meaning:** Add icons to menu items to provide visual recognition: use an edit icon for **Edit**, trash icon for **Delete**, or download icon for **Export**. Icons should clarify, not replace, text labels.
* **Only disable temporarily unavailable actions:** Use disabled items when an action's contextually unavailable (like **Refund order** when already refunded). If an action's never available, remove it from the menu entirely.

***

## Limitations

* Menus automatically reposition to stay within the viewport boundaries, but in extremely constrained spaces (like narrow mobile screens or small modals), the menu might partially overflow or be cut off.
* While there's no hard technical limit on menu items, menus with more than 10-12 items become difficult to scan. Performance remains acceptable up to \~50 items, but beyond this, consider pagination, search, or alternative UI patterns.
* The component doesn't support nested submenus (like cascading dropdowns). All menu items must be at a single level, organized into sections if needed.
* When navigating with arrow keys, focus moves sequentially through all items regardless of section boundaries. Section headings aren't focusable and serve only as visual separators.
* The menu renders in a popover layer with a specific z-index. If placed within containers that have their own stacking contexts (like modals, sticky headers, or elements with transforms), the menu might appear behind other elements or clip unexpectedly.

***


---

## Source: modal.md

# Modal

The modal component displays content in an overlay. Use to create a distraction-free experience such as a confirmation dialog or a settings panel.

A button triggers the modal using the `commandFor` attribute. Content within the modal scrolls if it exceeds available height.

#### Use cases

* **Confirmation dialogs:** Display confirmation prompts for destructive or irreversible actions like deleting resources.
* **Settings panels:** Present focused settings or configuration forms in a distraction-free overlay.
* **Data entry:** Collect structured input through forms displayed in a modal with save and cancel actions.
* **Detail previews:** Show detailed information or previews without navigating away from the current page.

***

## Properties

Configure the following properties on the modal component.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose of the modal. When set, it will be announced to users using assistive technologies and will provide them with more context.

  This overrides the `heading` prop for screen readers.

* **heading**

  **string**

  **required**

  A title that describes the content of the modal.

* **padding**

  **"base" | "none"**

  **Default: 'base'**

  **required**

  Adjust the padding around the modal content.

  `base`: applies padding that is appropriate for the element.

  `none`: removes all padding from the element. This can be useful when elements inside the modal need to span to the edge of the modal. For example, a full-width image. In this case, rely on box with a padding of 'base' to bring back the desired padding for the rest of the content.

* **size**

  **"small" | "small-100" | "base" | "large" | "large-100"**

  **Default: 'base'**

  **required**

  The size of the modal component, controlling its width and height. Larger sizes provide more space for content while smaller sizes are more compact.

* **show​Overlay**

  **() => void**

  **required**

  A method to programmatically show the overlay.

* **hide​Overlay**

  **() => void**

  **required**

  A method to programmatically hide the overlay.

* **toggle​Overlay**

  **() => void**

  **required**

  A method to programmatically toggle the visibility of the overlay.

### Events

The modal component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **afterhide**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired after the modal is hidden.

* **aftershow**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired after the modal is shown.

* **hide**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the modal is hidden.

* **show**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the modal is shown.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The modal component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the modal component, typically including form fields, information, or interactive elements.

* **primary-action**

  **HTMLElement**

  The main action button displayed in the modal footer, representing the primary action users should take.

  Only accepts a single button component with a `variant` of `primary`. This action should align with the modal's main purpose.

* **secondary-actions**

  **HTMLElement**

  Additional action buttons displayed in the modal footer, providing alternative or supporting actions.

  Only accepts button components with a `variant` of `secondary` or `auto`. These are visually de-emphasized to establish clear hierarchy.

***

## Examples

### Confirm a merchant action

Focus merchant attention on a critical decision before proceeding. This example presents a delete confirmation with cancel and confirm buttons.

## html

```html
<s-button commandFor="modal">Open</s-button>


<s-modal id="modal" heading="Details">
  <s-paragraph>Displaying more details here.</s-paragraph>


  <s-button slot="secondary-actions" commandFor="modal" command="--hide">
    Close
  </s-button>
  <s-button
    slot="primary-action"
    variant="primary"
    commandFor="modal"
    command="--hide"
  >
    Save
  </s-button>
</s-modal>
```

### Show information in a modal

Present information that needs merchant acknowledgment. This example displays a simple announcement with a heading and body text.

## html

```html
<s-button commandFor="info-modal" command="--show">Show product info</s-button>


<s-modal id="info-modal" heading="Product information">
  <s-text>This product is currently out of stock and cannot be ordered.</s-text>


  <s-button slot="secondary-actions" commandFor="info-modal" command="--hide">
    Close
  </s-button>
</s-modal>
```

### Confirm an action with buttons

Provide clear choices with action buttons in the modal footer. This example pairs primary and secondary buttons for confirming or canceling.

## html

```html
<s-stack gap="base">
  <s-button tone="critical" commandFor="delete-modal" command="--show">
    Delete product
  </s-button>


  <s-modal id="delete-modal" heading="Delete product?">
    <s-stack gap="base">
      <s-text>Are you sure you want to delete "Winter jacket"?</s-text>
      <s-text tone="caution">This action cannot be undone.</s-text>
    </s-stack>


    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      commandFor="delete-modal"
      command="--hide"
    >
      Delete product
    </s-button>
    <s-button
      slot="secondary-actions"
      variant="secondary"
      commandFor="delete-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-stack>
```

### Collect input with a form

Gather information without leaving the current context. This example embeds a feedback form with text inputs and a submit button.

## html

```html
<s-stack gap="base">
  <s-button variant="primary" commandFor="edit-modal" command="--show">
    Edit customer
  </s-button>


  <s-modal id="edit-modal" heading="Edit customer information" size="large">
    <s-stack gap="base">
      <s-text-field
        label="Customer name"
        name="name"
        value="Sarah Johnson"
      ></s-text-field>


      <s-email-field
        label="Email address"
        name="email"
        value="sarah@example.com"
      ></s-email-field>


      <s-text-field
        label="Phone number"
        name="phone"
        value="+1 555-0123"
      ></s-text-field>


      <s-select label="Customer group" name="group">
        <s-option value="retail">Retail</s-option>
        <s-option value="wholesale" selected>Wholesale</s-option>
        <s-option value="vip">VIP</s-option>
      </s-select>
    </s-stack>


    <s-button
      slot="primary-action"
      variant="primary"
      commandFor="edit-modal"
      command="--hide"
    >
      Save changes
    </s-button>
    <s-button
      slot="secondary-actions"
      variant="secondary"
      commandFor="edit-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-stack>
```

### Choose modal size

Adjust modal width to match your content needs. This example demonstrates small, base, and large size variations.

## html

```html
<s-stack gap="base">
  <s-stack direction="inline" gap="base">
    <s-button commandFor="small-modal" command="--show">Small modal</s-button>
    <s-button commandFor="large-modal" command="--show">Large modal</s-button>
  </s-stack>


  <!-- Small modal for quick confirmations -->
  <s-modal id="small-modal" heading="Confirm action" size="small-100">
    <s-text>Are you sure you want to proceed?</s-text>
    <s-button
      slot="primary-action"
      variant="primary"
      commandFor="small-modal"
      command="--hide"
    >
      Confirm
    </s-button>
    <s-button
      slot="secondary-actions"
      variant="secondary"
      commandFor="small-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>


  <!-- Large modal for detailed content -->
  <s-modal id="large-modal" heading="Order details" size="large-100">
    <s-stack gap="base">
      <s-section>
        <s-heading>Order #1001</s-heading>
        <s-text>Placed on March 15, 2024</s-text>
      </s-section>


      <s-divider></s-divider>


      <s-section>
        <s-heading>Items</s-heading>
        <s-stack gap="small">
          <s-text>Winter jacket - $89.99</s-text>
          <s-text>Wool scarf - $29.99</s-text>
          <s-text>Leather gloves - $45.99</s-text>
        </s-stack>
      </s-section>


      <s-divider></s-divider>


      <s-text type="strong">Total: $165.97</s-text>
    </s-stack>


    <s-button
      slot="primary-action"
      variant="primary"
      commandFor="large-modal"
      command="--hide"
    >
      Close
    </s-button>
  </s-modal>
</s-stack>
```

### Display full-width content

Display media or tables that need full-width space. This example sets the `padding` property to false for edge-to-edge content.

## html

```html
<s-stack gap="base">
  <s-button commandFor="image-modal" command="--show">
    View product image
  </s-button>


  <s-modal id="image-modal" heading="Product image" padding="none">
    <s-box background="subdued" padding="base">
      <s-text>Image would display here with full width</s-text>
    </s-box>


    <s-button
      slot="secondary-actions"
      variant="secondary"
      commandFor="image-modal"
      command="--hide"
    >
      Close
    </s-button>
  </s-modal>
</s-stack>
```

### Delete with async handling

Safely handle destructive operations with proper feedback. This example implements loading states, error handling, and async confirmation.

## html

```html
<s-button tone="critical" commandFor="delete-modal">Delete product</s-button>


<s-modal id="delete-modal" heading="Delete product?">
  <s-text>This will permanently delete "Blue T-Shirt". This action cannot be undone.</s-text>


  <s-button slot="secondary-actions" commandFor="delete-modal" command="--hide">Cancel</s-button>
  <s-button slot="primary-action" variant="primary" tone="critical" id="confirm-delete">
    Delete product
  </s-button>
</s-modal>


<script>
  const modal = document.getElementById('delete-modal');
  const deleteBtn = document.getElementById('confirm-delete');


  deleteBtn.addEventListener('click', async () => {
    deleteBtn.loading = true;
    try {
      await fetch('/api/products/123', { method: 'DELETE' });
      modal.hideOverlay();
      // Show success feedback to merchant
    } catch (error) {
      // Handle error - show error message
    } finally {
      deleteBtn.loading = false;
    }
  });
</script>
```

***

## Best practices

* Use for focused, specific tasks that require merchants to make a decision or acknowledge critical information.
* Include a prominent and clear call to action.
* Don't nest modals (avoid launching one modal from another).
* Use specific action verbs: Label buttons with clear verbs like "Delete", "Save", or "Continue" rather than vague terms like "Yes", "OK", or "Submit".
* For destructive actions, explain the consequences in the modal body.
* Use thoughtfully and sparingly—don't create unnecessary interruptions.
* Use as a last resort for important decisions, not for contextual tools or actions that could happen on the page directly.

***

## Limitations

* Modals can only be opened by user interaction, not programmatically on page load.
* The modal always renders centered in the viewport and cannot be repositioned.
* Content within the modal scrolls if it exceeds the available height.

***


---

## Source: money-field.md

# Money field

The money field component collects monetary values from users with built-in currency formatting and validation. Use money field for prices, costs, or financial amounts to provide proper currency symbols, decimal handling, and numeric validation.

Money fields support currency codes, automatic formatting, and min/max constraints to ensure users enter valid monetary values. For non-currency numeric input, use [number field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/number-field).

#### Use cases

* **Price input:** Capture product prices, discounts, or fee amounts with currency formatting.
* **Financial thresholds:** Set monetary thresholds for promotions, shipping, or alerts.
* **Cost tracking:** Input costs, expenses, or budget amounts.
* **Refund amounts:** Collect refund or adjustment amounts in financial workflows.

***

## Properties

Configure the following properties on the money field component.

* **max**

  **number**

  **Default: Infinity**

  **required**

  The highest decimal or integer value accepted for the field. When used with `step`, the value rounds down to the maximum number.

  Users can still type values higher than the maximum using the keyboard. Implement validation to enforce this constraint.

* **min**

  **number**

  **Default: -Infinity**

  **required**

  The lowest decimal or integer value accepted for the field. When used with `step`, the value rounds up to the minimum number.

  Users can still type values lower than the minimum using the keyboard. Implement validation to enforce this constraint.

* **value**

  **string**

  **required**

  The current monetary value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input. The value should be a numeric string representing the amount in the store's currency.

* **autocomplete**

  **string**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The money field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the money field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the money field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the money field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the money field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Collect a currency value

Capture monetary values with automatic currency formatting. This example pairs a label with placeholder text and helper details.

## html

```html
<s-money-field
  label="Regional Price"
  placeholder="99.99"
  details="Recommended price for the European market"
></s-money-field>
```

### Add a label and constraints

Set input boundaries for valid amounts. This example configures min/max limits to constrain the accepted value range.

## html

```html
<s-money-field
  label="Price"
  value="19.99"
  min="0"
  max="1000"
></s-money-field>
```

### Handle validation errors

Communicate input problems clearly to users. This example displays an error message when the entered value is invalid.

## html

```html
<s-money-field
  label="Product cost"
  min="0.01"
  error="Product cost is required"
></s-money-field>
```

### Combine multiple fields in a form

Collect multiple monetary values in a single form. This example groups money fields for price, compare-at price, and cost with individual constraints.

## html

```html
<s-stack direction="block" gap="base">
  <s-money-field
    label="Price"
    value="0.00"
    min="0.01"
    max="99999.99"
    details="Customers will see this price"
  ></s-money-field>


  <s-money-field
    label="Compare at price"
    value=""
    min="0"
    max="99999.99"
    details="Show customers the original price when on sale"
  ></s-money-field>


  <s-money-field
    label="Cost per item"
    value=""
    min="0"
    max="99999.99"
    details="Customers won't see this"
  ></s-money-field>
</s-stack>
```

***

## Best practices

* **Set realistic min/max constraints:** For product prices, use `min={0.01}` to prevent zero prices. For discounts, use `min={0}` and `max={orderTotal}`. For refunds, use `max={amountPaid}`. Always validate against business logic limits.
* **Provide specific validation feedback:** Instead of **Invalid amount**, show **Price must be at least $0.01** or **Discount can't exceed $50.00 order total**. Explain the exact constraint violated.
* **Never add currency symbols to labels:** Don't add **$** or other currency symbols to the label or placeholder, as this can create confusion with any currency formatting the component provides.
* **Label by specific monetary purpose:** Use labels like **Product base price**, **Discount amount**, **Shipping rate per kg**, or **Subscription renewal fee** instead of vague **Amount** or **Price**.
* **Pre-fill when editing existing values:** Always populate the field with the current value when editing. For new entries, consider smart defaults like **0.00** or typical price points for your product category.

***

## Limitations

* The component outputs values as strings, but converting to JavaScript numbers for arithmetic can cause floating-point precision errors. Always perform critical financial calculations on the server using decimal-precise arithmetic or integer cents (multiply by 100).
* The component formats currency based on the merchant's store currency and locale. The same numeric value might display as **$1,234.56** (en-US) vs **1 234,56 $** (fr-FR). Test your UI with various currency/locale combinations if you operate internationally.
* Currencies like JPY (¥), KRW (₩), and VND (₫) don't use decimal places. The component might still allow decimal input but this will be invalid for these currencies. Validate the currency's decimal places on the backend.
* The component doesn't perform currency conversion. If you need to display amounts in multiple currencies, you must handle conversion rates and calculations separately.

***


---

## Source: number-field.md

# Number field

The number field component captures numeric input with built-in number validation. Use it to collect quantities, prices, or other numeric information.

The component supports min/max constraints and step increments for guided numeric entry. For monetary values with currency formatting, use [money field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/money-field).

#### Use cases

* **Quantity input:** Collect product quantities, stock levels, or inventory thresholds.
* **Pricing:** Capture price values, discounts, or monetary amounts with validation.
* **Thresholds:** Set numeric thresholds for alerts, reorder points, or limits.
* **Measurements:** Input dimensions, weights, or other numeric product attributes.

***

## Properties

Configure the following properties on the number field component.

* **value**

  **string**

  **required**

  The current numeric value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input. The value should be a numeric string (decimal or integer).

* **input​Mode**

  **"decimal" | "numeric"**

  **Default: 'decimal'**

  **required**

  The type of virtual keyboard to display on mobile devices.

  * `decimal`: Shows a numeric keyboard with a decimal point, suitable for prices or measurements.
  * `numeric`: Shows a numeric keyboard without a decimal point, suitable for whole numbers like quantities.

  Learn more about the [inputmode attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode).

* **step**

  **number**

  **Default: 1**

  **required**

  The amount the value can increase or decrease by. This can be an integer or decimal. If a `max` or `min` is specified with `step` when increasing/decreasing the value via the buttons, the final value will always round to the `max` or `min` rather than the closest valid amount.

* **max**

  **number**

  **Default: Infinity**

  **required**

  The highest decimal or integer value accepted for the field. When used with `step`, the value rounds down to the maximum number.

  Users can still type values higher than the maximum using the keyboard. Implement validation to enforce this constraint.

* **min**

  **number**

  **Default: -Infinity**

  **required**

  The lowest decimal or integer value accepted for the field. When used with `step`, the value rounds up to the minimum number.

  Users can still type values lower than the minimum using the keyboard. Implement validation to enforce this constraint.

* **prefix**

  **string**

  **Default: ''**

  **required**

  A non-editable text value displayed immediately before the editable portion of the field. This is useful for displaying an implied part of the value, such as `https://` or `+353`.

  This text can't be edited by the user and is not included in the field's value. The prefix might not appear until the user interacts with the field. For example, an inline label might occupy the prefix position until the user focuses the field.

* **suffix**

  **string**

  **Default: ''**

  **required**

  A non-editable text value displayed immediately after the editable portion of the field. This is useful for displaying an implied part of the value, such as `@shopify.com` or `%`.

  This text can't be edited by the user and is not included in the field's value. The suffix might not appear until the user interacts with the field. For example, an inline label might occupy the suffix position until the user focuses the field.

* **autocomplete**

  **"on" | "off" | NumberAutocompleteField | \`section-${string} one-time-code\` | \`section-${string} cc-number\` | \`section-${string} cc-csc\` | "shipping one-time-code" | "shipping cc-number" | "shipping cc-csc" | "billing one-time-code" | ... 7 more ... | \`section-${string} billing cc-csc\`**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### NumberAutocompleteField

Represents autocomplete values that are valid for number input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for numeric inputs. Available values: - \`one-time-code\` - One-time codes for authentication (OTP, 2FA codes) - \`cc-number\` - Credit card number - \`cc-csc\` - Credit card security code (CVV/CVC)

```ts
'one-time-code' | 'cc-number' | 'cc-csc'
```

### Events

The number field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the number field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the number field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the number field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the number field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic number field

Collect a numeric value from merchants with step controls and a defined range. This example shows a number field with a label, placeholder, step increment, and min/max bounds.

## html

```html
<s-number-field
  label="Quantity"
  details="Number of items in stock"
  placeholder="0"
  step="5"
  min="0"
  max="100"
></s-number-field>
```

### Add a prefix and suffix for currency input

Add a prefix and suffix to provide context for the expected value, such as a currency symbol or unit. This example shows a price field with a dollar sign prefix, currency suffix, and decimal input mode.

## html

```html
<s-number-field
  label="Product price"
  value="29.99"
  prefix="$"
  suffix="CAD"
  inputMode="decimal"
  step="0.01"
  min="0"
></s-number-field>
```

### Show a validation error

Display an error message when a value is outside the accepted range or a required field is empty. This example shows a required number field with an error indicating the minimum allowed value.

## html

```html
<s-number-field
  label="Order quantity"
  value="0"
  min="1"
  max="999"
  step="1"
  required
  error="Quantity must be at least 1"
></s-number-field>
```

### Disable or make a number field read-only

Prevent editing by making a number field read-only or fully disabled. This example shows a read-only price field and a disabled tax rate field, both with pre-filled values.

## html

```html
<s-stack gap="base">
  <s-number-field
    label="Base price"
    value="49.99"
    prefix="$"
    readOnly
  ></s-number-field>


  <s-number-field
    label="Tax rate"
    value="13"
    suffix="%"
    disabled
  ></s-number-field>
</s-stack>
```

***

## Best practices

* **Use for numeric-only input:** Choose the component when you need strictly numeric values like quantities, measurements, or percentages. For values that might contain letters or symbols (like product codes or phone numbers), use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field) instead.
* **Provide context with units:** Display units of measurement using prefix or suffix to clarify what the number represents. Without context, merchants might not know if they're entering dollars, kilograms, or percentages.
* **Set realistic constraints:** Define minimum and maximum values that reflect actual business rules. This guides merchants toward valid inputs and prevents unrealistic values before form submission.
* **Validate and provide clear feedback:** Always validate numeric input and show specific error messages that explain what went wrong and how to fix it. Generic error messages don't help merchants understand what value to enter.

***

## Limitations

* Setting `inputMode` suggests a keyboard layout on mobile but doesn't prevent merchants from entering non-numeric characters. Always validate input values in your `change` event handler.

***


---

## Source: ordered-list.md

# Ordered list

The ordered list component displays a numbered list of related items in a specific sequence. Use ordered list to present step-by-step instructions, ranked items, procedures, or any content where order and sequence matter to understanding.

Ordered lists automatically number items and support nested lists for hierarchical content organization. For items where order doesn't matter, use [unordered list](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/unordered-list).

#### Use cases

* **Numbered lists:** Display content in numbered list format.
* **Sequential steps:** Present sequential steps or instructions.
* **Ranked items:** Show ranked or prioritized items in order.
* **Structured content:** Organize content with semantic ordered lists.

### Slots

The ordered list component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The list entries displayed within the ordered list, where each item is numbered sequentially. Only accepts list item components as children. Each list item represents a single numbered entry in the sequence.

***

## List item

The list item component represents a single entry within an ordered list or unordered list. Use list item to structure individual points, steps, or items within a list, with each item automatically receiving appropriate list markers (bullets or numbers) from its parent list.

List item must be used as a direct child of ordered list or unordered list components. Each list item can contain text, inline formatting, or other components to create rich list content.

* **declare class ListItem extends PreactCustomElement implements ListItemProps { constructor(); }**

### Slots

The list item component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the list item, which represents a single entry in an ordered or unordered list.

***

## Examples

### Add a numbered step list

Create a numbered list of sequential steps. This example shows a basic ordered list with three setup instructions.

## html

```html
<s-ordered-list>
  <s-list-item>Add products to your catalog</s-list-item>
  <s-list-item>Set up payment methods</s-list-item>
  <s-list-item>Configure shipping zones</s-list-item>
</s-ordered-list>
```

### Create nested steps with sub-instructions

Nest ordered lists inside list items to break down complex steps into sub-steps. This example shows a product setup workflow where the first step has nested instructions.

## html

```html
<s-ordered-list>
  <s-list-item>
    Create product listing with title and description
    <s-ordered-list>
      <s-list-item>Add high-quality product images</s-list-item>
      <s-list-item>Set SEO title and meta description</s-list-item>
    </s-ordered-list>
  </s-list-item>
  <s-list-item>Configure pricing and inventory tracking</s-list-item>
  <s-list-item>Set up product variants (size, color, material)</s-list-item>
  <s-list-item>Enable inventory tracking and set stock levels</s-list-item>
  <s-list-item>Review and publish product to storefront</s-list-item>
</s-ordered-list>
```

***

## Best practices

* **Use when order matters:** Ordered lists communicate sequence, priority, or ranking. Use them for step-by-step instructions, prioritized recommendations, or any content where the numbering provides meaningful information. When order doesn't matter, use [unordered list](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/unordered-list) instead.
* **Keep items parallel in structure:** Consistent grammar and structure across list items makes content easier to scan and understand. Mixing different writing styles within a list creates cognitive friction for readers.
* **Write concise items:** List items work best as brief, scannable content. When items become long or complex, they lose the clarity and efficiency that makes lists valuable. Consider restructuring long items into separate sections.
* **Limit nesting depth:** Nested lists help organize hierarchical content, but deep nesting becomes difficult to follow. When you find yourself nesting beyond two levels, the content structure might be too complex for a list format.

***

## Limitations

* The component doesn't support custom numbering styles (like Roman numerals, letters, or custom start numbers). All ordered lists use standard decimal numbering (1, 2, 3). If you need alternative numbering schemes, you'll need to create custom list styling.

***


---

## Source: page.md

# Page

The page component provides a styled page layout within your app, including breadcrumbs, page actions, and content areas with automatic spacing.

Use page when you need a complete page layout with Polaris styling. For apps that need to set the Shopify admin's native title bar (title, breadcrumbs, actions) without a styled page layout, use the [title bar](https://shopify.dev/docs/api/app-home/app-bridge-web-components/title-bar) App Bridge component instead.

#### Use cases

* **App layouts:** Use as the main container for your app's primary interface with automatic spacing and preset layouts.
* **Resource management:** Create resource management pages with headings, primary actions, and secondary navigation.
* **Settings pages:** Build settings or configuration pages with structured content and aside panels.
* **Detail views:** Display resource detail pages with breadcrumb navigation and contextual actions.

***

## Properties

Use as the outer wrapper of a page.

* **inline​Size**

  **"small" | "base" | "large"**

  **Default: 'base'**

  **required**

  The inline size of the page

  * `base` corresponds to a set default inline size
  * `large` full width with whitespace

* **heading**

  **string**

  **required**

  The main page heading

### Slots

The page component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **aside**

  **HTMLElement**

  The content to display in the aside section of the page.

  This slot is only rendered when `inlineSize` is "base".

* **breadcrumb-actions**

  **HTMLElement**

  The navigation back actions for the page.

  Only accepts link components.

* **children**

  **HTMLElement**

  The main page content displayed within the page component, which serves as the primary container for the page's information and interface elements.

* **primary-action**

  **HTMLElement**

  The primary action for the page.

  Only accepts a single button component with a `variant` of `primary`.

* **secondary-actions**

  **HTMLElement**

  The secondary actions for the page.

  Only accepts button group and button components with a `variant` of `secondary` or `auto`.

***

## Examples

### Organize content with sections

Create a consistent page structure with automatic spacing. This example combines a heading with organized content sections.

## html

```html
<s-page heading="Products">
  <s-section>
    <s-text>Hello World</s-text>
  </s-section>
</s-page>
```

### Use small width for forms

Create a focused layout for forms and simple workflows. This example uses the `inlineSize="small"` setting for narrower content.

## html

```html
<s-page heading="Store settings" inline-size="small">
  <s-section>
    <s-stack gap="base">
      <s-text>Configure your basic store preferences.</s-text>
      <s-text-field label="Store name"></s-text-field>
      <s-button variant="primary">Save</s-button>
    </s-stack>
  </s-section>
</s-page>
```

### Use large width for dashboards

Display data-rich content like dashboards or analytics. This example uses the `inlineSize="large"` setting for wider layouts.

## html

```html
<s-page heading="Store analytics" inline-size="large">
  <s-section>
    <s-stack gap="base">
      <s-text>Monitor your store performance across all channels.</s-text>
      <s-grid>
        <s-grid-item>
          <s-box
            padding="base"
            background="base"
            borderWidth="base"
            borderColor="base"
            borderRadius="base"
          >
            <s-heading>Sales</s-heading>
            <s-text type="strong">$12,456</s-text>
          </s-box>
        </s-grid-item>
        <s-grid-item>
          <s-box
            padding="base"
            background="base"
            borderWidth="base"
            borderColor="base"
            borderRadius="base"
          >
            <s-heading>Orders</s-heading>
            <s-text type="strong">145</s-text>
          </s-box>
        </s-grid-item>
      </s-grid>
    </s-stack>
  </s-section>
</s-page>
```

### Add breadcrumb navigation

Help merchants understand where they are in your app. This example adds a breadcrumb link back to a parent page.

## html

```html
<s-page heading="Edit Product" inline-size="base">
  <s-link slot="breadcrumb-actions" href="/products">Products</s-link>
  <s-link slot="breadcrumb-actions" href="/products/123">Acme Widget</s-link>
  <s-section>
    <s-text>Update your product information and settings.</s-text>
  </s-section>
</s-page>
```

### Add page actions

Provide quick access to common operations from the page header. This example adds primary and secondary action buttons.

## html

```html
<s-page heading="Products" inline-size="base">
  <s-button slot="secondary-actions">Preview</s-button>
  <s-button slot="secondary-actions">Duplicate</s-button>
  <s-button slot="primary-action" variant="primary">Save</s-button>
  <s-section>
    <s-text>Manage your products and organize your catalog.</s-text>
  </s-section>
</s-page>
```

### Edit page with all slots

Combine all page features for complex editing workflows. This example integrates breadcrumbs, actions, form content, and an aside panel.

## html

```html
<s-page heading="Edit product" inlineSize="base">
  <s-link slot="breadcrumb-actions" href="/products">Products</s-link>


  <s-button slot="primary-action" variant="primary" id="save-btn" disabled>Save</s-button>
  <s-button slot="secondary-actions">Preview</s-button>
  <s-button slot="secondary-actions" tone="critical">Delete</s-button>


  <s-section>
    <s-stack direction="block" gap="base">
      <s-text-field label="Title" name="title" value="Blue T-Shirt" required></s-text-field>
      <s-text-area label="Description" name="description" rows="4"></s-text-area>
      <s-number-field label="Price" name="price"></s-number-field>
    </s-stack>
  </s-section>


  <s-box slot="aside">
    <s-section>
      <s-stack direction="block" gap="base">
        <s-heading>Status</s-heading>
        <s-select label="Status" name="status">
          <option value="draft">Draft</option>
          <option value="active">Active</option>
        </s-select>
      </s-stack>
    </s-section>
  </s-box>
</s-page>


<script>
  const form = document.querySelector('s-section');
  const saveBtn = document.getElementById('save-btn');


  form.addEventListener('input', () => {
    saveBtn.disabled = false;
  });
</script>
```

***

## Best practices

* Always provide a title that describes the current page.
* Include breadcrumbs when the page is part of a flow.
* Include page actions in the header only if they are relevant to the entire page.
* Include no more than one primary action and 3 secondary actions per page.
* Don't include any actions at the bottom of the page.

***

## Limitations

* The `inlineSize` property only accepts `small`, `base` (default), or `large` values.
* Breadcrumb actions only support link and button components.
* The `aside` slot is only visible when `inlineSize` is set to `base`.

***


---

## Source: paragraph.md

# Paragraph

The paragraph component displays blocks of text content and can contain inline elements like buttons, links, or emphasized text. Use paragraph to present standalone blocks of readable content, descriptions, or explanatory text.

Paragraphs support alignment options and can wrap inline components to create rich, formatted content blocks. For inline text styling, use [text](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/text).

#### Use cases

* **Long descriptions:** Display longer text content with proper paragraph formatting.
* **Help documentation:** Provide detailed explanations or instructions for features.
* **Informational text:** Present multi-line information, guidelines, or policies.
* **Content blocks:** Create readable content blocks with proper typography.

***

## Properties

Configure the following properties on the paragraph component.

* **font​Variant​Numeric**

  **"auto" | "normal" | "tabular-nums"**

  **Default: 'auto'**

  **required**

  The rendering style for numbers in the font.

  * `auto`: Inherits the setting from the parent element.
  * `normal`: Uses the font's default numeric glyphs.
  * `tabular-nums`: Uses fixed-width numeric glyphs, ensuring numbers align vertically in tables or lists.

  Learn more about the [font-variant-numeric property](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric).

* **line​Clamp**

  **number**

  **Default: Infinity - no truncation is applied**

  **required**

  The maximum number of lines to display before truncating the text content.

  Learn more about the [-webkit-line-clamp property](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp).

* **tone**

  **"info" | "success" | "warning" | "critical" | "caution"**

  **Default: 'auto'**

  **required**

  The semantic tone that's applied to the paragraph text, which changes its color to convey meaning.

  * `info`: Informational content or helpful tips (blue).
  * `success`: Positive outcomes or successful states (green).
  * `warning`: Important warnings about potential issues (orange).
  * `critical`: Urgent problems or destructive actions (red).
  * `caution`: Advisory notices that need attention (yellow).

* **color**

  **"base" | "subdued"**

  **Default: 'base'**

  **required**

  The color emphasis level that controls visual intensity.

  * `base`: Primary color for body text, standard UI elements, and general content with good readability.
  * `subdued`: Deemphasized color for secondary text, supporting labels, and less critical interface elements.

* **dir**

  **"" | "auto" | "ltr" | "rtl"**

  **Default: ''**

  **required**

  Indicates the directionality of the element’s text.

  * `""`: The direction is inherited from parent elements (equivalent to not setting the attribute).
  * `auto`: The user agent determines the direction based on the content.
  * `ltr`: The languages written from left to right (such as English).
  * `rtl`: The languages written from right to left (such as Arabic).

  Learn more about the [dir attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir).

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

### Slots

The paragraph component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The paragraph text content displayed within the paragraph component, which presents a block of related text with appropriate styling.

***

## Examples

### Add a basic paragraph

Create a paragraph for body text content. This example shows the basic paragraph component using default styling.

## html

```html
<s-paragraph>
  Shopify POS is the easiest way to sell your products in person. Available for
  iPad, iPhone, and Android.
</s-paragraph>
```

### Communicate status with tones

Apply semantic tones to convey different types of information through color. This example shows all five tones—`info`, `success`, `caution`, `warning`, and `critical`—for common merchant-facing messages.

## html

```html
<s-section>
  <s-paragraph tone="info" color="base">
    Your order will be processed within 2-3 business days.
  </s-paragraph>


  <s-paragraph tone="success" color="base">
    Payment successfully processed.
  </s-paragraph>


  <s-paragraph tone="caution" color="base">
    Review shipping address before processing.
  </s-paragraph>


  <s-paragraph tone="warning" color="base">
    Inventory levels are running low for this product.
  </s-paragraph>


  <s-paragraph tone="critical" color="base">
    This order requires immediate attention due to shipping delays.
  </s-paragraph>
</s-section>
```

### Truncate long text with line clamping

Limit the number of visible lines in a paragraph using the `lineClamp` property. This example shows a product description truncated to a single line with an ellipsis in a constrained container.

## html

```html
<s-box inlineSize="300px">
  <s-paragraph lineClamp="1">
    Premium organic cotton t-shirt featuring sustainable manufacturing
    processes, ethically sourced materials, and carbon-neutral shipping.
    Available in multiple colors and sizes with customization options for your
    brand.
  </s-paragraph>
</s-box>
```

### Align numbers with tabular formatting

Use `fontVariantNumeric` set to tabular-nums to render numbers with consistent widths for even alignment. This example shows tabular number formatting for financial data.

## html

```html
<s-paragraph fontVariantNumeric="tabular-nums">
  Orders: 1,234 Revenue: $45,678.90 Customers: 890
</s-paragraph>
```

### Add screen-reader-only text

Use the `accessibilityVisibility` property to create text that is only available to screen readers. This example shows a paragraph providing sort context for a table that assistive technologies can read.

## html

```html
<s-paragraph accessibilityVisibility="exclusive">
  Table sorted by date, newest first.
</s-paragraph>
```

### De-emphasize secondary text with subdued color

Set the `color` property to `subdued` for secondary information like helper text, disclaimers, and supplementary descriptions. This example shows a subdued paragraph providing guidance below a form action.

## html

```html
<s-paragraph color="subdued">
  Changes will take effect the next time the customer visits your store.
</s-paragraph>
```

### Render right-to-left text

Set the `dir` property to rtl for right-to-left languages like Arabic and Hebrew. This example shows a paragraph rendered in Arabic with right-to-left text direction.

## html

```html
<s-paragraph dir="rtl">
  محتوى النص باللغة العربية
</s-paragraph>
```

***

## Best practices

* **Write in short, scannable blocks:** Keep paragraphs to 2-4 sentences to improve readability. Merchants scan more than they read, so break long content into digestible chunks. Use plain language and avoid jargon.
* **Apply tones to communicate intent:** Use semantic tones like critical for errors, caution for warnings, and success for confirmations. Tones help merchants quickly understand the nature of information, but don't rely on color alone—pair with clear language.
* **Consider accessibility in all contexts:** Use screen-reader-only text to provide context that sighted merchants get from layout or icons. Make sure tone colors have sufficient contrast for readability.
* **Use line clamping strategically:** Line clamping helps manage space in constrained layouts like cards or previews, but truncated content should never hide critical information.

***

## Limitations

* Paragraphs render as block-level elements with spacing above and below. This spacing is designed for body content and might create unwanted gaps in tightly packed layouts.
* Line clamping truncates text visually but doesn't provide tooltips or expandable content. Truncated information isn't fully accessible unless you provide an alternative way to view the complete text.
* Tone colors are optimized for light backgrounds. Using toned paragraphs on dark or colored backgrounds might result in insufficient contrast for accessibility.

***


---

## Source: password-field.md

# Password field

The password field component securely collects sensitive information from users. Use password field for password entry, where input characters are automatically masked for privacy.

Password fields support validation, help text, and accessibility features to create secure and user-friendly authentication experiences. For general text input, use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field).

#### Use cases

* **API credentials:** Collect API keys or secret tokens for third-party integrations.
* **Secure configuration:** Capture sensitive configuration values that should be masked.
* **Authentication:** Implement authentication workflows requiring password entry.
* **Encryption keys:** Collect encryption keys or other sensitive credentials securely.

***

## Properties

Configure the following properties on the password field component.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **value**

  **string**

  **required**

  The current password value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input. The value is masked in the UI for security.

* **autocomplete**

  **"on" | "off" | PasswordAutocompleteField | \`section-${string} current-password\` | \`section-${string} new-password\` | "shipping current-password" | "shipping new-password" | "billing current-password" | "billing new-password" | \`section-${string} shipping current-password\` | \`section-${string} shipping new-password\` | \`section-${string} billing current-password\` | \`section-${string} billing new-password\`**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### PasswordAutocompleteField

Represents autocomplete values that are valid for password input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for password inputs. Available values: - \`current-password\` - Existing password for login or authentication - \`new-password\` - New password when creating an account or changing password

```ts
'current-password' | 'new-password'
```

### Events

The password field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the password field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the password field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the password field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the password field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Collect a password

Securely collect sensitive credentials from users. This example pairs a label with masked input.

## html

```html
<s-password-field
  label="Password"
  placeholder="Enter your password"
  details="Must be at least 8 characters long"
  minLength="8"
></s-password-field>
```

### Set validation rules

Enforce password requirements before submission. This example configures a required field with minimum length validation and autocomplete for new passwords.

## html

```html
<s-password-field
  label="Password"
  name="password"
  required
  minLength="8"
  autocomplete="new-password"
></s-password-field>
```

### Show validation errors

Communicate password problems clearly to users. This example displays an error message when the password doesn't meet length requirements.

## html

```html
<s-password-field
  label="Password"
  name="password"
  error="Password must be at least 8 characters"
  minLength="8"
  autocomplete="new-password"
></s-password-field>
```

### Add helper text

Help users understand password requirements upfront. This example adds helper text beneath the field explaining what makes a valid password.

## html

```html
<s-password-field
  label="Create password"
  name="new-password"
  details="Password must be at least 8 characters and include uppercase, lowercase, and numbers"
  minLength="8"
  autocomplete="new-password"
></s-password-field>
```

### Build a login form

Create a complete authentication form. This example combines a password field with an email field for login or registration.

## html

```html
<s-stack gap="base">
  <s-email-field
    label="Email"
    name="email"
    autocomplete="email"
    required
  ></s-email-field>
  <s-password-field
    label="Password"
    name="password"
    autocomplete="current-password"
    required
  ></s-password-field>
</s-stack>
```

### Display a requirement checklist

Display a password requirements checklist alongside the field. This example lists requirements like character length and case requirements.

## html

```html
<s-stack gap="large-100">
  <s-password-field
    label="Create password"
    name="password"
    value="example-password"
    autocomplete="new-password"
    required
  ></s-password-field>
  <s-stack gap="small-200">
    <s-text tone="success">✓ At least 8 characters</s-text>
    <s-text color="subdued">○ Contains uppercase letter</s-text>
    <s-text color="subdued">○ Contains lowercase letter</s-text>
    <s-text color="subdued">○ Contains number</s-text>
  </s-stack>
</s-stack>
```

***

## Best practices

* **Support password managers:** Ensure the component works correctly with password managers by setting appropriate autocomplete values. Password managers help merchants create and store strong passwords, improving overall security.
* **Communicate requirements clearly:** Show all password requirements before merchants start typing, not after they've already entered an invalid password. This prevents frustration and reduces form abandonment.
* **Provide helpful feedback for password creation:** When merchants create new passwords, show real-time strength feedback and explain what would make their password stronger. Help them understand security trade-offs rather than just enforcing arbitrary rules.
* **Never block paste functionality:** Merchants rely on password managers and other tools that use paste. Blocking paste forces merchants toward weaker passwords they can remember and type manually.
* **Validate server-side:** Always validate passwords on the server. Client-side constraints can be bypassed by password managers, browser extensions, or merchants with developer tools. Use client-side validation for immediate feedback, not security.

***

## Limitations

* The component doesn't include a built-in show/hide password toggle. If you need this feature (recommended for better UX), you must implement it yourself by conditionally switching between a password field and a text field.

***


---

## Source: popover.md

# Popover

The popover component displays contextual content in an overlay triggered by a button using the [`commandFor`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#commandfor) attribute. Use for secondary actions, settings, or information that doesn't require a full modal.

For interactions that need more space or user focus, such as confirmations or complex forms, use [modal](https://shopify.dev/docs/api/app-home/polaris-web-components/overlays/modal) instead.

#### Use cases

* **Contextual menus:** Display additional options or actions in an overlay triggered by a button.
* **Filter controls:** Present filter options in a popover to save screen space while keeping controls accessible.
* **Extended help:** Show detailed help content or explanations in a popover triggered by an info button.
* **Quick actions:** Provide quick action panels that appear on demand without navigating away from the current view.

***

## Properties

Configure the following properties on the popover component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about the [block-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

  * `SizeUnits`: Specific size values in pixels, percentages, or zero for precise control.
  * `auto`: Automatically sizes based on content and layout constraints.

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum vertical size of the element in standard layouts (min-height in left-to-right or right-to-left writing modes).

  Prevents the element from becoming smaller than this size along the block axis.

  Learn more about the [min-block-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum vertical size of the element in standard layouts (max-height in left-to-right or right-to-left writing modes).

  Prevents the element from becoming larger than this size along the block axis.

  Learn more about the [max-block-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The horizontal size of the element in standard layouts (width in left-to-right or right-to-left writing modes).

  Inline size adjusts based on the writing direction: in horizontal layouts, it controls the width; in vertical layouts, it controls the height. This ensures consistent behavior across different text directions.

  Learn more about the [inline-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

  * `SizeUnits`: Specific size values in pixels, percentages, or zero for precise control.
  * `auto`: Automatically sizes based on content and layout constraints.

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum horizontal size of the element in standard layouts (min-width in left-to-right or right-to-left writing modes).

  Prevents the element from becoming smaller than this size along the inline axis.

  Learn more about the [min-inline-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum horizontal size of the element in standard layouts (max-width in left-to-right or right-to-left writing modes).

  Prevents the element from becoming larger than this size along the inline axis.

  Learn more about the [max-inline-size property](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

### SizeUnitsOrAuto

Represents size values that can also be set to \`auto\` for automatic sizing. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`auto\`: Automatically sizes based on content and layout constraints.

```ts
SizeUnits | 'auto'
```

### SizeUnits

Represents size values in pixels, percentages, or zero. - \`${number}px\`: Absolute size in pixels for fixed dimensions (such as \`100px\`, \`24px\`). - \`${number}%\`: Relative size as a percentage of the parent container (such as \`50%\`, \`100%\`). - \`0\`: Zero size, equivalent to no dimension.

```ts
`${number}px` | `${number}%` | `0`
```

### SizeUnitsOrNone

Represents size values that can also be set to \`none\` to remove the size constraint. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`none\`: No size constraint, allowing unlimited growth.

```ts
SizeUnits | 'none'
```

### Events

The popover component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **afterhide**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired after the popover is hidden.

* **aftershow**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired after the popover is shown.

* **aftertoggle**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired after the popover is toggled.

* **hide**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired when the popover is hidden.

* **show**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired when the popover is shown.

* **toggle**

  **CallbackEventListener\<TTagName> | null**

  **required**

  A callback fired when the popover is toggled.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The popover component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the popover component, which appears in an overlay positioned relative to its trigger element.

***

## Examples

### Show a menu of actions

Show contextual options without navigating away from the current page. This example presents an action menu with edit and delete options.

## html

```html
<s-button commandFor="product-options-popover">Product options</s-button>


<s-popover id="product-options-popover">
  <s-stack direction="block">
    <s-button variant="tertiary">Import</s-button>
    <s-button variant="tertiary">Export</s-button>
  </s-stack>
</s-popover>
```

### Display notification list

Surface time-sensitive information on demand. This example displays a notification list with order, inventory, and payment alerts.

## html

```html
<s-button commandFor="notifications-popover" icon="notification">
  Notifications
</s-button>


<s-popover id="notifications-popover">
  <s-box padding="base">
    <s-stack gap="small-200">
      <s-stack gap="small">
        <s-heading>New order received</s-heading>
        <s-paragraph color="subdued">
          Order #1234 was placed 5 minutes ago
        </s-paragraph>
      </s-stack>


      <s-divider />


      <s-stack gap="small">
        <s-heading>Low inventory alert</s-heading>
        <s-paragraph color="subdued">
          3 products are running low on stock
        </s-paragraph>
      </s-stack>


      <s-divider />


      <s-stack gap="small">
        <s-heading>Payment processed</s-heading>
        <s-paragraph color="subdued">
          $250.00 payment confirmed for order #1230
        </s-paragraph>
      </s-stack>
    </s-stack>
  </s-box>
</s-popover>
```

### Configure table display options

Let merchants customize their view without leaving the page. This example presents a column visibility picker with an apply button.

## html

```html
<s-button commandFor="table-settings-popover" icon="settings">
  Columns
</s-button>


<s-popover id="table-settings-popover">
  <s-box padding="base">
    <s-stack gap="small-200">
      <s-stack gap="small">
        <s-heading>Choose columns to display</s-heading>
        <s-choice-list label="Select columns to display">
          <s-choice value="sku" selected>Sku</s-choice>
          <s-choice value="inventory" selected>Inventory</s-choice>
          <s-choice value="price" selected>Price</s-choice>
          <s-choice value="vendor">Vendor</s-choice>
          <s-choice value="type">Product type</s-choice>
        </s-choice-list>
      </s-stack>
      <s-button variant="primary">Apply changes</s-button>
    </s-stack>
  </s-box>
</s-popover>
```

### Show inventory details

Show supplementary information without cluttering the main view. This example displays stock levels across multiple warehouse locations.

## html

```html
<s-button commandFor="stock-popover" icon="info">
  Stock details
</s-button>


<s-popover id="stock-popover">
  <s-box padding="base">
    <s-stack gap="small">
      <s-stack gap="small-200">
        <s-stack direction="inline" justifyContent="space-between">
          <s-text color="subdued">Available</s-text>
          <s-text>127 units</s-text>
        </s-stack>


        <s-stack direction="inline" justifyContent="space-between">
          <s-text color="subdued">Reserved</s-text>
          <s-text>15 units</s-text>
        </s-stack>


        <s-stack direction="inline" justifyContent="space-between">
          <s-text color="subdued">In transit</s-text>
          <s-text>50 units</s-text>
        </s-stack>
      </s-stack>


      <s-divider />


      <s-stack direction="inline" justifyContent="space-between">
        <s-text>Total stock</s-text>
        <s-text>192 units</s-text>
      </s-stack>


      <s-button variant="secondary">View full inventory report</s-button>
    </s-stack>
  </s-box>
</s-popover>
```

### Filter with apply and clear

Build inline filtering without navigating to a separate page. This example combines a choice list with apply and clear buttons, plus dynamic trigger text.

## html

```html
<s-button commandFor="filter-popover" id="filter-btn">Filter</s-button>


<s-popover id="filter-popover" inlineSize="250px">
  <s-box padding="base">
    <s-stack direction="block" gap="base">
      <s-heading>Filter by status</s-heading>


      <s-choice-list id="status-filter" name="status">
        <s-choice value="all" selected>All products</s-choice>
        <s-choice value="active">Active</s-choice>
        <s-choice value="draft">Draft</s-choice>
      </s-choice-list>


      <s-stack direction="inline" gap="base">
        <s-button variant="primary" id="apply-filter" commandFor="filter-popover" command="--hide">Apply</s-button>
        <s-button id="clear-filter" commandFor="filter-popover" command="--hide">Clear</s-button>
      </s-stack>
    </s-stack>
  </s-box>
</s-popover>


<script>
  const filterBtn = document.getElementById('filter-btn');
  const choiceList = document.getElementById('status-filter');


  document.getElementById('apply-filter').addEventListener('click', () => {
    const selected = choiceList.value;
    filterBtn.textContent = selected !== 'all' ? `Filter: ${selected}` : 'Filter';
  });


  document.getElementById('clear-filter').addEventListener('click', () => {
    choiceList.value = 'all';
    filterBtn.textContent = 'Filter';
  });
</script>
```

***

## Best practices

* Use for secondary or less important information and actions since they're hidden until triggered.
* Contain actions that share a relationship to each other.
* Be triggered by a clearly labeled default or tertiary button.

***

## Limitations

* Popovers can only be opened by user interaction, not programmatically on page load.
* The popover position is determined by the trigger button and cannot be manually overridden.
* Content within the popover does not scroll automatically; use box or section for internal scrolling if needed.

***


---

## Source: query-container.md

# Query container

The query container component establishes a container query context for responsive design. Use query container to define an element as a containment context, enabling child components or styles to adapt based on the container's size rather than viewport width.

Query containers support modern responsive patterns where components respond to their container dimensions, creating more flexible and reusable layouts.

#### Use cases

* **Responsive breakpoints:** Define container query contexts so child components adapt to available space.
* **Adaptive layouts:** Build layouts that change padding, columns, or visibility based on container width.
* **Named containers:** Target specific containers in responsive value strings using `containerName`.
* **Component-level responsiveness:** Enable responsive behavior scoped to a container rather than the viewport.

***

## Properties

Configure the following properties on the query container component.

* **container​Name**

  **string**

  **Default: ''**

  **required**

  An identifier for this container that you can reference in CSS container queries to apply styles based on this specific container's size.

  All query container components automatically receive a container name of `s-default`. You can omit the container name in your queries, so `@container (inline-size <= 300px)` is equivalent to `@container s-default (inline-size <= 300px)`.

  When you provide a custom `containerName`, it's added alongside `s-default`. For example, `containerName="product-card"` results in `s-default product-card` being set on the `container-name` CSS property, allowing you to target this container with `@container product-card (inline-size <= 300px)`.

  Learn more about the [container-name property](https://developer.mozilla.org/en-US/docs/Web/CSS/container-name).

### Slots

The query container component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the query container component, which enables container queries for responsive styling based on the container's size rather than the viewport.

***

## Examples

### Add a responsive container

Wrap content in a query container to enable responsive styling based on the container's width. This example shows a box whose padding changes when the container exceeds 500px.

## html

```html
<s-query-container>
  <s-box
    padding="@container (inline-size > 500px) large-500, none"
    background="strong"
  >
    Padding is applied when the inline-size '>' 500px
  </s-box>
</s-query-container>
```

### Target a named container for responsive queries

Use the `containerName` property to target a specific query container when multiple containers are present. This example shows the same named container at two different widths (375px and 450px) to demonstrate how the responsive padding changes at the 400px breakpoint.

## html

```html
<s-box inlineSize="375px">
  <s-query-container id="product-section" containerName="product">
    <s-box padding="@container product (inline-size > 400px) large-500, none">
      <s-text>Padding is different depending on the container size</s-text>
    </s-box>
  </s-query-container>
</s-box>


<s-box inlineSize="450px">
  <s-query-container id="product-section" containerName="product">
    <s-box padding="@container product (inline-size > 400px) large-500, none">
      <s-text>Padding is different depending on the container size</s-text>
    </s-box>
  </s-query-container>
</s-box>
```

***

## Best practices

* **Use for component-level responsiveness:** Query containers allow components to adapt based on their container size rather than viewport size. This is valuable for components that appear in different contexts with varying widths, like a product card that might appear in a sidebar or main content area.
* **Name containers when you have multiple:** When you have multiple query container components and need to target specific ones with different queries, provide descriptive container names. Without names, all containers respond to the same queries.
* **Understand the relationship with CSS:** query container establishes the containment context, but you must write the actual container query CSS rules. The component doesn't automatically make content responsive - it enables you to write responsive CSS.
* **Consider performance impact:** Each query container adds browser work to track container dimensions and apply conditional styles. Use them where you need container-based responsiveness, not as a wrapper for every element.

***

## Limitations

* The query container component doesn't expose the container's current dimensions to JavaScript. It's purely for enabling CSS container queries. If you need to access container dimensions programmatically, you'll need to use the [Resize Observer API](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) directly.

***


---

## Source: search-field.md

# Search field

The search field component captures search terms for filtering and search functionality. Use it to enable inline search within specific sections or lists, like filtering products or searching customers. For general text input, use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field).

#### Use cases

* **Inline search:** Enable search within specific sections or data sets.
* **Filter input:** Provide search input for filtering lists or tables in real-time.
* **Quick find:** Implement quick find functionality for products, customers, or orders.
* **Contextual search:** Create search fields scoped to specific contexts or resources.

***

## Search​Field

Configure the following properties on the search field component.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **value**

  **string**

  **required**

  The current search query value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input.

* **autocomplete**

  **"on" | "off" | TextAutocompleteField | \`section-${string} one-time-code\` | "shipping one-time-code" | "billing one-time-code" | \`section-${string} shipping one-time-code\` | \`section-${string} billing one-time-code\` | \`section-${string} language\` | \`section-${string} organization\` | \`section-${string} name\` | ... 141...**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### TextAutocompleteField

Represents autocomplete values that are valid for text input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for text-based inputs. Available values: - \`name\` - Full name - \`given-name\` - First name - \`additional-name\` - Middle name - \`family-name\` - Last name - \`nickname\` - Nickname or handle - \`username\` - Username for login - \`honorific-prefix\` - Name prefix (Mr., Mrs., Dr.) - \`honorific-suffix\` - Name suffix (Jr., Sr., III) - \`organization\` - Company or organization name - \`organization-title\` - Job title or position - \`address-line1\` - Street address (first line) - \`address-line2\` - Street address (second line) - \`address-line3\` - Street address (third line) - \`address-level1\` - State or province - \`address-level2\` - City or town - \`address-level3\` - District or locality - \`address-level4\` - Neighborhood or suburb - \`street-address\` - Complete street address (multi-line) - \`postal-code\` - Postal or ZIP code - \`country\` - Country code (US, CA, GB) - \`country-name\` - Country name (United States, Canada) - \`language\` - Preferred language - \`sex\` - Gender or sex - \`one-time-code\` - One-time codes for authentication - \`transaction-currency\` - Currency code (USD, EUR, GBP) - \`cc-name\` - Name on credit card - \`cc-given-name\` - First name on credit card - \`cc-additional-name\` - Middle name on credit card - \`cc-family-name\` - Last name on credit card - \`cc-type\` - Credit card type (Visa, Mastercard)

```ts
'language' | 'organization' | 'name' | 'additional-name' | 'address-level1' | 'address-level2' | 'address-level3' | 'address-level4' | 'address-line1' | 'address-line2' | 'address-line3' | 'country-name' | 'country' | 'family-name' | 'given-name' | 'honorific-prefix' | 'honorific-suffix' | 'nickname' | 'one-time-code' | 'organization-title' | 'postal-code' | 'sex' | 'street-address' | 'transaction-currency' | 'username' | 'cc-additional-name' | 'cc-family-name' | 'cc-given-name' | 'cc-name' | 'cc-type'
```

### Events

The search field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the search field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the search field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the search field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the search field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic search field

Add a search input so merchants can find items quickly. This example shows a search field with a visually hidden label and placeholder text.

## html

```html
<s-search-field
  label="Search"
  labelAccessibilityVisibility="exclusive"
  placeholder="Search items"
></s-search-field>
```

### Show a search error

Display an error message when a search query is invalid or encounters a problem. This example shows a search field with a pre-filled query and a static error message.

## html

```html
<s-search-field
  label="Search orders"
  name="orderSearch"
  error="No results found"
  value="xyz123"
></s-search-field>
```

### Disable a search field

Disable a search field to prevent interaction when search is temporarily unavailable. This example shows a disabled search field with placeholder text explaining the state.

## html

```html
<s-search-field
  label="Search customers"
  name="customerSearch"
  disabled
  placeholder="Search is currently unavailable"
></s-search-field>
```

### Set character length limits

Set minimum and maximum character lengths to control the search query length. This example shows a search field that requires at least 3 characters and allows up to 50.

## html

```html
<s-search-field
  label="Search collections"
  name="collectionSearch"
  minLength="3"
  maxLength="50"
  placeholder="Enter at least 3 characters"
></s-search-field>
```

***

## Best practices

* **Use for inline search:** Choose the component for filtering content within specific sections or lists. For global navigation or complex multi-step searches, use a more robust search pattern.
* **Make the search scope clear:** Users need to understand what they're searching through. Use specific labels and placeholders that explain what content will be searched and what attributes they can search by.
* **Provide immediate feedback:** Show search results or filtered content as merchants type when possible. Immediate feedback helps merchants refine their search query and builds confidence in the search functionality.
* **Handle empty states gracefully:** When the search field is cleared or returns no results, show appropriate messaging. For cleared searches, restore the full content list. For no results, suggest alternative actions or broaden the search criteria.
* **Set appropriate search thresholds:** Prevent searches that would return overwhelming or meaningless results. Starting searches after 2-3 characters gives the system enough information to provide useful results.

***


---

## Source: section.md

# Section

The section component groups related content into clearly-defined thematic areas with consistent styling and structure. Use section to organize page content into logical blocks, each with its own heading and visual container.

Sections automatically adapt their styling based on nesting depth and adjust heading levels to maintain meaningful, accessible page hierarchies. For simple visual separation without headings, use [divider](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/divider).

#### Use cases

* **Content grouping:** Group related content with automatic semantic heading levels.
* **Form organization:** Organize complex forms into logical, visually distinct sections.
* **Nested structure:** Create nested sections for hierarchical content organization.
* **Contextual styling:** Benefit from context-aware section styling controlled by Shopify.

***

## Properties

Configure the following properties on the section component.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **heading**

  **string**

  **required**

  The heading text displayed at the top of the section. This heading provides a title for the section's content and automatically uses the appropriate semantic heading level (h2, h3, h4) based on nesting depth to maintain proper document structure.

* **padding**

  **"base" | "none"**

  **Default: 'base'**

  **required**

  The padding applied to all edges of the element.

  * `base`: applies padding that is appropriate for the element. Note that it might result in no padding if this is the right design decision in a particular context.
  * `none`: removes all padding from the element. This can be useful when elements inside the section need to span to the edge of the section. For example, a full-width image. In this case, rely on `s-box` with a padding of 'base' to bring back the desired padding for the rest of the content.

### Slots

The section component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the section component, which groups related elements together in a logical unit with an optional heading.

***

## Examples

### Add a content section with a heading

Create a section with a heading to group related content. This example shows a basic section with a title and description text.

## html

```html
<s-section heading="Online store dashboard">
  <s-paragraph>View a summary of your online store’s performance.</s-paragraph>
</s-section>
```

### Group form fields in a section

Use a section with a heading and form fields to group related inputs. This example shows a customer information form with text and email fields inside a top-level section.

## html

```html
<!-- Level 1 section - elevated with shadow on desktop -->
<s-section heading="Customer information">
  <s-text-field label="First name" value="John"></s-text-field>
  <s-text-field label="Last name" value="Doe"></s-text-field>
  <s-email-field label="Email" value="john@example.com"></s-email-field>
</s-section>
```

### Create nested sections with automatic visual hierarchy

Nest sections to create visual and semantic hierarchy that automatically adjusts heading levels and styling. This example shows three levels of nesting for order details, customer information, and a billing address.

## html

```html
<s-stack gap="base">
  <!-- Level 1 section -->
  <s-section heading="Order details">
    <s-paragraph>Order #1234 placed on January 15, 2024</s-paragraph>


    <!-- Level 2 section - nested with different visual treatment -->
    <s-section heading="Customer">
      <s-text-field label="Name" value="Jane Smith"></s-text-field>
      <s-text-field label="Email" value="jane@example.com"></s-text-field>


      <!-- Level 3 section - further nested -->
      <s-section heading="Billing address">
        <s-text-field label="Street" value="123 Main St"></s-text-field>
        <s-text-field label="City" value="Toronto"></s-text-field>
      </s-section>
    </s-section>


    <!-- Another Level 2 section -->
    <s-section heading="Items">
      <s-paragraph>2 items totaling $49.99</s-paragraph>
    </s-section>
  </s-section>
</s-stack>
```

### Add an accessibility label for screen readers

Use the `accessibilityLabel` property to provide screen readers with additional context beyond the visible heading. This example shows a payment summary section and a label describing the contents of the section.

## html

```html
<s-section
  heading="Payment summary"
  accessibilityLabel="Order payment breakdown and totals"
>
  <s-stack gap="base">
    <s-paragraph>Subtotal: $42.99</s-paragraph>
    <s-paragraph>Tax: $5.59</s-paragraph>
    <s-paragraph>Shipping: $1.41</s-paragraph>
    <s-paragraph>
      <s-text type="strong">Total: $49.99</s-text>
    </s-paragraph>
  </s-stack>
</s-section>
```

### Remove padding for full-width content

Set the `padding` property to `none` so that content like tables can extend to the section edges. This example shows a product table rendered full-width within a section.

## html

```html
<s-section padding="none">
  <s-table>
    <s-table-header-row>
      <s-table-header listSlot="primary">Product</s-table-header>
      <s-table-header listSlot="labeled">Price</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>Cotton t-shirt</s-table-cell>
        <s-table-cell>$29.99</s-table-cell>
        <s-table-cell><s-badge tone="success">Active</s-badge></s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

***

## Best practices

* **Use to group related content:** The component provides semantic structure and visual hierarchy for grouping related content. Each section should contain a cohesive set of information or controls that belong together.
* **Provide meaningful headings:** Section headings help merchants scan and navigate content. Write headings that clearly describe what's in the section rather than using vague labels.
* **Nest thoughtfully:** Nested sections create visual and semantic hierarchy, but excessive nesting creates overly complex structures. Limit nesting to 2-3 levels where the hierarchy is meaningful and helps merchants understand the content organization.
* **Consider when to remove padding:** Full-width content like tables or images might need to extend to section edges. Remove padding when the content design requires it, but ensure nested content within has appropriate spacing.
* **Use accessibility labels when needed:** When the visible heading doesn't fully convey the section's purpose to screen reader users, provide an accessibility label with additional context.

***

## Limitations

* The component doesn't include expand/collapse functionality. If you need collapsible sections, you'll need to implement this using additional state management and accessibility attributes.
* Section headings automatically increment their semantic level based on nesting depth, but they stop at h4 for deeply nested sections. Content nested beyond three levels might have less clear document structure.

***


---

## Source: select.md

# Select

The select component allows users to choose one option from a dropdown menu. Use select when presenting four or more choices to keep interfaces uncluttered and scannable, or when space is limited.

Select components support option grouping, placeholder text, help text, and validation states to create clear selection interfaces. For more visual selection layouts with radio buttons or checkboxes, use [choice list](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/choice-list).

#### Use cases

* **Dropdown options:** Provide dropdown menus for status selection, category choice, or option selection.
* **Configuration settings:** Offer predefined configuration options in settings panels.
* **Grouped options:** Present options in logical groups for better organization.
* **Single selection:** Enable selection of one option from a predefined list.

***

## Properties

Configure the following properties on the select component.

* **icon**

  **"" | "replace" | "search" | "split" | "link" | "edit" | "info" | "incomplete" | "complete" | "product" | "variant" | "collection" | "select" | "color" | "money" | "order" | "code" | ... 541 more ... | "x-circle-filled"**

  **required**

  An icon displayed inside the field to provide visual context about the expected input or field purpose. Commonly used for search fields, currency inputs, or to indicate field type. Accepts any icon name from the icon library or a custom string identifier.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **value**

  **string**

  **required**

  The value of the currently selected option. When setting this property programmatically, it updates which option appears selected in the dropdown. When reading it, you get the `value` attribute of the currently selected option component.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The select component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the select value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the select.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

### Slots

The select component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The selectable options displayed in the dropdown list. Accepts option components for individual selectable items, and option group components to organize related options into logical groups with labels.

***

## Option

Represents a single option within a select component. Use only as a child of s-select components.

* **selected**

  **boolean**

  **Default: false**

  **required**

  Whether the option is currently selected. Use this for controlled components where you manage the selection state.

* **default​Selected**

  **boolean**

  **Default: false**

  **required**

  The initial selected state for uncontrolled components. Use this when you want the option to start selected but don't need to control its state afterward.

* **value**

  **string**

  **required**

  The value submitted with the form when this checkbox is checked. If not specified, the default value is "on".

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the checkbox is disabled, preventing user interaction. Disabled checkboxes appear dimmed and their values aren't submitted with forms.

### Slots

The option component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text or elements displayed as the option label, which identifies the selectable choice to users in a dropdown or selection list.

***

## Option​Group

Represents a group of options within a select component. Use only as a child of `s-select` components.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the options within this group can be selected or not.

* **label**

  **string**

  **required**

  The user-facing label for this group of options.

### Slots

The option group component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The selectable options displayed in the dropdown list. Accepts option components for individual selectable items within this group.

***

## Examples

### Create a dropdown menu

Let users pick one option from a predefined list. This example pairs a label with selectable options.

## html

```html
<s-select label="Date range">
  <s-option value="1">Today</s-option>
  <s-option value="2">Yesterday</s-option>
  <s-option value="3">Last 7 days</s-option>
  <s-option-group label="Custom ranges">
    <s-option value="4">Last 30 days</s-option>
    <s-option value="5">Last 90 days</s-option>
  </s-option-group>
</s-select>
```

### Add sorting options

Provide sorting controls for lists or tables. This example configures sort options with a pre-selected default value.

## html

```html
<s-select label="Sort products by" value="newest">
  <s-option value="newest">Newest first</s-option>
  <s-option value="oldest">Oldest first</s-option>
  <s-option value="title">Title A–Z</s-option>
  <s-option value="price-low">Price: low to high</s-option>
  <s-option value="price-high">Price: high to low</s-option>
</s-select>
```

### Add placeholder text

Show instructional text before a selection is made. This example uses placeholder text to describe what the user should choose.

## html

```html
<s-select
  label="Product category"
  placeholder="Choose category for better organization"
>
  <s-option value="clothing">Clothing & apparel</s-option>
  <s-option value="accessories">Accessories & jewelry</s-option>
  <s-option value="home-garden">Home & garden</s-option>
  <s-option value="electronics">Electronics & tech</s-option>
  <s-option value="books">Books & media</s-option>
</s-select>
```

### Show validation errors

Communicate selection problems clearly to users. This example displays an error message when a required selection is missing.

## html

```html
<s-select
  label="Shipping origin"
  error="Select your primary shipping location to calculate accurate rates for customers"
  required
>
  <s-option value="ca">Canada</s-option>
  <s-option value="us">United States</s-option>
  <s-option value="mx">Mexico</s-option>
  <s-option value="uk">United Kingdom</s-option>
</s-select>
```

### Group options by category

Make long option lists easier to scan. This example organizes options into logical groups like geographical regions.

## html

```html
<s-select label="Shipping destination">
  <s-option-group label="North America">
    <s-option value="ca">Canada</s-option>
    <s-option value="us">United States</s-option>
    <s-option value="mx">Mexico</s-option>
  </s-option-group>
  <s-option-group label="Europe">
    <s-option value="uk">United Kingdom</s-option>
    <s-option value="fr">France</s-option>
    <s-option value="de">Germany</s-option>
    <s-option value="it">Italy</s-option>
  </s-option-group>
  <s-option-group label="Asia Pacific">
    <s-option value="au">Australia</s-option>
    <s-option value="jp">Japan</s-option>
    <s-option value="sg">Singapore</s-option>
  </s-option-group>
</s-select>
```

### Add an icon

Visually indicate the purpose of a select field. This example adds a sort icon that signals filtering functionality.

## html

```html
<s-select label="Filter orders by" icon="sort">
  <s-option value="date">Order date</s-option>
  <s-option value="status">Fulfillment status</s-option>
  <s-option value="total">Order total</s-option>
  <s-option value="customer">Customer name</s-option>
</s-select>
```

### Disable the select

Lock a selection when changes aren't allowed. This example disables a dropdown while preserving its selected value.

## html

```html
<s-select label="Product type" disabled value="physical">
  <s-option value="physical">Physical product</s-option>
  <s-option value="digital">Digital product</s-option>
  <s-option value="service">Service</s-option>
  <s-option value="gift-card">Gift card</s-option>
</s-select>
```

***

## Best practices

* **Use for choosing from predefined options:** Select works best when merchants pick from a known list of options. When merchants need to enter custom values or search through many options, consider [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field) with autocomplete or a searchable dropdown pattern instead.
* **Organize options thoughtfully:** The order of options affects how quickly merchants find what they need. Group related options together, put common choices first, or use alphabetical order when no natural hierarchy exists.
* **Make options scannable:** Merchants should be able to quickly distinguish between options. Include enough context in each option label so merchants don't need to open and read multiple options to find the right one.
* **Handle default selections appropriately:** Pre-select an option when there's a clear default choice, but use a placeholder when merchants should make an intentional selection. Avoid confusing merchants with unclear initial states.
* **Provide clear validation feedback:** When selection is required or invalid, explain what the merchant needs to do. Context-specific error messages help merchants complete forms faster than generic validation messages.

***

## Limitations

* The component doesn't include search or filtering functionality. For option lists where merchants need to search (like country selection with 200+ countries), implement a custom autocomplete or searchable dropdown pattern.
* The component only supports selecting one option at a time. For multi-select scenarios, use a [choice list](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/choice-list) with checkboxes or build a custom multi-select component.
* Rendering 500+ options can cause performance issues, especially on mobile devices. The browser must render all options in the DOM even though only one's visible.
* Browser native select dropdowns have limited styling capabilities. Dropdown appearance varies by browser and OS, and can't be fully customized with CSS. For custom-styled dropdowns, you must build a custom component using [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) and [menu](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/menu).
* Options only support plain text. You can't include icons, images, badges, or formatted text within option labels. For rich option content, build a custom dropdown using [menu](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/menu) components.

***


---

## Source: spinner.md

# Spinner

The spinner component displays an animated indicator showing users that content or actions are loading. Use spinner to communicate ongoing processes like fetching data, processing requests, or waiting for operations to complete.

Spinners support multiple sizes and should be used for page or section loading states. For button loading states, use the `loading` property on the [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) component instead.

#### Use cases

* **Loading indicators:** Show loading spinners during asynchronous operations.
* **Loading feedback:** Show an indeterminate loading indicator during async operations.
* **Async operations:** Provide visual feedback during API calls or data loading.
* **Inline loading:** Display inline loading indicators within components.

***

## Properties

Configure the following properties on the spinner component.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **size**

  **"base" | "large" | "large-100"**

  **Default: 'base'**

  **required**

  The size of the loading spinner.

  * `base`: Default size suitable for inline loading indicators or standard UI contexts.
  * `large`: Larger spinner for more prominent loading states.
  * `large-100`: Extra large spinner for full-page or emphasized loading states.

***

## Examples

### Add a loading spinner

Create a spinner with an accessibility label to indicate a loading state. This example shows an extra large spinner with a descriptive label for screen readers.

## html

```html
<s-spinner accessibilityLabel="Loading" size="large-100"></s-spinner>
```

### Use spinners of different sizes

Use the `size` property to match the spinner to its context. This example shows all three sizes—base for inline use, large for section loading, and large-100 for full-page states.

## html

```html
<s-stack direction="inline" alignItems="center" gap="large">
  <s-spinner accessibilityLabel="Loading" size="base"></s-spinner>
  <s-spinner accessibilityLabel="Loading" size="large"></s-spinner>
  <s-spinner accessibilityLabel="Loading" size="large-100"></s-spinner>
</s-stack>
```

### Show a loading state in a content section

Center a spinner with a text label in a section to communicate when content is loading. This example shows a vertically stacked spinner and status message for a product list.

## html

```html
<s-stack alignItems="center" gap="base" padding="large">
  <s-spinner accessibilityLabel="Loading products" size="large"></s-spinner>
  <s-text>Loading products...</s-text>
</s-stack>
```

### Display an inline loading indicator

Place a compact spinner inline with a text label for form submissions and quick actions. This example shows a horizontal layout with a spinner and saving status message.

## html

```html
<s-stack direction="inline" alignItems="center" gap="small">
  <s-spinner accessibilityLabel="Saving"></s-spinner>
  <s-text>Saving...</s-text>
</s-stack>
```

***

## Best practices

* **Show for asynchronous operations:** Display spinners when loading takes longer than 500ms for operations like saving forms, fetching data, or processing actions. For instant actions, spinners might flash distractingly.
* **Scope to specific areas:** Place spinners within the component being loaded (like inside a button during save, or in a section during data fetch) rather than blocking the entire interface.
* **Provide context with labels:** Always include `accessibilityLabel` describing what's loading, like **Loading products**, **Saving changes**, or **Processing payment**. This helps screen reader users understand what's happening.
* **Pair with action feedback:** After a spinner completes, show clear success or error messages so merchants know the operation finished and its outcome.

***

## Limitations

* The component shows indeterminate loading only. It can't display progress percentage or time remaining. For operations with known duration or measurable progress, consider using a progress bar component or custom solution.
* The component continues spinning indefinitely until you remove it. It doesn't automatically stop after a timeout or show error states. You must implement timeout logic and error handling yourself.
* Rendering many spinners simultaneously (like in a table with 50+ rows each showing a spinner) can cause performance issues, especially on older mobile devices.
* The component itself doesn't provide a way to cancel the loading operation. If merchants need to cancel, you must implement separate UI controls like a **Cancel** [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) alongside the spinner.

***


---

## Source: stack.md

# Stack

The stack component organizes elements horizontally or vertically along the block or inline axis. Use stack to structure layouts, group related components, control spacing between elements, or create flexible arrangements that adapt to content.

Stacks support gap spacing, alignment, wrapping, and distribution properties to create consistent, responsive layouts without custom CSS. For complex multi-column layouts with precise grid positioning, use [grid](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/grid).

#### Use cases

* **Vertical/horizontal layouts:** Stack elements vertically or horizontally with consistent spacing.
* **Flexible layouts:** Create flexible layouts that adapt to content.
* **Spacing control:** Control spacing between stacked elements.
* **Alignment options:** Align stacked content with various alignment options.

***

## Properties

Configure the following properties on the stack component.

* **direction**

  **MaybeResponsive<"inline" | "block">**

  **Default: 'block'**

  **required**

  The direction in which the stack's children are placed within the stack.

  Accepts:

  * A single value, either `inline` or `block`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported direction values as a query value

* **justify​Content**

  **JustifyContentKeyword**

  **Default: 'normal'**

  **required**

  Controls the distribution of children along the inline axis (horizontally in horizontal writing modes).

  Use this to position items along the primary axis of the stack - horizontally for inline stacks or vertically for block stacks when wrapped into multiple lines.

* **align​Items**

  **AlignItemsKeyword**

  **Default: 'normal'**

  **required**

  Controls the alignment of children along the block axis (vertically in horizontal writing modes).

  Use this to align items perpendicular to the stack direction - vertically for inline stacks or horizontally for block stacks.

* **align​Content**

  **AlignContentKeyword**

  **Default: 'normal'**

  **required**

  Controls the distribution of lines along the block axis when content wraps into multiple lines.

  This property only affects stacks with wrapping content. For single-line stacks, use `alignItems` instead.

* **gap**

  **MaybeResponsive\<MaybeTwoValuesShorthandProperty\<SpacingKeyword>>**

  **Default: 'none'**

  **required**

  Adjusts spacing between elements.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value applied to both axes, such as `large-100`
  * A pair of values, such as `large-100 large-500`, to set the inline and block axes respectively
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **row​Gap**

  **MaybeResponsive<"" | SpacingKeyword>**

  **Default: '' - meaning no override**

  **required**

  Adjusts spacing between elements in the block axis. This overrides the row value of `gap`.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value, such as `large-100`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **column​Gap**

  **MaybeResponsive<"" | SpacingKeyword>**

  **Default: '' - meaning no override**

  **required**

  Adjusts spacing between elements in the inline axis. This overrides the column value of `gap`.

  Accepts:

  * A single [`SpacingKeyword`](https://shopify.dev/docs/api/polaris/using-polaris-web-components#scale) value, such as `large-100`
  * A [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported SpacingKeyword as a query value

* **accessibility​Role**

  **AccessibilityRole**

  **Default: 'generic'**

  **required**

  The semantic meaning of the component’s content. When set, the role will be used by assistive technologies to help users navigate the page.

* **background**

  **BackgroundColorKeyword**

  **Default: 'transparent'**

  **required**

  The background color of the component.

* **block​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The vertical size of the element in standard layouts (height in left-to-right or right-to-left writing modes).

  Block size adjusts based on the writing direction: in horizontal layouts, it controls the height; in vertical layouts, it controls the width. This ensures consistent behavior across different text directions.

  Learn more about [block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).

* **min​Block​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum height in horizontal writing modes, or minimum width in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).

* **max​Block​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum height in horizontal writing modes, or maximum width in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-block-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).

* **inline​Size**

  **SizeUnitsOrAuto**

  **Default: 'auto'**

  **required**

  The width in horizontal writing modes, or height in vertical writing modes. Use this for flow-relative sizing that adapts to text direction. Learn more about [inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).

* **min​Inline​Size**

  **SizeUnits**

  **Default: '0'**

  **required**

  The minimum width in horizontal writing modes, or minimum height in vertical writing modes. Prevents the element from shrinking below this size.

  Learn more about [min-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).

* **max​Inline​Size**

  **SizeUnitsOrNone**

  **Default: 'none'**

  **required**

  The maximum width in horizontal writing modes, or maximum height in vertical writing modes. Prevents the element from growing beyond this size.

  Learn more about [max-inline-size](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).

* **overflow**

  **"visible" | "hidden"**

  **Default: 'visible'**

  **required**

  The overflow behavior of the element.

  * `visible`: the content that extends beyond the element’s container is visible.
  * `hidden`: clips the content when it is larger than the element’s container. The element will not be scrollable and the users will not be able to access the clipped content by dragging or using a scroll wheel on a mouse.

* **padding**

  **MaybeResponsive\<MaybeAllValuesShorthandProperty\<PaddingKeyword>>**

  **Default: 'none'**

  **required**

  The padding applied to all edges of the component.

  Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) using flow-relative values:

  * 1 value applies to all sides
  * 2 values apply to block (top/bottom) and inline (left/right)
  * 3 values apply to block-start (top), inline (left/right), and block-end (bottom)
  * 4 values apply to block-start (top), inline-end (right), block-end (bottom), and inline-start (left)

  **Examples:** `base`, `large none`, `base large-100 base small`

  Use `auto` to inherit padding from the nearest container with removed padding. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The block-direction padding (top and bottom in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for block-start and block-end.

  **Example:** `large none` applies `large` to the top and `none` to the bottom.

  Overrides the block value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-start padding (top in horizontal writing modes).

  Overrides the block-start value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Block​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The block-end padding (bottom in horizontal writing modes).

  Overrides the block-end value from `paddingBlock`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline**

  **MaybeResponsive<"" | MaybeTwoValuesShorthandProperty\<PaddingKeyword>>**

  **Default: '' - meaning no override**

  **required**

  The inline-direction padding (left and right in horizontal writing modes).

  Accepts a single value for both sides or two space-separated values for inline-start and inline-end.

  **Example:** `large none` applies `large` to the left and `none` to the right.

  Overrides the inline value from `padding`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​Start**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-start padding (left in LTR writing modes, right in RTL).

  Overrides the inline-start value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **padding​Inline​End**

  **MaybeResponsive<"" | PaddingKeyword>**

  **Default: '' - meaning no override**

  **required**

  The inline-end padding (right in LTR writing modes, left in RTL).

  Overrides the inline-end value from `paddingInline`. Also accepts a [responsive value](https://shopify.dev/docs/api/polaris/using-polaris-web-components#responsive-values) string with the supported `PaddingKeyword` as a query value.

* **border**

  **BorderShorthand**

  **Default: 'none' - equivalent to \`none base auto\`.**

  **required**

  A border applied using shorthand syntax to specify width, color, and style in a single property.

* **border​Width**

  **"" | MaybeAllValuesShorthandProperty<"small" | "small-100" | "base" | "large" | "large-100" | "none">**

  **Default: '' - meaning no override**

  **required**

  The thickness of the border on all sides. When set, this overrides the width value specified in the `border` property.

* **border​Style**

  **"" | MaybeAllValuesShorthandProperty\<BoxBorderStyles>**

  **Default: '' - meaning no override**

  **required**

  The visual style of the border on all sides, such as solid, dashed, or dotted. When set, this overrides the style value specified in the `border` property.

* **border​Color**

  **"" | ColorKeyword**

  **Default: '' - meaning no override**

  **required**

  The color of the border using the design system's color scale. When set, this overrides the color value specified in the `border` property.

* **border​Radius**

  **MaybeAllValuesShorthandProperty\<BoxBorderRadii>**

  **Default: 'none'**

  **required**

  The roundedness of the element's corners using the design system's radius scale.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **display**

  **MaybeResponsive<"auto" | "none">**

  **Default: 'auto'**

  **required**

  The outer [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) type of the component. The outer type sets a component's participation in [flow layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flow_layout).

  * `auto` the component's initial value. The actual value depends on the component and context.
  * `none` hides the component from display and removes it from the accessibility tree, making it invisible to screen readers.

### MaybeResponsive

Makes a property responsive by allowing it to be set conditionally based on container query conditions. The value can be either a base value or a container query string. - \`T\`: Base value that applies in all conditions. - \`@container${string}\`: Container query string for conditional responsive styling based on container size.

```ts
T | `@container${string}`
```

### JustifyContentKeyword

Justify content defines how the browser distributes space between and around content items along the main-axis of a flex container, and the inline axis of a grid container. Learn more about the \[justify-content property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content).

```ts
'normal' | ContentDistribution | OverflowPosition | ContentPosition
```

### ContentDistribution

Defines how space is distributed between and around content items in flex and grid layouts. - \`space-between\`: Distributes items evenly with the first item at the start and last at the end. - \`space-around\`: Distributes items evenly with equal space around each item. - \`space-evenly\`: Distributes items evenly with equal space between them. - \`stretch\`: Stretches items to fill the container.

```ts
'space-between' | 'space-around' | 'space-evenly' | 'stretch'
```

### OverflowPosition

Represents content positioning with overflow behavior control. Use \`safe\` to prevent content from becoming inaccessible when it overflows, or \`unsafe\` to allow overflow regardless of accessibility.

```ts
`unsafe ${ContentPosition}` | `safe ${ContentPosition}`
```

### ContentPosition

Defines the position of content along an axis. - \`center\`: Centers the content. - \`start\`: Aligns content to the start. - \`end\`: Aligns content to the end.

```ts
'center' | 'start' | 'end'
```

### AlignItemsKeyword

Align items sets the align-self value on all direct children as a group. Learn more about the \[align-items property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/align-items).

```ts
'normal' | 'stretch' | BaselinePosition | OverflowPosition | ContentPosition
```

### BaselinePosition

Represents baseline alignment positions used to align items relative to their baselines. - \`baseline\`: Aligns to the baseline of the parent. - \`first baseline\`: Aligns to the first baseline of the parent. - \`last baseline\`: Aligns to the last baseline of the parent.

```ts
'baseline' | 'first baseline' | 'last baseline'
```

### AlignContentKeyword

Align content sets the distribution of space between and around content items along a flexbox's cross axis, or a grid or block-level element's block axis. Learn more about the \[align-content property]\(https://developer.mozilla.org/en-US/docs/Web/CSS/align-content).

```ts
'normal' | BaselinePosition | ContentDistribution | OverflowPosition | ContentPosition
```

### MaybeTwoValuesShorthandProperty

Represents CSS shorthand properties that accept one or two values. Supports specifying the same value for both dimensions or different values. - \`T\`: Single value that applies to both dimensions. - \`${T} ${T}\`: Two values for block axis (vertical) and inline axis (horizontal).

```ts
T | `${T} ${T}`
```

### SpacingKeyword

Defines the spacing size between elements, using the standard size scale or \`none\` for no spacing.

```ts
SizeKeyword | 'none'
```

### SizeKeyword

Defines component sizes using a consistent scale from extra small to extra large. - \`small-500\` through \`small-100\`: Extra small to small sizes, progressively increasing. - \`small\`: Standard small size. - \`base\`: Default medium size that works well in most contexts. - \`large\`: Standard large size. - \`large-100\` through \`large-500\`: Large to extra large sizes, progressively increasing.

```ts
'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500'
```

### AccessibilityRole

Defines the semantic role of a component for assistive technologies like screen readers. Accessibility roles help users with disabilities understand the purpose and structure of content. These roles map to HTML elements and ARIA roles, providing semantic meaning beyond visual presentation. Use these roles to: - Improve navigation for screen reader users - Provide semantic structure to your UI - Ensure proper interpretation by assistive technologies Learn more about \[ARIA roles]\(https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) in the MDN web docs. - \`main\`: Indicates the primary content area of the page. - \`header\`: Marks a component as a header containing introductory content or navigation. - \`footer\`: Designates content containing information like copyright, navigation links, or privacy statements. - \`section\`: Defines a generic thematic grouping of content that should have a heading or accessible label. - \`aside\`: Marks supporting content that relates to but is separate from the main content. - \`navigation\`: Identifies major groups of navigation links for moving around the site or page. - \`ordered-list\`: Represents a list where the order of items is meaningful. - \`list-item\`: Identifies an individual item within a list. - \`list-item-separator\`: Acts as a visual and semantic divider between items in a list. - \`unordered-list\`: Represents a list where the order of items is not meaningful. - \`separator\`: Creates a divider that separates and distinguishes sections of content. - \`status\`: Defines a live region for advisory information that is not urgent enough to be an alert. - \`alert\`: Marks important, time-sensitive information that requires the user's immediate attention. - \`generic\`: Creates a semantically neutral container element with no inherent meaning. - \`presentation\`: Removes semantic meaning from an element while preserving its visual appearance. - \`none\`: Synonym for \`presentation\`, removes semantic meaning while keeping visual styling.

```ts
'main' | 'header' | 'footer' | 'section' | 'aside' | 'navigation' | 'ordered-list' | 'list-item' | 'list-item-separator' | 'unordered-list' | 'separator' | 'status' | 'alert' | 'generic' | 'presentation' | 'none'
```

### BackgroundColorKeyword

Defines the background color intensity or emphasis level for UI elements. - \`transparent\`: No background, allowing the underlying surface to show through. - \`ColorKeyword\`: Applies color intensity levels (subdued, base, strong) to create spatial emphasis and containment.

```ts
'transparent' | ColorKeyword
```

### ColorKeyword

Defines the color intensity or emphasis level for text and UI elements. - \`subdued\`: Deemphasized color for secondary text, supporting labels, and less critical interface elements. - \`base\`: Primary color for body text, standard UI elements, and general content with good readability. - \`strong\`: Emphasized color for headings, key labels, and interactive elements that need prominence.

```ts
'subdued' | 'base' | 'strong'
```

### SizeUnitsOrAuto

Represents size values that can also be set to \`auto\` for automatic sizing. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`auto\`: Automatically sizes based on content and layout constraints.

```ts
SizeUnits | 'auto'
```

### SizeUnits

Represents size values in pixels, percentages, or zero. - \`${number}px\`: Absolute size in pixels for fixed dimensions (such as \`100px\`, \`24px\`). - \`${number}%\`: Relative size as a percentage of the parent container (such as \`50%\`, \`100%\`). - \`0\`: Zero size, equivalent to no dimension.

```ts
`${number}px` | `${number}%` | `0`
```

### SizeUnitsOrNone

Represents size values that can also be set to \`none\` to remove the size constraint. - \`SizeUnits\`: Specific size values in pixels, percentages, or zero for precise control. - \`none\`: No size constraint, allowing unlimited growth.

```ts
SizeUnits | 'none'
```

### MaybeAllValuesShorthandProperty

Represents CSS shorthand properties that accept one to four values. Supports specifying values for all four sides: top, right, bottom, and left. - \`T\`: Single value that applies to all four sides. - \`${T} ${T}\`: Two values for block axis (top/bottom) and inline axis (left/right). - \`${T} ${T} ${T}\`: Three values for block-start (top), inline axis (left/right), and block-end (bottom). - \`${T} ${T} ${T} ${T}\`: Four values for block-start (top), inline-end (right), block-end (bottom), and inline-start (left).

```ts
T | `${T} ${T}` | `${T} ${T} ${T}` | `${T} ${T} ${T} ${T}`
```

### PaddingKeyword

Defines the padding size for elements, using the standard size scale or \`none\` for no padding. - \`SizeKeyword\`: Standard padding sizes from the size scale for consistent spacing. - \`none\`: No padding.

```ts
SizeKeyword | 'none'
```

### BorderShorthand

Represents a shorthand for defining a border. It can be a combination of size, optionally followed by color, optionally followed by style.

```ts
BorderSizeKeyword | `${BorderSizeKeyword} ${ColorKeyword}` | `${BorderSizeKeyword} ${ColorKeyword} ${BorderStyleKeyword}`
```

### BorderSizeKeyword

Defines the width of borders, using the standard size scale or \`none\` for no border. - \`SizeKeyword\`: Standard border widths from the size scale for consistent thickness. - \`none\`: No border width (removes the border).

```ts
SizeKeyword | 'none'
```

### BorderStyleKeyword

Defines the visual style of borders. - \`none\`: No border is displayed. - \`solid\`: A single solid line. - \`dashed\`: A series of short dashes. - \`dotted\`: A series of dots. - \`auto\`: Automatically determined based on context.

```ts
'none' | 'solid' | 'dashed' | 'dotted' | 'auto'
```

### BoxBorderStyles

Represents the subset of border style values supported by the box component. - \`auto\`: Default border style determined by the system. - \`none\`: No border style (removes the border). - \`solid\`: Continuous line border. - \`dashed\`: Border made up of dashes.

```ts
'auto' | 'none' | 'solid' | 'dashed'
```

### BoxBorderRadii

Represents the subset of border radius values supported by the component. - \`small-200\`: Extra small radius for subtle rounding. - \`small-100\`: Small radius for minimal corner rounding. - \`small\`: Standard small radius. - \`base\`: Medium radius for moderate corner rounding. - \`large\`: Standard large radius for pronounced rounding. - \`large-100\`: Large radius for more prominent corner rounding. - \`large-200\`: Extra large radius for maximum rounding. - \`none\`: No border radius (sharp corners).

```ts
'small' | 'small-200' | 'small-100' | 'base' | 'large' | 'large-100' | 'large-200' | 'none'
```

### Slots

The stack component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The child elements displayed within the stack component, which are arranged vertically or horizontally with consistent spacing.

***

## Examples

### Add a vertical stack

Create a vertical stack to arrange items with consistent spacing. This example shows badges stacked vertically with base gap spacing.

## html

```html
<s-stack gap="base">
  <s-badge>Paid</s-badge>
  <s-badge>Processing</s-badge>
  <s-badge>Filled</s-badge>
  <s-badge>Completed</s-badge>
</s-stack>
```

### Arrange items horizontally with an inline stack

Use the `direction` property to arrange items horizontally. This example shows badges laid out side by side with spacing between them.

## html

```html
<s-stack direction="inline" gap="large-100">
  <s-badge>Item 1</s-badge>
  <s-badge>Item 2</s-badge>
  <s-badge>Item 3</s-badge>
</s-stack>
```

### Control item alignment and distribution

Use the `justifyContent` and `alignItems` properties to control how items are positioned within the stack. This example shows items vertically centered and aligned at the right, center, and left positions in the stack.

## html

```html
<s-stack direction="inline" justifyContent="space-between" alignItems="center">
  <s-text>Left aligned</s-text>
  <s-text>Centered text</s-text>
  <s-text>Right aligned</s-text>
</s-stack>
```

### Fine-tune spacing with row and column gaps

Use the `gap`, `rowGap`, and `columnGap` properties to fine-tune spacing between items in different directions. This example shows a stack with separate row and column gap values.

## html

```html
<s-stack gap="large-100 large-500" rowGap="large-300" columnGap="large-200">
  <s-box
    padding="large-100"
    borderColor="base"
    borderWidth="small"
    borderRadius="large-100"
  >
    Box with custom spacing
  </s-box>
  <s-box
    padding="large-100"
    borderColor="base"
    borderWidth="small"
    borderRadius="large-100"
  >
    Another box
  </s-box>
</s-stack>
```

### Create a responsive stack with container queries

Use container queries to change the stack direction and gap based on available width. This example shows a stack that switches from vertical to horizontal when the container exceeds 500px.

## html

```html
<s-query-container>
  <s-stack
    direction="@container (inline-size > 500px) inline, block"
    gap="@container (inline-size > 500px) base, small-300"
  >
    <s-box
      padding="large-100"
      borderColor="base"
      borderWidth="small"
      borderRadius="large-100"
    >
      Content 1
    </s-box>
    <s-box
      padding="large-100"
      borderColor="base"
      borderWidth="small"
      borderRadius="large-100"
    >
      Content 2
    </s-box>
  </s-stack>
</s-query-container>
```

***

## Best practices

* **Match spacing to content relationships:** Spacing communicates how closely related items are. Tight spacing suggests items belong together, while generous spacing separates distinct groups. Choose spacing that reflects your content hierarchy.
* **Understand wrapping behavior:** Inline stacks wrap automatically when content doesn't fit. This is often desired, but if you need precise control over line breaks or multi-row layouts, consider alternative layout approaches.
* **Use alignment intentionally:** Alignment properties determine how items distribute within the stack. Default alignment works for most cases, but consider alignment when items have different sizes or when you need specific positioning.

***

## Limitations

* The component doesn't support variable spacing between individual items. All items in a stack have uniform gap spacing. If you need different spacing between specific items, you'll need to nest multiple stacks or use a different layout approach.

***


---

## Source: switch.md

# Switch

The switch component provides a clear way for users to toggle options or settings on and off. Use switch for binary controls that take effect immediately, like enabling features, activating settings, or controlling visibility.

Switches provide instant visual feedback and are ideal for settings that don't require a save action to apply changes. For selections that require explicit submission, use [checkbox](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/checkbox) instead.

#### Use cases

* **Binary settings:** Toggle binary settings like enable/disable or on/off states.
* **Feature flags:** Control feature availability with clear on/off indicators.
* **Quick toggles:** Provide quick toggle controls for frequently changed settings.
* **Status changes:** Toggle resource states like active/inactive or published/unpublished.

***

## Properties

Configure the following properties on the switch component.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **checked**

  **boolean**

  **Default: false**

  **required**

  Whether the control is currently checked. Use this for controlled components where you manage the checked state.

* **value**

  **string**

  **required**

  The value used in form data when the checkbox is checked.

* **default​Checked**

  **boolean**

  **Default: false**

  **required**

  The initial checked state for uncontrolled components. Use this when you want the control to start checked but don't need to control its state afterward.

* **accessibility​Label**

  **string**

  **required**

  A label that describes the purpose or content of the component for assistive technologies like screen readers. Use this to provide additional context when the visible content alone doesn't clearly convey the component's purpose.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text label displayed next to the checkbox that describes what the checkbox controls. Clicking the label will also toggle the checkbox state.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field needs a value. This requirement adds semantic value to the field, but it will not cause an error to appear automatically. If you want to present an error when this field is empty, you can do so with the `error` property.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The switch component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the switch value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the switch.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Toggle a setting

Give users a clear way to turn a feature on or off. This example pairs a label with a toggle switch.

## html

```html
<s-switch
  label="Enable feature"
  details="Ensure all criteria are met before enabling"
></s-switch>
```

### Show a disabled switch

Indicate when a feature isn't available. This example locks a switch to prevent interaction while displaying its current state.

## html

```html
<s-switch
  id="disabled-switch"
  label="Feature locked (Premium plan required)"
  checked
  disabled
></s-switch>
```

### Submit multiple settings in a form

Collect multiple settings that save together. This example groups switches in a form for batch submission.

## html

```html
<form>
  <s-stack gap="base">
    <s-switch
      id="email-notifications"
      label="Email notifications"
      name="emailNotifications"
      value="enabled"
    ></s-switch>
    <s-switch
      id="sms-notifications"
      label="SMS notifications"
      name="smsNotifications"
      value="enabled"
    ></s-switch>
    <s-button type="submit">Save preferences</s-button>
  </s-stack>
</form>
```

### Apply multiple settings immediately

Organize settings in a panel layout. This example arranges switches in a stack to display related preferences together.

## html

```html
<s-stack gap="base">
  <s-switch id="notifications-setting" label="Push notifications"></s-switch>
  <s-switch id="autosave-setting" label="Auto-save drafts"></s-switch>
  <s-switch
    id="analytics-setting"
    label="Usage analytics"
    checked
  ></s-switch>
</s-stack>
```

### Hide the label visually

Keep switches accessible when labels aren't visually needed. This example uses a visually hidden label that screen readers can still announce.

## html

```html
<s-switch
  id="hidden-label-switch"
  labelAccessibilityVisibility="exclusive"
  label="Toggle feature"
  checked
></s-switch>
```

### Show validation errors

Communicate switch-related problems clearly. This example displays helper text with an error message when a required switch isn't enabled.

## html

```html
<s-switch
  id="terms-switch"
  label="Agree to terms and conditions"
  details="You must agree to continue with the purchase"
  error="Agreement is required"
  name="termsAgreement"
  required
  value="agreed"
></s-switch>
```

### Add an accessibility label

Provide extra context for screen reader users. This example adds an accessibility label that gives more detail than the visible label alone.

## html

```html
<s-switch
  id="event-switch"
  label="Feature toggle"
  accessibilityLabel="Toggle feature on or off"
></s-switch>
```

***

## Best practices

* **Don't combine with save buttons:** Switches apply changes instantly when toggled, so combining them with save buttons creates confusion about when changes take effect.
* **Make the controlled setting clear:** Merchants should immediately understand what setting the switch controls and what each state means. Ambiguous labels force merchants to toggle the switch just to figure out what it does.
* **Explain the impact:** Merchants need to understand the consequences of toggling a switch, especially for settings that affect important functionality or data. Without context, merchants might hesitate to change settings or make uninformed decisions.
* **Organize related settings thoughtfully:** When presenting multiple switches, group related settings together and order them logically. A well-organized settings interface helps merchants find and configure options efficiently.
* **Make unavailable options understandable:** When a switch is disabled due to permissions, dependencies, or plan limitations, explain why. Users should know whether the limitation is temporary or permanent and what they need to do to access the setting.

***


---

## Source: table.md

# Table

The table component displays data clearly in rows and columns, helping users view, analyze, and compare structured information. Use table to present datasets, product lists, order details, or any tabular content that benefits from organized rows and columns.

Tables automatically adapt to screen size, rendering as lists on small screens and tables on larger ones for optimal readability across devices.

#### Use cases

* **Data tables:** Display tabular data with headers, rows, and cells.
* **Sortable columns:** Create tables with sortable column headers.
* **Paginated data:** Show large datasets with pagination controls.
* **Structured data:** Present structured data in accessible table format.

***

## Properties

Configure the following properties on the table component.

* **variant**

  **"auto" | "list"**

  **Default: 'auto'**

  **required**

  The layout variant of the table component.

  * `list`: Always displays as a list layout.
  * `table`: Always displays as a traditional table layout.
  * `auto`: Automatically displays as a table on wide screens and as a list on narrow screens.

* **loading**

  **boolean**

  **Default: false**

  **required**

  Whether the table is in a loading state, such as during initial page load or when loading the next page in a paginated table. When `true`, the table might be in an inert state that prevents user interaction.

* **paginate**

  **boolean**

  **Default: false**

  **required**

  Whether to use pagination controls.

* **has​Previous​Page**

  **boolean**

  **Default: false**

  **required**

  Whether there's a previous page of data.

* **has​Next​Page**

  **boolean**

  **Default: false**

  **required**

  Whether there's an additional page of data.

### Slots

The table component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The table structure defining headers and data rows.

  Accepts table header row (for column headers) and table body (for data rows) components. Structure your table with a table header row first, followed by table body.

* **filters**

  **HTMLElement**

  Filter controls displayed above the table.

  Accepts input components like search field or select for filtering table data. These controls appear in a dedicated area above the table content.

### Events

The table component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **nextpage**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the user navigates to the next page.

* **previouspage**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the user navigates to the previous page.

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Table body

The table body component represents the main content area of a table, containing the data rows. Use table body as a child of table to structure your table data, with each table row within the body representing a single record or entry.

Table body must contain table row components, which in turn contain table cell components for the actual data values.

* **declare class TableBody extends PreactCustomElement implements TableBodyProps { constructor(); }**

### Slots

The table body component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The data rows displayed in the table body.

  Accepts table row components, with each row representing a single record or entry in the table.

***

## Table cell

The table cell component represents a single data cell within a table row. Use table cell as a child of table row to display individual data values, with each cell corresponding to a column in the table.

Table cell automatically inherits styling and alignment from its parent table structure and supports text content or other inline components.

* **declare class TableCell extends PreactCustomElement implements TableCellProps { constructor(); /** @private */ get [headerFormatSymbol](): HeaderFormat; /** @private */ set [headerFormatSymbol](format: HeaderFormat); }**

### Slots

The table cell component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The data value displayed in this cell.

  Accepts text content or inline components representing the cell's data value.

***

## Table header

The table header component represents a single column header within a table header row. Use table header as a child of table header row to define column headings and optionally enable column sorting.

Table header provides semantic meaning for screen readers and can include sorting controls when configured. Each header corresponds to a column in the table body.

* **list​Slot**

  **ListSlotType**

  **Default: 'labeled'**

  **required**

  The content designation for this column when the table displays in list variant on mobile devices.

* **format**

  **HeaderFormat**

  **required**

  The format of the column that controls styling and alignment of cell content.

### ListSlotType

Represents the semantic type of content slots within list items. - \`primary\`: The main content or title of the list item. - \`secondary\`: Supporting or descriptive content below the primary content. - \`kicker\`: A small label or tag displayed above the primary content. - \`inline\`: Content displayed inline with the primary content. - \`labeled\`: Content with an associated label.

```ts
'primary' | 'secondary' | 'kicker' | 'inline' | 'labeled'
```

### HeaderFormat

Represents the format options for table headers that control styling and alignment of column content. Available values: - \`base\`: Standard format for text columns - \`currency\`: Right-aligned format for monetary values - \`numeric\`: Right-aligned format for numeric values

```ts
'base' | 'numeric' | 'currency'
```

### Slots

The table header component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The column heading text.

  This text labels the column in table variant and appears as a label for data in list variant.

***

## Table header row

The table header row component represents the header row of a table, containing column headings. Use table header row as the first child of table (before table body) to define the table structure and provide column labels.

Table header row must contain table header components for each column. These headers provide context for the data columns and can support sorting functionality.

* **declare class TableHeaderRow extends PreactCustomElement implements TableHeaderRowProps { constructor(); /** @private */ connectedCallback(): void; /** @private */ disconnectedCallback(): void; }**

### Slots

The table header row component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The column headers displayed in the table header row.

  Accepts table header components, with each header defining a column and providing its label.

***

## Table row

The table row component represents a single row of data within a table body. Use table row as a child of table body to structure individual records or entries in the table.

Table row must contain table cell components, with each cell representing a data value for the corresponding column. The number of cells should match the number of headers in the table.

* **click​Delegate**

  **string**

  **required**

  The ID of an interactive element, such as `s-link`, in the row that will be the target of the click when the row is clicked. This is the primary action for the row; it should not be used for secondary actions.

  This is a click-only affordance, and does not introduce any keyboard or screen reader affordances. Which is why the target element must be in the table; so that keyboard and screen reader users can interact with it normally.

### Slots

The table row component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The data cells displayed in this table row.

  Accepts table cell components, with each cell containing a data value for the corresponding column.

***

## Examples

### Add a data table

Create a data table with header columns and rows of structured content. This example shows a customer table with name, email, order count, and phone columns.

## html

```html
<s-section padding="none">
  <s-table>
    <s-table-header-row>
      <s-table-header>Name</s-table-header>
      <s-table-header>Email</s-table-header>
      <s-table-header format="numeric">Orders placed</s-table-header>
      <s-table-header>Phone</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>John Smith</s-table-cell>
        <s-table-cell>john@example.com</s-table-cell>
        <s-table-cell>23</s-table-cell>
        <s-table-cell>123-456-7890</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Jane Johnson</s-table-cell>
        <s-table-cell>jane@example.com</s-table-cell>
        <s-table-cell>15</s-table-cell>
        <s-table-cell>234-567-8901</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Brandon Williams</s-table-cell>
        <s-table-cell>brandon@example.com</s-table-cell>
        <s-table-cell>42</s-table-cell>
        <s-table-cell>345-678-9012</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Configure columns for mobile list layout

Use the `listSlot` property on table headers to control how columns are displayed when the table is converted to a list layout on mobile. This example shows a product table with badges and appropriate slot assignments for mobile readability.

## html

```html
<s-section padding="none">
  <s-table>
    <s-table-header-row>
      <s-table-header listSlot="primary">Product</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
      <s-table-header listSlot="labeled">Inventory</s-table-header>
      <s-table-header listSlot="labeled">Price</s-table-header>
    </s-table-header-row>


    <s-table-body>
      <s-table-row>
        <s-table-cell>Water bottle</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>128</s-table-cell>
        <s-table-cell>$24.99</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>T-shirt</s-table-cell>
        <s-table-cell>
          <s-badge tone="warning">Low stock</s-badge>
        </s-table-cell>
        <s-table-cell>15</s-table-cell>
        <s-table-cell>$19.99</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Cutting board</s-table-cell>
        <s-table-cell>
          <s-badge tone="critical">Out of stock</s-badge>
        </s-table-cell>
        <s-table-cell>0</s-table-cell>
        <s-table-cell>$34.99</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Add pagination for large datasets

Use the `paginate`, `hasPreviousPage`, and `hasNextPage` properties to display pagination controls for navigating large datasets. This example shows a paginated product table with next and previous page buttons.

## html

```html
<s-section padding="none">
  <s-table paginate hasPreviousPage hasNextPage>
    <s-table-header-row>
      <s-table-header listSlot="primary">Product</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
      <s-table-header listSlot="secondary" format="numeric">Sales</s-table-header>
    </s-table-header-row>


    <s-table-body>
      <s-table-row>
        <s-table-cell>Product 1</s-table-cell>
        <s-table-cell>Active</s-table-cell>
        <s-table-cell>250</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Product 2</s-table-cell>
        <s-table-cell>Active</s-table-cell>
        <s-table-cell>180</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Product 3</s-table-cell>
        <s-table-cell>Paused</s-table-cell>
        <s-table-cell>95</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Show a loading state while fetching data

Set the `loading` property to display a loading overlay while fetching or refreshing table data. This example shows a product table with the loading state active.

## html

```html
<s-section padding="none">
  <s-table loading>
    <s-table-header-row>
      <s-table-header listSlot="primary">Product</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
      <s-table-header listSlot="labeled">Inventory</s-table-header>
    </s-table-header-row>


    <s-table-body>
      <s-table-row>
        <s-table-cell>Water bottle</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>128</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>T-shirt</s-table-cell>
        <s-table-cell>
          <s-badge tone="warning">Low stock</s-badge>
        </s-table-cell>
        <s-table-cell>15</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Cutting board</s-table-cell>
        <s-table-cell>
          <s-badge tone="critical">Out of stock</s-badge>
        </s-table-cell>
        <s-table-cell>0</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>Notebook set</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>245</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Add a search filter to a table

Use the `filters` slot to add search or filter controls above the table. This example shows a search field that lets merchants filter products by name.

## html

```html
<s-section padding="none">
  <s-table>
    <s-search-field slot="filters" label="Search products" labelAccessibilityVisibility="exclusive" placeholder="Search products"></s-search-field>
    <s-table-header-row>
      <s-table-header listSlot="primary">Product</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
      <s-table-header listSlot="labeled">Inventory</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>Water bottle</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>128</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>T-shirt</s-table-cell>
        <s-table-cell>
          <s-badge tone="warning">Low stock</s-badge>
        </s-table-cell>
        <s-table-cell>15</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Display data in list format

Use the `variant` property to display data as stacked key-value pairs instead of as a grid. This is the default layout on mobile devices. This example shows a customer table rendered in list format.

## html

```html
<s-section padding="none">
  <s-table variant="list">
    <s-table-header-row>
      <s-table-header listSlot="kicker">ID</s-table-header>
      <s-table-header listSlot="primary">Customer</s-table-header>
      <s-table-header listSlot="secondary">Email</s-table-header>
      <s-table-header listSlot="inline">Status</s-table-header>
      <s-table-header listSlot="labeled" format="numeric">
        Orders
      </s-table-header>
      <s-table-header listSlot="labeled" format="currency">
        Total spent
      </s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>#1001</s-table-cell>
        <s-table-cell>Sarah Johnson</s-table-cell>
        <s-table-cell>sarah@example.com</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>23</s-table-cell>
        <s-table-cell>$1,245.50</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>#1002</s-table-cell>
        <s-table-cell>Mike Chen</s-table-cell>
        <s-table-cell>mike@example.com</s-table-cell>
        <s-table-cell>
          <s-badge tone="neutral">Inactive</s-badge>
        </s-table-cell>
        <s-table-cell>7</s-table-cell>
        <s-table-cell>$432.75</s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>#1003</s-table-cell>
        <s-table-cell>Emma Davis</s-table-cell>
        <s-table-cell>emma@example.com</s-table-cell>
        <s-table-cell>
          <s-badge tone="success">Active</s-badge>
        </s-table-cell>
        <s-table-cell>15</s-table-cell>
        <s-table-cell>$892.25</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

***

## Best practices

* **Use for structured, comparable data:** The component works best when displaying multiple records with consistent attributes that merchants need to scan and compare. For simple lists without comparison needs, consider using a simpler component.
* **Design for mobile transformation:** The component automatically converts to a list layout on mobile devices. Ensure your column headers and data make sense when displayed as stacked key-value pairs rather than a grid.
* **Keep column counts reasonable:** Tables with many columns become difficult to scan and require horizontal scrolling. Aim for the minimum columns needed to support user tasks, and consider whether some data could be revealed on demand.
* **Provide clear column headers:** Column headers help merchants understand what each column represents. Write concise, descriptive headers that clearly identify the data type or attribute.
* **Consider data volume:** Large tables impact performance and user experience. Use pagination for datasets with more than 50-100 rows, or consider whether filtering or search would help merchants find specific records more efficiently.

***

## Limitations

* The component doesn't include built-in sorting or search functionality. You'll need to implement these features yourself if merchants need to organize data within the table. For filtering, use the `filters` slot to add filter UI such as a search field.
* The component doesn't support sticky headers that remain visible during scrolling. If merchants need to reference column headers while viewing data further down the table, consider using pagination to keep datasets smaller.

***


---

## Source: text.md

# Text

The text component displays inline text with specific visual styles or tones. Use text to emphasize or differentiate words or phrases within paragraphs or other block-level components, applying weight, color, or semantic styling.

Text supports multiple visual variants, alignment options, and line clamping for flexible inline typography control. For block-level text content, use [paragraph](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/paragraph).

#### Use cases

* **Labels and descriptions:** Display descriptive text for form fields or sections.
* **Instructions:** Provide usage instructions or help text for complex features.
* **Status messages:** Show status messages, confirmations, or informational text.
* **Content display:** Present product descriptions, order notes, or customer information.

***

## Properties

Configure the following properties on the text component.

* **font​Variant​Numeric**

  **"auto" | "normal" | "tabular-nums"**

  **Default: 'auto'**

  **required**

  The rendering style for numbers in the font.

  * `auto`: Inherits the setting from the parent element.
  * `normal`: Uses the font's default numeric glyphs.
  * `tabular-nums`: Uses fixed-width numeric glyphs, ensuring numbers align vertically in tables or lists.

  Learn more about the [font-variant-numeric property](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric).

* **color**

  **"base" | "subdued"**

  **Default: 'base'**

  **required**

  The color emphasis level that controls visual intensity.

  * `base`: Primary color for body text, standard UI elements, and general content with good readability.
  * `subdued`: Deemphasized color for secondary text, supporting labels, and less critical interface elements.

* **tone**

  **"info" | "success" | "warning" | "critical" | "auto" | "neutral" | "caution"**

  **Default: 'auto'**

  **required**

  The semantic tone that's applied to the text, which changes its color to convey meaning.

  * `info`: Informational content or helpful tips (blue).
  * `success`: Positive outcomes or successful states (green).
  * `warning`: Important warnings about potential issues (orange).
  * `critical`: Urgent problems or destructive actions (red).
  * `auto`: Automatically determined based on context.
  * `neutral`: General information without specific intent (gray).
  * `caution`: Advisory notices that need attention (yellow).

* **type**

  **"strong" | "generic" | "address" | "redundant"**

  **Default: 'generic'**

  **required**

  The semantic type and styling treatment for the text content.

  * `strong`: Emphasizes the text with strong importance, typically displayed in bold.
  * `generic`: Standard text with no special semantic meaning or styling.
  * `address`: Marks the text as contact information, such as a physical or email address.
  * `redundant`: Indicates the text is redundant or duplicated information for screen reader context.

* **dir**

  **"" | "auto" | "ltr" | "rtl"**

  **Default: ''**

  **required**

  Indicates the directionality of the element’s text.

  * `""`: The direction is inherited from parent elements (equivalent to not setting the attribute).
  * `auto`: The user agent determines the direction based on the content.
  * `ltr`: The languages written from left to right (such as English).
  * `rtl`: The languages written from right to left (such as Arabic).

  Learn more about the [dir attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir).

* **accessibility​Visibility**

  **"visible" | "hidden" | "exclusive"**

  **Default: 'visible'**

  **required**

  The visibility mode of the element for both visual and assistive technology users.

  * `visible`: The element is visible to all users (both sighted users and screen readers).
  * `hidden`: The element is visually visible but hidden from screen readers. Use this for decorative elements that don't provide meaningful information.
  * `exclusive`: The element is visually hidden but announced by screen readers. Use this for screen-reader-only content like skip links or additional context.

* **interest​For**

  **string**

  **required**

  The ID of the component to show when users hover over or focus on this component. Use this to connect interactive components to popovers or tooltips that provide additional context or information.

### Slots

The text component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The text content displayed within the text component, which applies semantic meaning and styling appropriate to the specified text type.

***

## Examples

### Add inline text with emphasis

Create inline text elements with semantic types to add structure and meaning. This example shows strong text for a label paired with regular text for the value.

## html

```html
<s-paragraph>
  <s-text type="strong">Name: </s-text>
  <s-text>Jane Doe</s-text>
</s-paragraph>
```

### Communicate status with tones

Apply semantic tones to signal different statuses inline. This example shows `success`, `critical`, and `warning` tones for common order and inventory states.

## html

```html
<s-stack gap="small">
  <s-text tone="success">Order fulfilled</s-text>
  <s-text tone="critical">Payment failed</s-text>
  <s-text tone="warning">Low inventory</s-text>
</s-stack>
```

### Display a semantic address

Set the `type` property to `address` to render contact information with proper semantic meaning. This example shows a formatted address that screen readers identify as address content.

## html

```html
<s-text type="address">
  123 Commerce Street, Toronto, ON M5V 2H1
</s-text>
```

### De-emphasize secondary information

Set the `color` property to `subdued` for secondary metadata like timestamps and supplementary details. This example shows a subdued text element for a last-updated indicator.

## html

```html
<s-text color="subdued">
  Last updated 2 hours ago
</s-text>
```

### Align numbers with tabular formatting

Set the `fontVariantNumeric` property to `tabular-nums` to render numbers with consistent widths for even alignment in data displays. This example shows tabular number formatting for a price.

## html

```html
<s-text fontVariantNumeric="tabular-nums">
  $1,234.56
</s-text>
```

### Add screen-reader-only text

Use the `accessibilityVisibility` property to provide additional context for screen readers without affecting the visual layout. This example shows hidden text that communicates pricing context to assistive technologies.

## html

```html
<s-text accessibilityVisibility="exclusive">
  Product prices include tax
</s-text>
```

### Associate text with a tooltip

Use the `interestFor` property to connect text to a tooltip, displaying additional context on hover or focus. This example shows explanatory text that triggers a tooltip with SKU details.

## html

```html
<s-tooltip id="sku-tooltip">
  SKU must be unique across all products and cannot be changed after creation
</s-tooltip>
<s-text color="subdued" interestFor="sku-tooltip">
  What is a product SKU?
</s-text>
```

### Render right-to-left text

Set the `dir` property to `rtl` for right-to-left languages like Arabic and Hebrew. This example shows text rendered in Arabic with right-to-left direction.

## html

```html
<s-text dir="rtl">
  محتوى النص باللغة العربية
</s-text>
```

***

## Best practices

* **Apply semantic types to improve meaning:** Use `strong` for key words or phrases that need emphasis, `address` for contact information like physical or email addresses, and `redundant` for screen reader context when content is visually duplicated. Semantic types help screen readers convey the correct meaning to merchants.
* **Emphasize sparingly and strategically:** Use strong to emphasize key words or numbers within sentences, not entire sentences. Too much emphasis dilutes its effectiveness and makes content harder to scan.
* **Choose appropriate tones for status:** Apply tones like critical, success, or caution to communicate status inline. Tones draw attention to important information but work best when paired with clear language, not used alone.
* **Consider contrast for subdued text:** Subdued text works well for timestamps and metadata, but avoid using it for critical information that merchants must read.

***

## Limitations

* Text renders inline by default and flows with surrounding content. For block-level text with spacing, use the [paragraph](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/paragraph) component or wrap in layout components.
* The component doesn't include text truncation or ellipsis. Long text will wrap or overflow depending on the container. Use other components like [heading](https://shopify.dev/docs/api/app-home/polaris-web-components/typography-and-content/heading) with line clamping if truncation is needed.
* Tone colors are optimized for light backgrounds. Using tones on dark or colored backgrounds might not meet accessibility contrast requirements.

***


---

## Source: text-area.md

# Text area

The text area component captures multi-line text input. Use it to collect descriptions, notes, comments, or other extended text content.

The component supports configurable height, character limits, and validation. For single-line text input, use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field).

#### Use cases

* **Product descriptions:** Collect detailed product descriptions or extended content.
* **Notes and comments:** Capture merchant notes, internal comments, or instructions.
* **Configuration text:** Input multi-line configuration values like custom code or templates.
* **Detailed input:** Collect any multi-line textual information from merchants.

***

## Properties

Configure the following properties on the text area component.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **rows**

  **number**

  **Default: 2**

  **required**

  A number of visible text lines.

* **value**

  **string**

  **required**

  The current text value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input.

* **autocomplete**

  **"on" | "off" | TextAutocompleteField | \`section-${string} one-time-code\` | "shipping one-time-code" | "billing one-time-code" | \`section-${string} shipping one-time-code\` | \`section-${string} billing one-time-code\` | \`section-${string} language\` | \`section-${string} organization\` | \`section-${string} name\` | ... 141...**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### TextAutocompleteField

Represents autocomplete values that are valid for text input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for text-based inputs. Available values: - \`name\` - Full name - \`given-name\` - First name - \`additional-name\` - Middle name - \`family-name\` - Last name - \`nickname\` - Nickname or handle - \`username\` - Username for login - \`honorific-prefix\` - Name prefix (Mr., Mrs., Dr.) - \`honorific-suffix\` - Name suffix (Jr., Sr., III) - \`organization\` - Company or organization name - \`organization-title\` - Job title or position - \`address-line1\` - Street address (first line) - \`address-line2\` - Street address (second line) - \`address-line3\` - Street address (third line) - \`address-level1\` - State or province - \`address-level2\` - City or town - \`address-level3\` - District or locality - \`address-level4\` - Neighborhood or suburb - \`street-address\` - Complete street address (multi-line) - \`postal-code\` - Postal or ZIP code - \`country\` - Country code (US, CA, GB) - \`country-name\` - Country name (United States, Canada) - \`language\` - Preferred language - \`sex\` - Gender or sex - \`one-time-code\` - One-time codes for authentication - \`transaction-currency\` - Currency code (USD, EUR, GBP) - \`cc-name\` - Name on credit card - \`cc-given-name\` - First name on credit card - \`cc-additional-name\` - Middle name on credit card - \`cc-family-name\` - Last name on credit card - \`cc-type\` - Credit card type (Visa, Mastercard)

```ts
'language' | 'organization' | 'name' | 'additional-name' | 'address-level1' | 'address-level2' | 'address-level3' | 'address-level4' | 'address-line1' | 'address-line2' | 'address-line3' | 'country-name' | 'country' | 'family-name' | 'given-name' | 'honorific-prefix' | 'honorific-suffix' | 'nickname' | 'one-time-code' | 'organization-title' | 'postal-code' | 'sex' | 'street-address' | 'transaction-currency' | 'username' | 'cc-additional-name' | 'cc-family-name' | 'cc-given-name' | 'cc-name' | 'cc-type'
```

### Events

The text area component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text area loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text area value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text area receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the text area.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic text area

Add a multi-line text input for collecting longer content from merchants. This example shows a text area with a pre-filled shipping address and a set number of visible rows.

## html

```html
<s-text-area
  label="Shipping address"
  value="1776 Barnes Street, Orlando, FL 32801"
  rows="3"
></s-text-area>
```

### Collect text with a placeholder

Collect longer text like product descriptions with a placeholder to guide input. This example shows an empty text area with placeholder text and autocomplete disabled.

## html

```html
<s-text-area
  label="Product description"
  placeholder="Enter a detailed description..."
  autocomplete="off"
></s-text-area>
```

### Limit input length with a character cap

Set a maximum character length to keep input concise, such as for SEO meta descriptions. This example shows a text area with a 160-character limit and help text explaining the constraint.

## html

```html
<s-text-area
  label="Meta description"
  max-length="160"
  details="Appears in search results. Keep under 160 characters for best visibility."
  placeholder="Write a compelling description that will appear in Google search results..."
  rows="3"
  autocomplete="off"
></s-text-area>
```

### Show a validation error

Display an error message when the entered text does not meet validation requirements. This example shows a text area with a minimum length constraint and an error explaining what is needed.

## html

```html
<s-text-area
  label="Reason for return"
  error="Please provide a detailed explanation for the return request. This helps us improve our products and process the refund faster."
  minLength="20"
  placeholder="Explain why the customer is returning this item..."
  rows="3"
  autocomplete="off"
></s-text-area>
```

### Disable or make a text area read-only

Prevent editing by making a text area read-only or fully disabled. This example shows a read-only field for viewing order notes and a disabled field for internal comments.

## html

```html
<s-stack gap="base">
  <s-text-area
    label="Order notes"
    value="Customer requested gift wrapping."
    readOnly
    rows="2"
  ></s-text-area>


  <s-text-area
    label="Internal comments"
    value="Pending review by fulfillment team."
    disabled
    rows="2"
  ></s-text-area>
</s-stack>
```

***

## Best practices

* **Set appropriate initial height:** The visible row count sets merchants' expectations for how much content to provide. A small textarea suggests brief input, while a larger one indicates more detailed content is expected.
* **Set realistic length constraints:** Define maximum and minimum character limits that reflect actual requirements. Communicate these limits clearly so merchants understand how much content they need to provide.
* **Provide helpful placeholder examples:** Show merchants what kind of content and level of detail you expect. Good placeholder text demonstrates format and tone rather than just stating the field's purpose.
* **Give real-time feedback on length limits:** When enforcing maximum length, show merchants how many characters they have remaining. This helps them craft their content within constraints without exceeding limits.

***

## Limitations

* The `maxLength` attribute prevents typing but doesn't reliably prevent pasting longer content. Browsers handle this differently. Always validate length server-side.
* The component only accepts plain text. If you need bold, italics, lists, or other formatting, you must implement a rich text editor or use plain text with Markdown syntax.

***


---

## Source: text-field.md

# Text field

The text field component captures single-line text input. Use it to collect short, free-form information like names, titles, or identifiers.

The component supports various input configurations including placeholders, character limits, and validation. For multi-line text entry, use [text area](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-area). For specialized input types, use [email field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/email-field), [URL field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/url-field), [password field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/password-field), or [search field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/search-field).

#### Use cases

* **General input:** Collect titles, names, SKUs, or other short text values.
* **Product attributes:** Capture product properties like brand, model, or category.
* **Configuration values:** Input configuration settings requiring single-line text.
* **Search queries:** Provide search input fields for filtering or finding resources.

***

## Text​Field

Configure the following properties on the text field component.

* **icon**

  **"replace" | "search" | "split" | "link" | "edit" | "info" | "incomplete" | "complete" | "product" | "variant" | "collection" | "select" | "color" | "money" | "order" | "code" | ... 542 more ... | AnyString**

  **Default: ''**

  **required**

  An icon displayed inside the field to provide visual context about the expected input or field purpose. Commonly used for search fields, currency inputs, or to indicate field type. Accepts any icon name from the icon library or a custom string identifier.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **prefix**

  **string**

  **Default: ''**

  **required**

  A non-editable text value displayed immediately before the editable portion of the field. This is useful for displaying an implied part of the value, such as `https://` or `+353`.

  This text can't be edited by the user and is not included in the field's value. The prefix might not appear until the user interacts with the field. For example, an inline label might occupy the prefix position until the user focuses the field.

* **suffix**

  **string**

  **Default: ''**

  **required**

  A non-editable text value displayed immediately after the editable portion of the field. This is useful for displaying an implied part of the value, such as `@shopify.com` or `%`.

  This text can't be edited by the user and is not included in the field's value. The suffix might not appear until the user interacts with the field. For example, an inline label might occupy the suffix position until the user focuses the field.

* **value**

  **string**

  **required**

  The current text value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input.

* **autocomplete**

  **"on" | "off" | TextAutocompleteField | \`section-${string} one-time-code\` | "shipping one-time-code" | "billing one-time-code" | \`section-${string} shipping one-time-code\` | \`section-${string} billing one-time-code\` | \`section-${string} language\` | \`section-${string} organization\` | \`section-${string} name\` | ... 141...**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### AnyString

A utility type that enables autocomplete for specific string literals while still accepting any string value. By intersecting \`string\` with an empty object type, this prevents TypeScript from widening literal types, preserving IDE suggestions for known values while maintaining flexibility for custom strings.

```ts
string & {}
```

### TextAutocompleteField

Represents autocomplete values that are valid for text input fields. This is a subset of \`AnyAutocompleteField\` containing only fields suitable for text-based inputs. Available values: - \`name\` - Full name - \`given-name\` - First name - \`additional-name\` - Middle name - \`family-name\` - Last name - \`nickname\` - Nickname or handle - \`username\` - Username for login - \`honorific-prefix\` - Name prefix (Mr., Mrs., Dr.) - \`honorific-suffix\` - Name suffix (Jr., Sr., III) - \`organization\` - Company or organization name - \`organization-title\` - Job title or position - \`address-line1\` - Street address (first line) - \`address-line2\` - Street address (second line) - \`address-line3\` - Street address (third line) - \`address-level1\` - State or province - \`address-level2\` - City or town - \`address-level3\` - District or locality - \`address-level4\` - Neighborhood or suburb - \`street-address\` - Complete street address (multi-line) - \`postal-code\` - Postal or ZIP code - \`country\` - Country code (US, CA, GB) - \`country-name\` - Country name (United States, Canada) - \`language\` - Preferred language - \`sex\` - Gender or sex - \`one-time-code\` - One-time codes for authentication - \`transaction-currency\` - Currency code (USD, EUR, GBP) - \`cc-name\` - Name on credit card - \`cc-given-name\` - First name on credit card - \`cc-additional-name\` - Middle name on credit card - \`cc-family-name\` - Last name on credit card - \`cc-type\` - Credit card type (Visa, Mastercard)

```ts
'language' | 'organization' | 'name' | 'additional-name' | 'address-level1' | 'address-level2' | 'address-level3' | 'address-level4' | 'address-line1' | 'address-line2' | 'address-line3' | 'country-name' | 'country' | 'family-name' | 'given-name' | 'honorific-prefix' | 'honorific-suffix' | 'nickname' | 'one-time-code' | 'organization-title' | 'postal-code' | 'sex' | 'street-address' | 'transaction-currency' | 'username' | 'cc-additional-name' | 'cc-family-name' | 'cc-given-name' | 'cc-name' | 'cc-type'
```

### Slots

The text field component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **accessory**

  **HTMLElement**

  Additional interactive content displayed within the text field.

  Accepts button and clickable components with text content only. Other component types or complex layouts are not supported.

### Events

The text field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the text field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the text field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Add a basic text field

Add a single-line text input for collecting short-form information from merchants. This example shows a text field with a label, pre-filled value, and placeholder.

## html

```html
<s-text-field
  label="Store name"
  value="Jaded Pixel"
  placeholder="Become a merchant"
></s-text-field>
```

### Add an icon to a text field

Add an icon to a text field to help merchants quickly identify its purpose. This example shows a text field with a search icon and placeholder text.

## html

```html
<s-text-field
  label="Search"
  icon="search"
  placeholder="Search products..."
></s-text-field>
```

### Provide specific error messages for merchant context

Provide specific error messages to tell merchants what went wrong and what correction is needed. This example shows three text fields contrasting a vague error, a specific validation error, and a business rule error.

## html

```html
<s-stack gap="base">
  <!-- Generic error (avoid) -->
  <s-text-field label="Product weight" error="Invalid value"></s-text-field>


  <!-- Specific error (preferred) -->
  <s-text-field
    label="Product weight"
    error="Weight must be greater than 0 and less than 500 pounds for shipping calculations"
  ></s-text-field>


  <!-- Business rule error -->
  <s-text-field
    label="SKU"
    error="SKU 'TSHIRT-001' already exists. SKUs must be unique across all products."
  ></s-text-field>
</s-stack>
```

### Add a prefix and suffix

Add a prefix or suffix to provide context for the expected value, such as a country code or card type. This example shows a phone number field with a prefix and a credit card field with a suffix.

## html

```html
<s-stack gap="small">
  <s-text-field label="Phone number" prefix="+03" />
  <s-text-field
    label="Credit Card Number"
    value="1234 5678 9012 3456"
    suffix="VISA"
  />
</s-stack>
```

### Add an accessory to a text field

Place an interactive element like an icon or button inside a text field using the accessory slot. This example shows a text field with an info icon that triggers a tooltip.

## html

```html
<s-tooltip id="info-tooltip">This is info tooltip</s-tooltip>
<s-text-field label="Discount code" />
```

### Disable or make a text field read-only

Prevent editing by making a text field read-only or fully disabled. This example shows a read-only store URL that merchants can copy and a disabled account ID.

## html

```html
<s-stack gap="base">
  <s-text-field
    label="Store URL"
    value="my-store.myshopify.com"
    readOnly
  ></s-text-field>


  <s-text-field
    label="Account ID"
    value="acct_12345"
    disabled
  ></s-text-field>
</s-stack>
```

***

## Best practices

* **Make expected input clear:** Merchants should immediately understand what to enter and in what format. Ambiguous labels and placeholders force merchants to guess, leading to validation errors and frustration.
* **Provide visual context:** Prefixes and suffixes help merchants understand the type of value expected and its format. Without context, merchants might not know whether they're entering a complete URL or just a subdomain, a full price or just the amount.
* **Set constraints that match requirements:** Define character limits and validation rules based on actual business needs, not arbitrary numbers. Communicate these constraints clearly so merchants know what's expected.
* **Give helpful feedback:** Show merchants whether their input is valid as they type, not just after they submit. When input is invalid, explain specifically what's wrong and how to fix it rather than showing generic error messages.

***

## Limitations

* The `maxLength` attribute prevents typing beyond the limit, but in some edge cases, pasted or programmatically set content might exceed `maxLength`. Always validate length server-side.
* The `accessory` slot renders content at the end of the field. For best results, use [button](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button) or [clickable](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/clickable) components with text content.

***


---

## Source: thumbnail.md

# Thumbnail

The thumbnail component displays small preview images representing content, products, or media items. Use thumbnail to provide visual identification in lists, tables, or cards where space is constrained and quick recognition is important.

Thumbnails support multiple sizes, alt text for accessibility, and fallback states for missing images. For full-size images, use [image](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/image). For user profile images, use [avatar](https://shopify.dev/docs/api/app-home/polaris-web-components/media-and-visuals/avatar).

#### Use cases

* **Image previews:** Display small product image previews in lists or forms.
* **Visual identification:** Help merchants quickly identify resources with thumbnail images.
* **Compact displays:** Show images in space-constrained interfaces like resource items.
* **Gallery previews:** Create preview galleries of product images or media.

***

## Properties

Configure the following properties on the thumbnail component.

* **src**

  **string**

  **required**

  The image source (either a remote URL or a local file resource).

  When the image is loading or no `src` is provided, a placeholder is rendered.

* **alt**

  **string**

  **Default: \`\`**

  **required**

  Alternative text that describes the image for accessibility.

  Provides a text description of the image for users with assistive technology and serves as a fallback when the image fails to load. A well-written description enables people with visual impairments to understand non-text content.

  When a screen reader encounters an image, it reads this description aloud. When an image fails to load, this text displays on screen, helping all users understand what content was intended.

  Learn more about [writing effective alt text](https://www.shopify.com/ca/blog/image-alt-text#4) and the [alt attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#alt).

* **size**

  **"small" | "small-200" | "small-100" | "base" | "large" | "large-100"**

  **Default: 'base'**

  **required**

  The size of the product thumbnail image.

  * `small-200`: Smallest thumbnail size, ideal for compact product lists or tables.
  * `small-100`: Very small thumbnail, suitable for dense layouts.
  * `small`: Small thumbnail for space-constrained contexts.
  * `base`: Default size that balances visibility and space efficiency.
  * `large`: Larger thumbnail for featured products or detailed views.
  * `large-100`: Extra large thumbnail for prominent product display.

### Events

The thumbnail component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **error**

  **OnErrorEventHandler**

  **required**

  A callback fired when the thumbnail image fails to load.

  Learn more about the [error event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/error_event).

* **load**

  **CallbackEventListener\<typeof tagName> | null**

  **required**

  A callback fired when the thumbnail image successfully loads.

  Learn more about the [load event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/load_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Display a thumbnail

Display small preview images for products or items. This example presents a basic thumbnail with source URL and alt text for accessibility.

## html

```html
<s-thumbnail
  alt="Image of white sneakers"
  src="https://cdn.shopify.com/static/images/polaris/thumbnail-wc_src.jpg"
></s-thumbnail>
```

### Show an empty state

Show a placeholder when no image is available. This example displays a thumbnail without a source that renders a default icon.

## html

```html
<s-thumbnail alt="No image available" size="base"></s-thumbnail>
```

### Adjust the size

Adapt thumbnail prominence to different contexts. This example displays `small-200`, `base`, and `large` sizes in a vertical stack.

## html

```html
<s-stack gap="large-100">
  <s-thumbnail
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Image of indoor plant"
    size="small-200"
  ></s-thumbnail>
  <s-thumbnail
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Image of indoor plant"
    size="base"
  ></s-thumbnail>
  <s-thumbnail
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Image of indoor plant"
    size="large"
  ></s-thumbnail>
</s-stack>
```

### Handle load events

Respond to image loading success or failure. This example uses `load` and `error` event listeners to update the UI based on the loading result.

## html

```html
<s-stack direction="inline" gap="base" alignItems="center">
  <s-thumbnail
    id="product-thumbnail"
    src="https://cdn.shopify.com/static/sample-product/House-Plant1.png"
    alt="Image of indoor plant"
    size="small-200"
  />
  <s-text id="status-text">Loading...</s-text>
</s-stack>


<script>
  const thumbnail = document.getElementById('product-thumbnail');
  const statusText = document.getElementById('status-text');


  thumbnail.addEventListener('load', () => {
    statusText.textContent = 'Image loaded';
  });


  thumbnail.addEventListener('error', () => {
    statusText.textContent = 'Failed to load image';
  });
</script>
```

***

## Useful for

* Identifying items visually in lists, tables, or cards.
* Seeing a preview of images before uploading or publishing.
* Distinguishing between similar items by their appearance.
* Confirming the correct item is selected.

***

## Best practices

* `small-200`: use in very small areas.
* `small`: use in small areas.
* `base`: use as the default size.
* `large`: use when thumbnail is a focal point.

***

## Content guidelines

Alternative text should be accurate, concise, and descriptive:

* Use "Image of", "Photo of" prefix.
* Be primary visual content: "Image of a woman with curly brown hair smiling".
* Include relevant emotions: "Image of a woman laughing with her hand on her face".

***


---

## Source: tooltip.md

# Tooltip

The tooltip component displays helpful information in a small overlay when users hover over or focus on an element. Use tooltip to provide additional context, explain functionality, or clarify terms without cluttering the interface with permanent text.

Tooltips support keyboard accessibility, positioning options, and activation on both hover and focus for inclusive interaction patterns.

#### Use cases

* **Contextual help:** Provide contextual help text on hover or focus.
* **Explanations:** Explain features, icons, or controls with tooltips.
* **Additional info:** Display additional information without cluttering the UI.
* **Accessibility:** Improve accessibility by providing text alternatives for icons.

***

## Properties

### Slots

The tooltip component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The informational text or elements displayed within the tooltip overlay, providing helpful context or explanations when users interact with the associated element.

  Only accepts text, paragraph components, and raw `textContent`.

***

## Examples

### Add a basic tooltip

Create a tooltip that provides supplementary information when a user hovers or focuses on a trigger element. This example shows a tooltip describing a toolbar button's action.

## html

```html
<s-tooltip id="bold-tooltip">Bold</s-tooltip>
<s-button interestFor="bold-tooltip" accessibilityLabel="Bold">B</s-button>
```

### Explain a term with a tooltip on text

Attach a tooltip to inline text to provide a definition or additional context on hover. This example shows a tooltip triggered by a text label that explains the shipping status.

## html

```html
<s-tooltip id="shipping-tooltip">This order has active shipping labels.</s-tooltip>
<s-text interestFor="shipping-tooltip">Shipping status</s-text>
```

### Describe an icon-only button with a tooltip

Add a tooltip to an icon-only button to clarify its action and provide an accessible description. This example shows an info button that displays a tooltip with product details on hover.

## html

```html
<s-tooltip id="info-tooltip">View product details and inventory status</s-tooltip>
<s-button interestFor="info-tooltip" accessibilityLabel="More information">
  <s-icon type="info"></s-icon>
</s-button>
```

### Show a keyboard shortcut in a tooltip

Include a keyboard shortcut in a tooltip to help merchants discover faster ways to perform actions. This example shows a Save button with a tooltip that displays the keyboard shortcut.

## html

```html
<s-tooltip id="save-shortcut">Save (⌘S)</s-tooltip>
<s-button interestFor="save-shortcut">Save</s-button>
```

***

## Best practices

* **Use tooltips for helpful but non-essential information:** The component works best for supplementary details that enhance understanding without being critical. Never hide essential information, errors, or required instructions in tooltips.
* **Perfect for icon-only buttons:** Icon buttons need tooltips to clarify what they do. Include the button's action and keyboard shortcut if available to help merchants work efficiently.
* **Keep tooltip content brief and clear:** Aim for a short sentence or phrase. Long tooltip content is hard to read and suggests the information might need a more prominent placement in the UI.
* **Recognize when tooltips indicate a design problem:** If you're adding many tooltips to explain your interface, the design itself might be unclear. Consider improving labels, layout, or information architecture instead.
* **Remember they're desktop-only:** Tooltips don't work on touch devices. If the information is important enough to need a tooltip, consider making it visible by default on mobile.

***

## Limitations

* Tooltips only appear on devices with a mouse or trackpad. They don't work on touch devices like phones and tablets, which limits their usefulness for mobile merchants.
* Tooltips can't contain interactive elements like links or buttons. They dismiss when the user moves away, making interaction impossible.
* The component doesn't provide built-in positioning controls. Tooltip placement is automatic and might not always appear in the ideal location for complex layouts.

***


---

## Source: unordered-list.md

# Unordered list

The unordered list component displays a bulleted list of related items where sequence isn't critical. Use unordered list to present collections of features, options, requirements, or any group of items where order doesn't affect meaning.

Unordered lists automatically add bullet points and support nested lists for hierarchical content organization. For sequential items where order is important, use [ordered list](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/ordered-list).

#### Use cases

* **Bulleted lists:** Display content in bulleted list format.
* **Non-sequential items:** Present items that don't have a specific order.
* **Feature lists:** List features, benefits, or attributes.
* **Structured content:** Organize content with semantic unordered lists.

### Slots

The unordered list component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The list entries displayed within the unordered list, where each item is marked with a bullet point. Only accepts list item components as children. Each list item represents a single bulleted entry in the list.

***

## List item

The list item component represents a single entry within an ordered list or unordered list. Use list item to structure individual points, steps, or items within a list, with each item automatically receiving appropriate list markers (bullets or numbers) from its parent list.

List item must be used as a direct child of ordered list or unordered list components. Each list item can contain text, inline formatting, or other components to create rich list content.

* **declare class ListItem extends PreactCustomElement implements ListItemProps { constructor(); }**

### Slots

The list item component supports slots for additional content placement within the component. Learn more about [using slots](https://shopify.dev/docs/api/polaris/using-polaris-web-components#slots).

* **children**

  **HTMLElement**

  The content displayed within the list item, which represents a single entry in an ordered or unordered list.

***

## Examples

### Add a bulleted list

Create a bulleted list of related items. This example shows a simple list of product color options.

## html

```html
<s-unordered-list>
  <s-list-item>Red shirt</s-list-item>
  <s-list-item>Green shirt</s-list-item>
  <s-list-item>Blue shirt</s-list-item>
</s-unordered-list>
```

### Create nested lists with sub-items

Nest unordered lists inside list items to organize hierarchical content with sub-items. This example shows a store setup checklist with nested shipping options under a parent item.

## html

```html
<s-stack gap="base">
  <s-box borderWidth="small-100" borderRadius="base" padding="base">
    <s-unordered-list>
      <s-list-item>Configure payment settings</s-list-item>
      <s-list-item>
        Set up shipping options
        <s-unordered-list>
          <s-list-item>Domestic shipping rates</s-list-item>
          <s-list-item>International shipping zones</s-list-item>
        </s-unordered-list>
      </s-list-item>
      <s-list-item>Add product descriptions</s-list-item>
    </s-unordered-list>
  </s-box>


  <s-box borderWidth="small-100" borderRadius="base" padding="base">
    <s-unordered-list>
      <s-list-item>Enable online payments</s-list-item>
      <s-list-item>Set up shipping rates</s-list-item>
      <s-list-item>Configure tax settings</s-list-item>
      <s-list-item>Add product descriptions</s-list-item>
    </s-unordered-list>
  </s-box>
</s-stack>
```

***

## Best practices

* **Use when order doesn't matter:** Unordered lists communicate a collection of related items without sequence or ranking. Use them for features, options, or benefits where the order isn't meaningful. When sequence matters, use [ordered list](https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/ordered-list) instead.
* **Keep items parallel in structure:** Consistent grammar and structure across list items makes content easier to scan and understand. Mixing different writing styles within a list creates cognitive friction for readers.
* **Write concise items:** List items work best as brief, scannable content. When items become long or complex, they lose the clarity and efficiency that makes lists valuable. Consider restructuring long items into separate sections.
* **Limit nesting depth:** Nested lists help organize hierarchical content, but deep nesting becomes difficult to follow. When you find yourself nesting beyond two levels, the content structure might be too complex for a list format.

***

## Limitations

* The component doesn't support custom bullet styles (like checkmarks, arrows, or custom icons). All unordered lists use standard bullet markers. If you need alternative markers, you'll need to create custom list styling.

***


---

## Source: url-field.md

# URL field

The URL field component collects URLs from users with built-in formatting and validation. Use URL field for website addresses, link destinations, or any URL input to provide URL-specific keyboard layouts and automatic validation.

URL fields support protocol prefixing, validation, and help text to guide users toward entering properly formatted web addresses. For general text input, use [text field](https://shopify.dev/docs/api/app-home/polaris-web-components/forms/text-field).

#### Use cases

* **Website links:** Collect product URLs, manufacturer websites, or reference links.
* **Integration endpoints:** Capture webhook URLs or API endpoints for integrations.
* **External resources:** Link to external resources like documentation or related products.
* **Media URLs:** Input URLs for external images, videos, or other media assets.

***

## Properties

Configure the following properties on the URL field component.

* **autocomplete**

  **"on" | "off" | \`section-${string} url\` | \`section-${string} photo\` | \`section-${string} impp\` | \`section-${string} home impp\` | \`section-${string} mobile impp\` | \`section-${string} fax impp\` | \`section-${string} pager impp\` | "shipping url" | "shipping photo" | "shipping impp" | "shipping home impp" | "shipping mobi...**

  **Default: 'on' for everything else**

  **required**

  Controls browser autofill behavior for the field.

  Basic values:

  * `on` - Enables autofill without specifying content type (default)
  * `off` - Disables autofill for sensitive data or one-time codes

  Specific field values describe the expected data type. You can optionally prefix these with:

  * `section-${string}` - Scopes autofill to a specific form section (when multiple forms exist on the same page)
  * `shipping` or `billing` - Indicates whether the data is for shipping or billing purposes
  * Both section and group (for example, `section-primary shipping email`)

  Providing a specific autofill token helps browsers suggest more relevant saved data.

  Learn more about the set of [autocomplete values](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill-detail-tokens) supported in browsers.

* **max​Length**

  **number**

  **Default: Infinity**

  **required**

  The maximum number of characters allowed in the field.

* **min​Length**

  **number**

  **Default: 0**

  **required**

  The minimum number of characters required in the field.

* **value**

  **string**

  **required**

  The current URL value in the field as a string. When setting this property programmatically, it updates the field's display value. When reading it, you get the user's current input. The field validates this value as a URL format when the user finishes editing.

* **default​Value**

  **string**

  **required**

  The initial value of the field when it first loads. Unlike `placeholder`, this is a real value that the user can edit and that gets submitted with the form. Once the user starts typing, their input replaces it. Changing this property after the field has loaded has no effect. To update the field value at any time, use `value` instead.

* **details**

  **string**

  **required**

  Supplementary text displayed below the checkbox to provide additional context, instructions, or help. Use this to explain what checking the box means or provide guidance to users. This text is announced to screen readers.

* **error**

  **string**

  **required**

  An error message displayed below the checkbox to indicate validation problems. When set, the checkbox is styled with error indicators and the message is announced to screen readers.

* **label**

  **string**

  **required**

  The text displayed as the field label, which identifies the purpose of the field to users. This label is associated with the field for accessibility and helps users understand what information to provide.

* **label​Accessibility​Visibility**

  **"visible" | "exclusive"**

  **Default: 'visible'**

  **required**

  Controls whether the label is visible to all users or only to screen readers.

  * `visible`: The label is shown to everyone (default).
  * `exclusive`: The label is visually hidden but still announced by screen readers.

  Use `exclusive` when the surrounding context makes the label redundant visually, but screen reader users still need it for clarity.

* **placeholder**

  **string**

  **required**

  The placeholder text displayed in the field when it's empty, providing a hint about the expected input format or value.

* **read​Only**

  **boolean**

  **Default: false**

  **required**

  Whether the field is read-only and can't be edited. Read-only fields remain focusable and their content is announced by screen readers.

* **required**

  **boolean**

  **Default: false**

  **required**

  Whether the field requires a value before form submission. Displays a visual indicator and adds semantic meaning, but doesn't automatically validate or show errors. Use the `error` property to display validation messages.

* **disabled**

  **boolean**

  **Default: false**

  **required**

  Whether the field is disabled, preventing any user interaction.

* **id**

  **string**

  **required**

  A unique identifier for the element. Use this to reference the element in JavaScript, link labels to form controls, or target specific elements for styling or scripting.

* **name**

  **string**

  **required**

  The name attribute for the field, used to identify the field's value when the form is submitted. Must be unique within the nearest containing form.

### Events

The URL field component provides event callbacks for handling user interactions. Learn more about [handling events](https://shopify.dev/docs/api/polaris/using-polaris-web-components#handling-events).

* **blur**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the URL field loses focus.

  Learn more about the [blur event](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

* **change**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the URL field value changes.

  Learn more about the [change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

* **focus**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the URL field receives focus.

  Learn more about the [focus event](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event).

* **input**

  **CallbackEventListener<'input'>**

  **required**

  A callback fired when the user inputs data into the URL field.

  Learn more about the [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event).

### CallbackEventListener

A function that handles events from UI components. This type represents an event listener callback that receives a \`CallbackEvent\` with a strongly-typed \`currentTarget\`. Use this for component event handlers like \`click\`, \`focus\`, \`blur\`, and other DOM events.

```ts
(EventListener & {
      (event: CallbackEvent<T>): void;
    }) | null
```

### CallbackEvent

An event object with a strongly-typed \`currentTarget\` property that references the specific HTML element that triggered the event. This type extends the standard DOM \`Event\` interface and ensures type safety when accessing the element that fired the event.

```ts
Event & {
  currentTarget: HTMLElementTagNameMap[T];
}
```

***

## Examples

### Collect a URL

Capture web addresses from users with URL-specific input. This example pairs a label with placeholder text guiding the expected format.

## html

```html
<s-url-field
  label="Your website"
  details="Enter your business website"
  placeholder="https://example.com"
></s-url-field>
```

### Set validation constraints

Enforce URL requirements before form submission. This example configures required validation with length constraints and custom error messages.

## html

```html
<s-url-field
  label="Company website"
  required
  minLength="10"
  maxLength="200"
  error="Please enter a valid website URL"
></s-url-field>
```

### Pre-fill a URL

Display a URL that users can copy but not edit. This example uses readOnly to prevent changes while keeping the value selectable and included in form submissions.

## html

```html
<s-url-field
  label="Profile URL"
  value="https://shop.myshopify.com"
  readOnly
></s-url-field>
```

### Show a disabled field

Show a URL in a non-interactive state. This example uses disabled to gray out the field and exclude it from form submission.

## html

```html
<s-url-field
  label="Store URL"
  value="https://your-store.myshopify.com"
  disabled
></s-url-field>
```

***

## Best practices

* **Validate URL structure:** Browser validation for URL fields is minimal and inconsistent. Implement your own validation to ensure URLs have proper structure, valid protocols, and acceptable formats for your use case.
* **Make the expected format clear:** Users need to know whether to include protocols, what protocols are acceptable, and what type of URL you're expecting. Show complete example URLs in placeholders to demonstrate the required format.
* **Handle missing protocols gracefully:** Users often forget to include `https://` when entering URLs. Decide whether to automatically add it, accept URLs without protocols, or show clear error messages explaining what's missing.
* **Set realistic length constraints:** URL length limits vary across browsers and servers. Set constraints based on where the URL will be used, not just arbitrary maximums. Communicate these limits clearly when they're necessary.
* **Provide clear context:** Make the URL's purpose obvious through labels and help text. Users entering a product image URL have different needs than those entering a social media profile link or external reference.

***

## Limitations

* The HTML5 URL input type (`type="url"`) has very basic validation that varies by browser. Most browsers only check for **://** somewhere in the string. Invalid URLs like **ht://invalid** might pass browser validation. Always implement comprehensive server-side URL validation.
* While RFC 3986 doesn't specify a maximum URL length, the practical recommended limit for broad compatibility across web clients and servers is 2,048 characters. Modern browsers support much longer URLs, but many servers have lower limits for request URIs. Setting `maxLength` above 2,048 might create URLs that work in some contexts but fail in others.
* URLs starting with **//** (protocol-relative, like **//example.com**) are technically valid but might not pass HTML5 URL validation. Users must include the full protocol (http:// or https://).
* This component doesn't automatically prepend **https://** if merchants omit the protocol. A value like **example.com** will be invalid and require manual correction. You must implement this behavior yourself if desired.
* URLs with special characters (spaces, quotes, Unicode) should be percent-encoded (%20, %22), but the component doesn't auto-encode. Provide guidance to merchants or implement encoding in your validation logic.

***


---

## Pattern: account-connection.md

# Account connection

Many apps integrate with external services like marketing platforms, sales channels, or analytics providers. The account connection composition gives merchants a clear interface to connect or disconnect these integrations.

Display connection status, the connected account name, and provide actions to connect or disconnect. Place this composition in your settings or on a dedicated integrations page.

#### Use cases

* Displaying connection status for sales channels or platforms
* Allowing merchants to connect or disconnect external accounts
* Integrating with marketing, social, or fulfillment services

***

## Examples

### Display connection status with connect button and terms

Merchants need to connect or disconnect external services (e.g. marketing platforms, sales channels) from your app. This pattern displays account connection layout with a connect button and terms. The [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) aligns account information and button, the [section](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/section) provides padding, and the terms text below describes the connection agreement.

##### jsx

```tsx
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
    <s-text>
      By clicking Connect, you agree to accept Sample App's terms and
      conditions. You'll pay a commission rate of 15% on sales made through
      Sample App.
    </s-text>
  </s-stack>
</s-section>
```

##### html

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
  <s-text>By clicking Connect, you agree to accept Sample App's terms and conditions. You'll pay a commission rate of 15% on sales made through Sample App.</s-text>
</s-stack>
</s-section>
```

### Confirm disconnect with Modal

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/modal-api) to confirm account disconnection before removing the integration.

##### jsx

```tsx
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
        <s-button
          variant="secondary"
          tone="critical"
          commandFor="disconnect-modal"
          command="--show"
        >
          Disconnect
        </s-button>
      </s-grid-item>
    </s-grid>
    <s-text color="subdued">
      Your account has been connected since January 15, 2025.
    </s-text>
  </s-stack>

  <s-modal id="disconnect-modal" heading="Disconnect account?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to disconnect your Puzzlify account? You'll need to reconnect to continue syncing data.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          Any pending syncs will be cancelled and your integration settings will be removed.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      commandFor="disconnect-modal"
      command="--hide"
    >
      Disconnect
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="disconnect-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-section>
```

##### html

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
        <s-button
          variant="secondary"
          tone="critical"
          commandFor="disconnect-modal"
          command="--show"
        >
          Disconnect
        </s-button>
      </s-grid-item>
    </s-grid>
    <s-text color="subdued">
      Your account has been connected since January 15, 2025.
    </s-text>
  </s-stack>

  <s-modal id="disconnect-modal" heading="Disconnect account?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to disconnect your Puzzlify account? You'll need to reconnect to continue syncing data.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          Any pending syncs will be cancelled and your integration settings will be removed.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      commandFor="disconnect-modal"
      command="--hide"
    >
      Disconnect
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="disconnect-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-section>
```

### Show connection feedback with Toast

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when an account is connected or disconnected.

##### jsx

```tsx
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
        <s-button
          variant="primary"
          onClick={() => {
            shopify.toast.show('Account connected successfully');
          }}
        >
          Connect
        </s-button>
      </s-grid-item>
    </s-grid>
    <s-text>
      By clicking Connect, you agree to accept Sample App's terms and
      conditions. You'll pay a commission rate of 15% on sales made through
      Sample App.
    </s-text>
  </s-stack>
</s-section>
```

##### html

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
    <s-text>
      By clicking Connect, you agree to accept Sample App's terms and
      conditions. You'll pay a commission rate of 15% on sales made through
      Sample App.
    </s-text>
  </s-stack>
</s-section>

<!-- 
Connect handler:
shopify.toast.show('Account connected successfully');
-->
```

***


---

## Pattern: app-card.md

# App card

Some tasks are better handled by specialized apps. The app card composition provides a consistent way to recommend complementary apps that extend your functionality or help merchants accomplish related tasks.

Use app cards to suggest integrations, recommend partners, or highlight apps that work well alongside yours. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Suggesting complementary apps to extend functionality
* Promoting integrations with related services
* Guiding merchants to explore analytics or marketing tools

***

## Examples

### Display a tappable app card with thumbnail and content

Merchants can discover and install complementary apps that extend your app's functionality. This pattern displays a tappable app card with thumbnail and content layout. The [clickable](https://shopify.dev/docs/api/app-home/web-components/actions/clickable) component wraps the card, the [thumbnail](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/thumbnail) shows the app icon, and the [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) aligns the content.

##### jsx

```tsx
<s-clickable
  href="https://apps.shopify.com/planet"
  border="base"
  borderRadius="base"
  padding="base"
  inlineSize="100%"
>
  <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
    <s-thumbnail
      size="small"
      src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
      alt="Shopify Planet icon"
     />
    <s-box>
      <s-heading>Shopify Planet</s-heading>
      <s-paragraph>Free</s-paragraph>
      <s-paragraph>
        Offer carbon-neutral shipping and showcase your commitment.
      </s-paragraph>
    </s-box>
    <s-stack justifyContent="start">
      <s-button
        href="https://apps.shopify.com/planet"
        icon="download"
        accessibilityLabel="Download Shopify Planet"
       />
    </s-stack>
  </s-grid>
</s-clickable>
```

##### html

```html
<s-clickable
  href="https://apps.shopify.com/planet"
  border="base"
  borderRadius="base"
  padding="base"
  inlineSize="100%"
>
  <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
      <s-thumbnail
        size="small"
        src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
        alt="Shopify Planet icon"
      ></s-thumbnail>
    <s-box>
      <s-heading>Shopify Planet</s-heading>
      <s-paragraph>Free</s-paragraph>
      <s-paragraph>
        Offer carbon-neutral shipping and showcase your commitment.
      </s-paragraph>
    </s-box>
    <s-stack justifyContent="start">
      <s-button
        href="https://apps.shopify.com/planet"
        icon="download"
        accessibilityLabel="Download Shopify Planet"
      ></s-button>
    </s-stack>
  </s-grid>
</s-clickable>
```

### Navigate to App Store

Use `href` attributes to navigate merchants to the App Store when they click the card or install button.

##### jsx

```tsx
<s-clickable
  href="https://apps.shopify.com/planet"
  border="base"
  borderRadius="base"
  padding="base"
  inlineSize="100%"
>
  <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
    <s-thumbnail
      size="small"
      src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
      alt="Shopify Planet icon"
    />
    <s-box>
      <s-heading>Shopify Planet</s-heading>
      <s-paragraph>Free</s-paragraph>
      <s-paragraph>
        Offer carbon-neutral shipping and showcase your commitment.
      </s-paragraph>
    </s-box>
    <s-stack justifyContent="start">
      <s-button
        href="https://apps.shopify.com/planet"
        icon="download"
        accessibilityLabel="Install Shopify Planet"
      />
    </s-stack>
  </s-grid>
</s-clickable>
```

##### html

```html
<s-clickable
  href="https://apps.shopify.com/planet"
  border="base"
  borderRadius="base"
  padding="base"
  inlineSize="100%"
>
  <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
    <s-thumbnail
      size="small"
      src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
      alt="Shopify Planet icon"
    ></s-thumbnail>
    <s-box>
      <s-heading>Shopify Planet</s-heading>
      <s-paragraph>Free</s-paragraph>
      <s-paragraph>
        Offer carbon-neutral shipping and showcase your commitment.
      </s-paragraph>
    </s-box>
    <s-stack justifyContent="start">
      <s-button
        href="https://apps.shopify.com/planet"
        icon="download"
        accessibilityLabel="Install Shopify Planet"
      ></s-button>
    </s-stack>
  </s-grid>
</s-clickable>
```

***


---

## Pattern: callout-card.md

# Callout card

When you release a new feature or want to highlight an opportunity, the callout card composition draws attention without being intrusive. It encourages merchants to take action with a clear message and prominent button.

Use callout cards sparingly to announce features, promote functionality, or guide merchants through common first actions. Remove them once merchants have engaged. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Announcing new features or integrations
* Driving adoption of app functionality
* Prompting common first actions after install

***

## Examples

### Display a callout card with illustration and call-to-action

Merchants can take action on new features or opportunities you highlight. This pattern presents a callout card that stacks content on smaller screens with a prominent illustration and call-to-action. The [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) uses responsive column templates. The illustration and button draw attention to important actions or promotions.

##### jsx

```tsx
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>Ready to create your custom puzzle?</s-heading>
        <s-paragraph>
          Start by uploading an image to your gallery or choose from one of our
          templates.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button> Upload image </s-button>
          <s-button tone="neutral" variant="tertiary">
            {" "}
            Browse templates{" "}
          </s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="Customize checkout illustration"
            aspectRatio="1/0.5"
           />
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
     />
  </s-grid>
</s-section>
```

##### html

```html
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>Ready to create your custom puzzle?</s-heading>
        <s-paragraph>
          Start by uploading an image to your gallery or choose from one of our templates.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button> Upload image </s-button>
          <s-button tone="neutral" variant="tertiary"> Browse templates </s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="Customize checkout illustration"
            aspectRatio="1/0.5"
          ></s-image>
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
    ></s-button>
  </s-grid>
</s-section>
```

### Navigate to feature pages

Use `href` attributes on buttons to navigate merchants to feature pages when they click CTA buttons.

##### jsx

```tsx
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>New: AI-powered puzzle suggestions</s-heading>
        <s-paragraph>
          Let our AI analyze your images and suggest the perfect puzzle configurations for maximum engagement.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button href="/app/ai-suggestions">Try it now</s-button>
          <s-button tone="neutral" variant="tertiary" href="/app/settings/ai">
            Learn more
          </s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="AI suggestions illustration"
            aspectRatio="1/0.5"
          />
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
    />
  </s-grid>
</s-section>
```

##### html

```html
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>New: AI-powered puzzle suggestions</s-heading>
        <s-paragraph>
          Let our AI analyze your images and suggest the perfect puzzle configurations for maximum engagement.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button href="/app/ai-suggestions">Try it now</s-button>
          <s-button tone="neutral" variant="tertiary" href="/app/settings/ai">Learn more</s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="AI suggestions illustration"
            aspectRatio="1/0.5"
          ></s-image>
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
    ></s-button>
  </s-grid>
</s-section>
```

### Show dismiss feedback with Toast

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when the callout card is dismissed.

##### jsx

```tsx
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>Ready to create your custom puzzle?</s-heading>
        <s-paragraph>
          Start by uploading an image to your gallery or choose from one of our
          templates.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button>Upload image</s-button>
          <s-button tone="neutral" variant="tertiary">
            Browse templates
          </s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="Customize checkout illustration"
            aspectRatio="1/0.5"
          />
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
      onClick={() => {
        shopify.toast.show('Card dismissed');
      }}
    />
  </s-grid>
</s-section>
```

##### html

```html
<s-section>
  <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
      gap="base"
      alignItems="center"
    >
      <s-grid gap="small-200">
        <s-heading>Ready to create your custom puzzle?</s-heading>
        <s-paragraph>
          Start by uploading an image to your gallery or choose from one of our
          templates.
        </s-paragraph>
        <s-stack direction="inline" gap="small-200">
          <s-button>Upload image</s-button>
          <s-button tone="neutral" variant="tertiary">Browse templates</s-button>
        </s-stack>
      </s-grid>
      <s-stack alignItems="center">
        <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
          <s-image
            src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
            alt="Customize checkout illustration"
            aspectRatio="1/0.5"
          ></s-image>
        </s-box>
      </s-stack>
    </s-grid>
    <s-button
      icon="x"
      tone="neutral"
      variant="tertiary"
      accessibilityLabel="Dismiss card"
    ></s-button>
  </s-grid>
</s-section>

<!-- 
Dismiss handler:
shopify.toast.show('Card dismissed');
-->
```

***


---

## Pattern: details.md

# Details

From the index, merchants need to edit and view individual resources. For React Router-based Shopify apps, a resource type's details route file will use the pattern `app.[resource].$id.jsx`. For example, `app.product.$id.jsx` for managing a single product through your app.

The details template provides an efficient dual-column layout that puts editable content front and center while keeping supporting information visible in the sidebar. Use the primary column for information that defines the resource. Use the secondary column for supporting information such as status, metadata, and summaries. Provide breadcrumb navigation so merchants can return to the previous page without using the browser back button.

The details pattern follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Creating, viewing, or editing individual resource objects
* Any form-heavy page where merchants need to see status or context while editing
* Pages that require a save/discard workflow

***

## Examples

### Present a product details view with editable fields and sidebar

Merchants need to edit and view a single resource with supporting info in the sidebar. This example presents a product details view for a Product Quality Auditor app with editable quality score fields in the main column and image and score in the sidebar.

##### jsx

```tsx
<form>
  <s-page heading="Mountain view">
    <s-link slot="breadcrumb-actions" href="/app/puzzles">
      Puzzles
    </s-link>
    <s-button slot="secondary-actions">Duplicate</s-button>
    <s-button slot="secondary-actions" tone="critical">Delete</s-button>
    {/* === */}
    {/* Puzzle information */}
    {/* === */}
    <s-section heading="Puzzle information">
      <s-grid gap="base">
        <s-text-field
          label="Puzzle name"
          name="name"
          labelAccessibilityVisibility="visible"
          placeholder="Enter puzzle name"
          value="Mountain view"
          details="Players will see this name when browsing puzzles."
        />
        <s-text-area
          label="Description"
          name="description"
          labelAccessibilityVisibility="visible"
          placeholder="Brief description of your puzzle"
          value="A beautiful mountain landscape puzzle"
          details="Help players understand what your puzzle features"
        />
        <s-money-field
          label="Price"
          name="price"
          labelAccessibilityVisibility="visible"
          placeholder="0.00"
          value="9.99"
          details="Set the price for this puzzle"
        />
        <s-url-field
          label="Reference image URL"
          name="reference-image-url"
          labelAccessibilityVisibility="visible"
          placeholder="https://example.com/image.jpg"
          details="Optional link to original image"
        />
      </s-grid>
    </s-section>

    {/* === */}
    {/* Puzzle templates */}
    {/* === */}
    <s-section heading="Puzzle templates">
      <s-grid gap="base">
        <s-grid
          gridTemplateColumns="1fr auto"
          gap="base"
          alignItems="center"
        >
          <s-grid-item>
            <s-search-field
              label="Search templates"
              labelAccessibilityVisibility="exclusive"
              placeholder="Search templates"
            />
          </s-grid-item>
          <s-grid-item>
            <s-button>Browse</s-button>
          </s-grid-item>
        </s-grid>
        <s-box
          background="strong"
          border="base"
          borderRadius="base"
          borderStyle="solid"
          overflow="hidden"
        >
          <s-table>
            <s-table-header-row>
              <s-table-header listSlot="primary">Template</s-table-header>
              <s-table-header>
                <s-stack alignItems="end">Actions</s-stack>
              </s-table-header>
              <s-table-header listSlot="secondary">
                <s-stack direction="inline" alignItems="end" />
              </s-table-header>
            </s-table-header-row>
            <s-table-body>
              <s-table-row>
                <s-table-cell>
                  <s-stack
                    direction="inline"
                    gap="base"
                    alignItems="center"
                  >
                    <s-box
                      border="base"
                      borderRadius="base"
                      overflow="hidden"
                      maxInlineSize="40px"
                      maxBlockSize="40px"
                    >
                      <s-image
                        alt="16-pieces puzzle template"
                        src="https://cdn.shopify.com/static/images/polaris/patterns/16-pieces.png"
                      />
                    </s-box>
                    16-pieces puzzle
                  </s-stack>
                </s-table-cell>
                <s-table-cell>
                  <s-stack alignItems="end">
                    <s-link>Preview</s-link>
                  </s-stack>
                </s-table-cell>
                <s-table-cell>
                  <s-stack alignItems="end">
                    <s-button
                      icon="x"
                      tone="neutral"
                      variant="tertiary"
                      accessibilityLabel="Remove 16-Pieces Puzzle template"
                    />
                  </s-stack>
                </s-table-cell>
              </s-table-row>
              <s-table-row>
                <s-table-cell>
                  <s-stack
                    direction="inline"
                    gap="base"
                    alignItems="center"
                  >
                    <s-box
                      border="base"
                      borderRadius="base"
                      overflow="hidden"
                      maxInlineSize="40px"
                      maxBlockSize="40px"
                    >
                      <s-image
                        alt="9-pieces puzzle template"
                        src="https://cdn.shopify.com/static/images/polaris/patterns/9-pieces.png"
                      />
                    </s-box>
                    9-pieces puzzle
                  </s-stack>
                </s-table-cell>
                <s-table-cell>
                  <s-stack
                    direction="inline"
                    gap="base"
                    justifyContent="end"
                  >
                    <s-link>Preview</s-link>
                  </s-stack>
                </s-table-cell>
                <s-table-cell>
                  <s-stack alignItems="end">
                    <s-button
                      icon="x"
                      tone="neutral"
                      variant="tertiary"
                      accessibilityLabel="Remove 9-Pieces Puzzle template"
                    />
                  </s-stack>
                </s-table-cell>
              </s-table-row>
              {/* Add more rows as needed here */}
              {/* If more than 10 rows are needed, details page tables should use the paginate, hasPreviousPage, hasNextPage, onPreviousPage, and onNextPage attributes to display and handle pagination) */}
            </s-table-body>
          </s-table>
        </s-box>
      </s-grid>
    </s-section>

    {/* === */}
    {/* Settings */}
    {/* === */}
    <s-section heading="Settings">
      <s-grid gap="base">
        <s-select label="Puzzle size" name="puzzle-size">
          <s-option value="small">Small (9" x 9")</s-option>
          <s-option value="medium" selected>
            Medium (18" x 24")
          </s-option>
          <s-option value="large">Large (24" x 36")</s-option>
        </s-select>
        <s-select label="Piece count" name="piece-count">
          <s-option value="250">250 pieces (Easy)</s-option>
          <s-option value="500" selected>
            500 pieces (Medium)
          </s-option>
          <s-option value="1000">1000 pieces (Hard)</s-option>
          <s-option value="2000">2000 pieces (Expert)</s-option>
        </s-select>
        <s-select label="Material" name="material">
          <s-option value="standard" selected>
            Standard cardboard
          </s-option>
          <s-option value="premium">Premium cardboard</s-option>
          <s-option value="wooden">Wooden pieces</s-option>
        </s-select>
        <s-number-field
          label="Quantity in stock"
          name="quantity-in-stock"
          labelAccessibilityVisibility="visible"
          value="50"
          min={0}
          placeholder="0"
          details="Current inventory quantity"
        />
        <s-switch
          label="Include reference image"
          name="include-reference-image"
          details="Ship a reference image with the puzzle"
        />
      </s-grid>
    </s-section>
    {/* Use the aside slot for sidebar content */}
    <s-box slot="aside">
      {/* === */}
      {/* Puzzle summary */}
      {/* === */}
      <s-section heading="Puzzle summary">
        <s-heading>Mountain view</s-heading>
        <s-unordered-list>
          <s-list-item>16-piece puzzle with medium difficulty</s-list-item>
          <s-list-item>Pieces can be rotated</s-list-item>
          <s-list-item>No time limit</s-list-item>
          <s-list-item>
            <s-stack direction="inline" gap="small">
              <s-text>Current status:</s-text>
              <s-badge color="base" tone="success">
                Active
              </s-badge>
            </s-stack>
          </s-list-item>
        </s-unordered-list>
      </s-section>
    </s-box>

    {/* Footer help */}
    <s-stack alignItems="center" paddingBlock="large">
      <s-text color="subdued">
        Learn more about <s-link href="https://help.shopify.com" target="_blank">puzzle best practices</s-link>.
      </s-text>
    </s-stack>
  </s-page>
</form>
```

##### html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>
    <title>Pattern</title>
  </head>
  <body>
    <!-- === -->
    <!-- Details page pattern -->
    <!-- === -->
    <form>
      <s-page heading="Mountain view">
        <s-link slot="breadcrumb-actions" href="/app/puzzles">Puzzles</s-link>
        <s-button slot="secondary-actions">Duplicate</s-button>
        <s-button slot="secondary-actions" tone="critical">Delete</s-button>
        <!-- === -->
        <!-- Puzzle information -->
        <!-- === -->
        <s-section heading="Puzzle information">
          <s-grid gap="base">
            <s-text-field
              label="Puzzle name"
              name="name"
              labelAccessibilityVisibility="visible"
              placeholder="Enter puzzle name"
              value="Mountain view"
              details="Players will see this name when browsing puzzles."
            ></s-text-field>
            <s-text-area
              label="Description"
              name="description"
              labelAccessibilityVisibility="visible"
              placeholder="Brief description of your puzzle"
              value="A beautiful mountain landscape puzzle"
              details="Help players understand what your puzzle features"
            ></s-text-area>
            <s-money-field
              label="Price"
              name="price"
              labelAccessibilityVisibility="visible"
              placeholder="0.00"
              value="9.99"
              details="Set the price for this puzzle"
            ></s-money-field>
            <s-url-field
              label="Reference image URL"
              name="reference-image-url"
              labelAccessibilityVisibility="visible"
              placeholder="https://example.com/image.jpg"
              details="Optional link to original image"
            ></s-url-field>
          </s-grid>
        </s-section>
        <!-- === -->
        <!-- Puzzle templates -->
        <!-- === -->
        <s-section heading="Puzzle templates">
          <s-grid gap="base">
            <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
              <s-grid-item>
                <s-search-field
                  label="Search templates"
                  labelAccessibilityVisibility="exclusive"
                  placeholder="Search templates"
                ></s-search-field>
              </s-grid-item>
              <s-grid-item>
                <s-button>Browse</s-button>
              </s-grid-item>
            </s-grid>
            <s-box
              background="strong"
              border="base"
              borderRadius="base"
              borderStyle="solid"
              overflow="hidden"
            >
              <s-table>
                <s-table-header-row>
                  <s-table-header listSlot="primary">Template</s-table-header>
                  <s-table-header>
                    <s-stack alignItems="end">Actions</s-stack>
                  </s-table-header>
                  <s-table-header listSlot="secondary">
                    <s-stack direction="inline" alignItems="end"></s-stack>
                  </s-table-header>
                </s-table-header-row>
                <s-table-body>
                  <s-table-row>
                    <s-table-cell>
                      <s-stack direction="inline" gap="base" alignItems="center">
                        <s-box
                          border="base"
                          borderRadius="base"
                          overflow="hidden"
                          maxInlineSize="40px"
                          maxBlockSize="40px"
                        >
                          <s-image
                            alt="16-pieces puzzle template"
                            src="https://cdn.shopify.com/static/images/polaris/patterns/16-pieces.png"
                          ></s-image>
                        </s-box>
                        16-pieces puzzle
                      </s-stack>
                    </s-table-cell>
                    <s-table-cell>
                      <s-stack alignItems="end">
                        <s-link>Preview</s-link>
                      </s-stack>
                    </s-table-cell>
                    <s-table-cell>
                      <s-stack alignItems="end">
                        <s-button
                          icon="x"
                          tone="neutral"
                          variant="tertiary"
                          accessibilityLabel="Remove 16-Pieces Puzzle template"
                        ></s-button>
                      </s-stack>
                    </s-table-cell>
                  </s-table-row>
                  <s-table-row>
                    <s-table-cell>
                      <s-stack direction="inline" gap="base" alignItems="center">
                        <s-box
                          border="base"
                          borderRadius="base"
                          overflow="hidden"
                          maxInlineSize="40px"
                          maxBlockSize="40px"
                        >
                          <s-image
                            alt="9-pieces puzzle template"
                            src="https://cdn.shopify.com/static/images/polaris/patterns/9-pieces.png"
                          ></s-image>
                        </s-box>
                        9-pieces puzzle
                      </s-stack>
                    </s-table-cell>
                    <s-table-cell>
                      <s-stack direction="inline" gap="base" justifyContent="end">
                        <s-link>Preview</s-link>
                      </s-stack>
                    </s-table-cell>
                    <s-table-cell>
                      <s-stack alignItems="end">
                        <s-button
                          icon="x"
                          tone="neutral"
                          variant="tertiary"
                          accessibilityLabel="Remove 9-Pieces Puzzle template"
                        ></s-button>
                      </s-stack>
                    </s-table-cell>
                  </s-table-row>
                  <!-- Add more rows as needed here -->
                  <!-- If more than 10 rows are needed, details page tables should use the paginate, hasPreviousPage, hasNextPage, onPreviousPage, and onNextPage attributes to display and handle pagination) -->
                </s-table-body>
              </s-table>
            </s-box>
          </s-grid>
        </s-section>
        <!-- === -->
        <!-- Settings -->
        <!-- === -->
        <s-section heading="Settings">
          <s-grid gap="base">
            <s-select label="Puzzle size" name="puzzle-size">
              <s-option value="small">Small (9" x 9")</s-option>
              <s-option value="medium" selected> Medium (18" x 24") </s-option>
              <s-option value="large">Large (24" x 36")</s-option>
            </s-select>
            <s-select label="Piece count" name="piece-count">
              <s-option value="250">250 pieces (Easy)</s-option>
              <s-option value="500" selected> 500 pieces (Medium) </s-option>
              <s-option value="1000">1000 pieces (Hard)</s-option>
              <s-option value="2000">2000 pieces (Expert)</s-option>
            </s-select>
            <s-select label="Material" name="material">
              <s-option value="standard" selected> Standard cardboard </s-option>
              <s-option value="premium">Premium cardboard</s-option>
              <s-option value="wooden">Wooden pieces</s-option>
            </s-select>
            <s-number-field
              label="Quantity in stock"
              name="quantity-in-stock"
              labelAccessibilityVisibility="visible"
              value="50"
              min="0"
              placeholder="0"
              details="Current inventory quantity"
            ></s-number-field>
            <s-switch
              label="Include reference image"
              name="include-reference-image"
              details="Ship a reference image with the puzzle"
            ></s-switch>
          </s-grid>
        </s-section>
        <!-- Use the aside slot for sidebar content -->
        <s-box slot="aside">
          <!-- === -->
          <!-- Puzzle summary -->
          <!-- === -->
          <s-section heading="Puzzle summary">
            <s-heading>Mountain view</s-heading>
            <s-unordered-list>
              <s-list-item>16-piece puzzle with medium difficulty</s-list-item>
              <s-list-item>Pieces can be rotated</s-list-item>
              <s-list-item>No time limit</s-list-item>
              <s-list-item>
                <s-stack direction="inline" gap="small">
                  <s-text>Current status:</s-text>
                  <s-badge color="base" tone="success">
                    Active
                  </s-badge>
                </s-stack>
              </s-list-item>
            </s-unordered-list>
          </s-section>
        </s-box>
      
      <!-- Footer help -->
      <s-stack alignItems="center" paddingBlock="large">
        <s-text color="subdued">Learn more about <s-link href="https://help.shopify.com" target="_blank">puzzle best practices</s-link>.</s-text>
      </s-stack>
  </s-page>
    </form>
  </body>
</html>
```

### Confirm destructive actions with Modal API

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/user-interface-and-interactions/modal-api) to confirm destructive actions like deleting a resource. The modal prevents accidental data loss by requiring explicit confirmation.

##### jsx

```tsx
<s-grid justifyItems="center" alignItems="center" minBlockSize="200px">
  <s-button
    tone="critical"
    commandFor="delete-modal"
    command="--show"
  >
    Delete
  </s-button>

  <s-modal id="delete-modal" heading="Delete product?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to delete this product? This action cannot be undone.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          This will permanently remove the product and all associated data.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      onClick={() => {
        console.log("Product deleted");
      }}
    >
      Delete
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-grid>
```

##### html

```html
<s-grid justifyItems="center" alignItems="center" minBlockSize="200px">
  <s-button
    tone="critical"
    commandFor="delete-modal"
    command="--show"
  >
    Delete
  </s-button>

  <s-modal id="delete-modal" heading="Delete product?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to delete this product? This action cannot be undone.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          This will permanently remove the product and all associated data.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
    >
      Delete
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-grid>
```

### Retain unsaved changes with Save Bar

Add `data-save-bar` to your form element to enable the [Save Bar API](https://shopify.dev/docs/api/app-home/apis/save-bar), which displays save/discard controls when the form has unsaved changes.

##### jsx

```tsx
// @validate-ignore: Argument of type 'EventTarget | null' is not assignable to parameter of type 'HTMLFormElement | undefined', Type 'null' is not assignable to type 'HTMLFormElement | undefined', Argument of type 'FormData' is not assignable to parameter of type 'Iterable'
<form
  data-save-bar
  onSubmit={(event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formEntries = Object.fromEntries(formData);
    console.log("Form submitted", formEntries);
  }}
  onReset={(event) => {
    console.log("Changes discarded");
  }}
>
  <s-section heading="Basic information">
    <s-box border="base" borderRadius="base" padding="base">
      <s-stack direction="block" gap="base">
        <s-text-field
          label="Title"
          name="title"
          value="Premium Cotton T-Shirt"
          details="Minimum 10 characters recommended"
        />
        <s-text-area
          label="Description"
          name="description"
          value="Our premium cotton t-shirt is made from 100% organic cotton."
          rows={4}
        />
      </s-stack>
    </s-box>
  </s-section>
</form>
```

##### html

```html
<!-- Save Bar integration - wrap forms with data-save-bar attribute -->
<form data-save-bar>
  <s-section heading="Basic information">
    <s-box border="base" borderRadius="base" padding="base">
      <s-stack direction="block" gap="base">
        <s-text-field
          label="Title"
          name="title"
          value="Premium Cotton T-Shirt"
          details="Minimum 10 characters recommended"
        ></s-text-field>
        <s-text-area
          label="Description"
          name="description"
          value="Our premium cotton t-shirt is made from 100% organic cotton."
          rows="4"
        ></s-text-area>
      </s-stack>
    </s-box>
  </s-section>
</form>
```

***


---

## Pattern: empty-state.md

# Empty state

Every app has moments when there's nothing to show yet and some action is required of the merchant before they can manage resources. The empty state composition turns these blank screens into opportunities by guiding merchants toward their first action.

Include a clear explanation of what will appear here and a prominent call-to-action to help merchants get started. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Onboarding merchants to create their first item in a collection
* Guiding merchants when search or filters return no results
* Prompting feature activation or configuration

***

## Examples

### Display an empty state with centered content and actions

Merchants need guidance and a clear next step when a list or page is empty. This pattern displays an empty state with centered content and primary and secondary actions. The [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) centers content vertically and horizontally. Use the [button group](https://shopify.dev/docs/api/app-home/web-components/actions/button-group) with `slot="primary-action"` and `slot="secondary-actions"` for clear next steps.

##### jsx

```tsx
<s-section accessibilityLabel="Empty state section">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      {/* aspectRatio should match the actual image dimensions (width/height) */}
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="A stylized graphic of four characters, each holding a puzzle piece"
      />
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>Start creating puzzles</s-heading>
        <s-paragraph>
          Create and manage your collection of puzzles for players to enjoy.
        </s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button
          slot="secondary-actions"
          aria-label="Learn more about creating puzzles"
        >
          {" "}
          Learn more{" "}
        </s-button>
        <s-button slot="primary-action" aria-label="Add a new puzzle">
          {" "}
          Create puzzle{" "}
        </s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>
```

##### html

```html
<s-section accessibilityLabel="Empty state section">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <!-- aspectRatio should match the actual image dimensions (width/height) -->
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="A stylized graphic of four characters, each holding a puzzle piece"
      />
    </s-box>
    <s-grid
      justifyItems="center"
      maxInlineSize="450px"
      gap="base"
    >
    <s-stack alignItems="center">
      <s-heading>Start creating puzzles</s-heading>
      <s-paragraph>
        Create and manage your collection of puzzles for players to enjoy.
      </s-paragraph>
    </s-stack>
    <s-button-group>
      <s-button slot="secondary-actions" aria-label="Learn more about creating puzzles"> Learn more </s-button>
      <s-button slot="primary-action" aria-label="Add a new puzzle"> Create puzzle </s-button>
    </s-button-group>
    </s-grid>
  </s-grid>
</s-section>
```

### Navigate to create page

Use `href` attributes to navigate merchants to a create page when they click the primary action button.

##### jsx

```tsx
<s-section>
  <s-stack alignItems="center" padding="large-500">
    <s-box maxInlineSize="200px">
      <s-image
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="No puzzles illustration"
        aspectRatio="1/0.5"
      />
    </s-box>
    <s-heading>Create your first puzzle</s-heading>
    <s-paragraph>
      Get started by creating a puzzle template. You can customize the number of pieces, shape, and difficulty level.
    </s-paragraph>
    <s-button href="/app/puzzles/new">Create puzzle</s-button>
  </s-stack>
</s-section>
```

##### html

```html
<s-section>
  <s-stack alignItems="center" padding="large-500">
    <s-box maxInlineSize="200px">
      <s-image
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="No puzzles illustration"
        aspectRatio="1/0.5"
      ></s-image>
    </s-box>
    <s-heading>Create your first puzzle</s-heading>
    <s-paragraph>
      Get started by creating a puzzle template. You can customize the number of pieces, shape, and difficulty level.
    </s-paragraph>
    <s-button href="/app/puzzles/new">Create puzzle</s-button>
  </s-stack>
</s-section>
```

### Open Shopify interfaces with Intents

Use the [Intents API](https://shopify.dev/docs/api/app-home/apis/intents) to make empty state actions open native Shopify interfaces, allowing merchants to browse existing resources or create new ones without leaving your app.

##### jsx

```tsx
{/* @validate-ignore: possibly 'undefined', Cannot invoke an object */}
<s-section accessibilityLabel="Empty state with intents">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="Illustration showing product creation"
      />
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>No products yet</s-heading>
        <s-paragraph>
          Add products from your Shopify catalog to get started with quality auditing.
        </s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button
          slot="secondary-actions"
          onClick={() => {
            shopify.intents.invoke('browse:shopify/Product');
          }}
        >
          Browse products
        </s-button>
        <s-button
          slot="primary-action"
          onClick={async () => {
            const activity = await shopify.intents.invoke('create:shopify/Product');
            const response = await activity.complete;
            if (response.code === 'ok') {
              shopify.toast.show('Product created');
            }
          }}
        >
          Create product
        </s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>
```

##### html

```html
<!-- Empty state with Intents API actions -->
<!-- Note: Intents require JavaScript to invoke. This HTML shows the UI structure. -->
<s-section accessibilityLabel="Empty state with intents">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="Illustration showing product creation"
      ></s-image>
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>No products yet</s-heading>
        <s-paragraph>
          Add products from your Shopify catalog to get started with quality auditing.
        </s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button slot="secondary-actions">Browse products</s-button>
        <s-button slot="primary-action">Create product</s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>

<!-- 
JavaScript usage for the buttons:

// Browse products
shopify.intents.invoke('browse:shopify/Product');

// Create product
const activity = await shopify.intents.invoke('create:shopify/Product');
const response = await activity.complete;
if (response.code === 'ok') {
  shopify.toast.show('Product created');
}
-->
```

***


---

## Pattern: footer-help.md

# Footer help

Merchants sometimes need more context than a page can provide. The footer help composition offers a subtle way to link to documentation, support, or related information at the bottom of a page.

Place footer help at the bottom of the page or section it relates to with clear, descriptive link text that tells merchants where they'll go. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Linking to documentation for the current feature
* Providing access to support or contact options
* Displaying legal information like terms or privacy policies

***

## Examples

### Display centered help text with documentation link

Merchants can find documentation or support when they need more context than a page provides. This pattern displays centered help text with an external documentation link. The [stack](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack) uses `alignItems="center"` to center the text, and the [link](https://shopify.dev/docs/api/app-home/web-components/actions/link) uses `target="_blank"` for links that open in a new tab.

##### jsx

```tsx
<s-stack alignItems="center">
  <s-text>Learn more about <s-link href="">creating puzzles</s-link>.</s-text>
</s-stack>
```

##### html

```html
<s-stack alignItems="center">
  <s-text>Learn more about <s-link href="">creating puzzles</s-link>.</s-text>
</s-stack>
```

***


---

## Pattern: homepage.md

# Homepage

The first thing merchants see when they open your app in App Home is a landing page, associated with the route file `app._index.jsx` in React Router-based Shopify apps.

It provides a clear entry point for merchants, and an opportunity to provide daily value through status updates, metrics, and clear actions merchants can take. Surface key information at a glance like performance metrics, items needing attention, and onboarding guidance for new users.

The homepage pattern provides this foundation while following proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Providing a dashboard with key metrics and status updates
* Surfacing items that need merchant attention
* Guiding new users through onboarding steps

***

## Examples

### Surface a homepage with score banner, metrics, and product list

Merchants need a clear entry point with key information and actions. This example surfaces a homepage for a Product Quality Auditor app with a score banner, metrics cards, setup guide, common issues summary, and a list of products needing attention.

##### jsx

```tsx
// @framework-globals: useState
const [visible, setVisible] = useState({
  banner: true,
  setupGuide: true,
  calloutCard: true,
  featuredApps: true,
});
const [expanded, setExpanded] = useState({
  setupGuide: true,
  step1: false,
  step2: false,
  step3: false,
});
const [progress, setProgress] = useState(0);

return (
  <s-page>
      <s-button slot="primary-action">Create puzzle</s-button>
      <s-button slot="secondary-actions">Browse templates</s-button>
      <s-button slot="secondary-actions">Import image</s-button>

      {/* === */}
      {/* Banner */}
      {/* Use banners sparingly. Only one banner should be visible at a time. */}
      {/* If dismissed, use local storage or a database entry to avoid showing this section again to the same user. */}
      {/* === */}
      {visible.banner && (
        <s-banner
          dismissible
          onDismiss={() => setVisible({ ...visible, banner: false })}
        >
          3 of 5 puzzles created.{" "}
          <s-link href="#">Upgrade to Puzzlify Pro</s-link> to create unlimited
          puzzles.
        </s-banner>
      )}

      {/* === */}
      {/* Setup Guide */}
      {/* Keep instructions brief and direct. Only ask merchants for required information. */}
      {/* If dismissed, use local storage or a database entry to avoid showing this section again to the same user. */}
      {/* === */}
      {visible.setupGuide && (
        <s-section>
          <s-grid gap="small">
            {/* Header */}
            <s-grid gap="small-200">
              <s-grid
                gridTemplateColumns="1fr auto auto"
                gap="small-300"
                alignItems="center"
              >
                <s-heading>Setup Guide</s-heading>
                <s-button
                  accessibilityLabel="Dismiss Guide"
                  onClick={() => setVisible({ ...visible, setupGuide: false })}
                  variant="tertiary"
                  tone="neutral"
                  icon="x"
                ></s-button>
                <s-button
                  accessibilityLabel="Toggle setup guide"
                  onClick={(e) =>
                    setExpanded({
                      ...expanded,
                      setupGuide: !expanded.setupGuide,
                    })
                  }
                  variant="tertiary"
                  tone="neutral"
                  icon={expanded.setupGuide ? "chevron-up" : "chevron-down"}
                ></s-button>
              </s-grid>
              <s-paragraph>
                Use this personalized guide to get your store ready for sales.
              </s-paragraph>
              <s-paragraph color="subdued">
                {progress} out of 3 steps completed
              </s-paragraph>
            </s-grid>
            {/* Steps Container */}
            <s-box
              borderRadius="base"
              border="base"
              background="base"
              display={expanded.setupGuide ? "auto" : "none"}
            >
              {/* Step 1 */}
              <s-box>
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="base"
                  padding="small"
                >
                  <s-checkbox
                    label="Upload an image for your puzzle"
                    onInput={(e) =>
                      setProgress(e.currentTarget.checked ? progress + 1 : progress - 1)
                    }
                  ></s-checkbox>
                  <s-button
                    onClick={(e) => {
                      setExpanded({ ...expanded, step1: !expanded.step1 });
                    }}
                    accessibilityLabel="Toggle step 1 details"
                    variant="tertiary"
                    icon={expanded.step1 ? "chevron-up" : "chevron-down"}
                  ></s-button>
                </s-grid>
                <s-box
                  padding="small"
                  paddingBlockStart="none"
                  display={expanded.step1 ? "auto" : "none"}
                >
                  <s-box
                    padding="base"
                    background="subdued"
                    borderRadius="base"
                  >
                    <s-grid
                      gridTemplateColumns="1fr auto"
                      gap="base"
                      alignItems="center"
                    >
                      <s-grid gap="small-200">
                        <s-paragraph>
                          Start by uploading a high-quality image that will be
                          used to create your puzzle. For best results, use
                          images that are at least 1200x1200 pixels.
                        </s-paragraph>
                        <s-stack direction="inline" gap="small-200">
                          <s-button variant="primary">Upload image</s-button>
                          <s-button variant="tertiary" tone="neutral">
                            Image requirements
                          </s-button>
                        </s-stack>
                      </s-grid>
                      <s-box maxBlockSize="80px" maxInlineSize="80px">
                        <s-image
                          src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                          alt="Customize checkout illustration"
                         />
                      </s-box>
                    </s-grid>
                  </s-box>
                </s-box>
              </s-box>
              {/* Step 2 */}
              <s-divider />
              <s-box>
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="base"
                  padding="small"
                >
                  <s-checkbox
                    label="Choose a puzzle template"
                    onInput={(e) =>
                      setProgress(e.currentTarget.checked ? progress + 1 : progress - 1)
                    }
                  ></s-checkbox>
                  <s-button
                    onClick={(e) =>
                      setExpanded({ ...expanded, step2: !expanded.step2 })
                    }
                    accessibilityLabel="Toggle step 2 details"
                    variant="tertiary"
                    icon={expanded.step2 ? "chevron-up" : "chevron-down"}
                  ></s-button>
                </s-grid>
                <s-box
                  padding="small"
                  paddingBlockStart="none"
                  display={expanded.step2 ? "auto" : "none"}
                >
                  <s-box
                    padding="base"
                    background="subdued"
                    borderRadius="base"
                  >
                    <s-grid
                      gridTemplateColumns="1fr auto"
                      gap="base"
                      alignItems="center"
                    >
                      <s-grid gap="small-200">
                        <s-paragraph>
                          Select a template for your puzzle - choose between
                          9-piece (beginner), 16-piece (intermediate), or
                          25-piece (advanced) layouts.
                        </s-paragraph>
                        <s-stack direction="inline" gap="small-200">
                          <s-button variant="primary">Choose template</s-button>
                          <s-button variant="tertiary" tone="neutral">
                            See all templates
                          </s-button>
                        </s-stack>
                      </s-grid>
                      <s-box maxBlockSize="80px" maxInlineSize="80px">
                        <s-image
                          src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                          alt="Customize checkout illustration"
                         />
                      </s-box>
                    </s-grid>
                  </s-box>
                </s-box>
              </s-box>
              {/* Step 3 */}
              <s-divider />
              <s-box>
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="base"
                  padding="small"
                >
                  <s-checkbox
                    label="Customize puzzle piece shapes"
                    onInput={(e) =>
                      setProgress(e.currentTarget.checked ? progress + 1 : progress - 1)
                    }
                  ></s-checkbox>
                  <s-button
                    onClick={(e) =>
                      setExpanded({ ...expanded, step3: !expanded.step3 })
                    }
                    accessibilityLabel="Toggle step 3 details"
                    variant="tertiary"
                    icon={expanded.step3 ? "chevron-up" : "chevron-down"}
                  ></s-button>
                </s-grid>
                <s-box
                  padding="small"
                  paddingBlockStart="none"
                  display={expanded.step3 ? "auto" : "none"}
                >
                  <s-box
                    padding="base"
                    background="subdued"
                    borderRadius="base"
                  >
                    <s-grid
                      gridTemplateColumns="1fr auto"
                      gap="base"
                      alignItems="center"
                    >
                      <s-grid gap="small-200">
                        <s-paragraph>
                          Make your puzzle unique by customizing the shapes of
                          individual pieces. Choose from classic, curved, or
                          themed piece styles.
                        </s-paragraph>
                        <s-stack direction="inline" gap="small-200">
                          <s-button variant="primary">
                            Customize pieces
                          </s-button>
                          <s-button variant="tertiary" tone="neutral">
                            Learn about piece styles
                          </s-button>
                        </s-stack>
                      </s-grid>
                      <s-box maxBlockSize="80px" maxInlineSize="80px">
                        <s-image
                          src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                          alt="Customize checkout illustration"
                         />
                      </s-box>
                    </s-grid>
                  </s-box>
                </s-box>
              </s-box>
              {/* Add additional steps here... */}
            </s-box>
          </s-grid>
        </s-section>
      )}

      {/* === */}
      {/* Metrics cards */}
      {/* Your app homepage should provide merchants with quick statistics or status updates that help them understand how the app is performing for them. */}
      {/* === */}
      <s-section padding="base">
        <s-grid
          gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
          gap="small"
        >
          <s-clickable
            href="#"
            paddingBlock="small-400"
            paddingInline="small-100"
            borderRadius="base"
          >
            <s-grid gap="small-300">
              <s-heading>Total Designs</s-heading>
              <s-stack direction="inline" gap="small-200">
                <s-text>156</s-text>
                <s-badge tone="success" icon="arrow-up">
                  12%
                </s-badge>
              </s-stack>
            </s-grid>
          </s-clickable>
          <s-divider direction="block" />
          <s-clickable
            href="#"
            paddingBlock="small-400"
            paddingInline="small-100"
            borderRadius="base"
          >
            <s-grid gap="small-300">
              <s-heading>Units Sold</s-heading>
              <s-stack direction="inline" gap="small-200">
                <s-text>2,847</s-text>
                <s-badge tone="warning">0%</s-badge>
              </s-stack>
            </s-grid>
          </s-clickable>
          <s-divider direction="block" />
          <s-clickable
            href="#"
            paddingBlock="small-400"
            paddingInline="small-100"
            borderRadius="base"
          >
            <s-grid gap="small-300">
              <s-heading>Return Rate</s-heading>
              <s-stack direction="inline" gap="small-200">
                <s-text>3.2%</s-text>
                <s-badge tone="critical" icon="arrow-down">
                  0.8%
                </s-badge>
              </s-stack>
            </s-grid>
          </s-clickable>
        </s-grid>
      </s-section>

      {/* === */}
      {/* Callout Card */}
      {/* If dismissed, use local storage or a database entry to avoid showing this section again to the same user. */}
      {/* === */}
      {visible.calloutCard && (
        <s-section>
          <s-grid
            gridTemplateColumns="1fr auto"
            gap="small-400"
            alignItems="start"
          >
            <s-grid
              gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-heading>Ready to create your custom puzzle?</s-heading>
                <s-paragraph>
                  Start by uploading an image to your gallery or choose from one
                  of our templates.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button> Upload image </s-button>
                  <s-button tone="neutral" variant="tertiary">
                    {" "}
                    Browse templates{" "}
                  </s-button>
                </s-stack>
              </s-grid>
              <s-stack alignItems="center">
                <s-box
                  maxInlineSize="200px"
                  borderRadius="base"
                  overflow="hidden"
                >
                  <s-image
                    src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
                    alt="Customize checkout illustration"
                    aspectRatio="1/0.5"
                   />
                </s-box>
              </s-stack>
            </s-grid>
            <s-button
              onClick={() => setVisible({ ...visible, calloutCard: false })}
              icon="x"
              tone="neutral"
              variant="tertiary"
              accessibilityLabel="Dismiss card"
            ></s-button>
          </s-grid>
        </s-section>
      )}

      {/* === */}
      {/* Puzzle templates */}
      {/* === */}
      <s-section>
        <s-heading>Puzzle Templates</s-heading>
        <s-grid
          gridTemplateColumns="repeat(auto-fit, minmax(155px, 1fr))"
          gap="base"
        >
          {/* Featured template 1 */}
          <s-box border="base" borderRadius="base" overflow="hidden">
            <s-clickable
              href="/puzzles/4-piece"
              accessibilityLabel="4-pieces puzzle template"
            >
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="4-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
               />
            </s-clickable>
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>4-Pieces</s-heading>
              <s-button
                href="/puzzles/4-piece"
                accessibilityLabel="View 4-pieces puzzle template"
              >
                View
              </s-button>
            </s-grid>
          </s-box>
          {/* Featured template 2 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-clickable
              href="/puzzles/9-piece"
              accessibilityLabel="9-pieces puzzle template"
            >
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="9-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/9-pieces.png"
               />
            </s-clickable>
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>9-Pieces</s-heading>
              <s-button
                href="/puzzles/9-piece"
                accessibilityLabel="View 9-pieces puzzle template"
              >
                View
              </s-button>
            </s-grid>
          </s-box>
          {/* Featured template 3 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-clickable
              href="/puzzles/16-piece"
              accessibilityLabel="16-pieces puzzle template"
            >
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="16-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/16-pieces.png"
               />
            </s-clickable>
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>16-Pieces</s-heading>
              <s-button
                href="/puzzles/16-piece"
                accessibilityLabel="View 16-pieces puzzle template"
              >
                View
              </s-button>
            </s-grid>
          </s-box>
        </s-grid>
        <s-stack
          direction="inline"
          alignItems="center"
          justifyContent="center"
          paddingBlockStart="base"
        >
          <s-link href="/puzzles">See all puzzle templates</s-link>
        </s-stack>
      </s-section>

      {/* === */}
      {/* News */}
      {/* === */}
      <s-section>
        <s-heading>News</s-heading>
        <s-grid
          gridTemplateColumns="repeat(auto-fit, minmax(240px, 1fr))"
          gap="base"
        >
          {/* News item 1 */}
          <s-grid
            background="base"
            border="base"
            borderRadius="base"
            padding="base"
            gap="small-400"
          >
            <s-text>Jan 21, 2025</s-text>
            <s-link href="/news/new-shapes-and-themes">
              <s-heading>New puzzle shapes and themes added</s-heading>
            </s-link>
            <s-paragraph>
              We've added 5 new puzzle piece shapes and 3 seasonal themes to
              help you create more engaging and unique puzzles for your
              customers.
            </s-paragraph>
          </s-grid>
          {/* News item 2 */}
          <s-grid
            background="base"
            border="base"
            borderRadius="base"
            padding="base"
            gap="small-400"
          >
            <s-text>Nov 6, 2024</s-text>
            <s-link href="/news/puzzle-difficulty-customization">
              <s-heading>Puzzle difficulty customization features</s-heading>
            </s-link>
            <s-paragraph>
              Now you can fine-tune the difficulty of your puzzles with new
              rotation controls, edge highlighting options, and piece
              recognition settings.
            </s-paragraph>
          </s-grid>
        </s-grid>
        <s-stack
          direction="inline"
          alignItems="center"
          justifyContent="center"
          paddingBlockStart="base"
        >
          <s-link href="/news">See all news items</s-link>
        </s-stack>
      </s-section>

      {/* === */}
      {/* Featured apps */}
      {/* If dismissed, use local storage or a database entry to avoid showing this section again to the same user. */}
      {/* === */}
      {visible.featuredApps && (
        <s-section>
          <s-grid
            gridTemplateColumns="1fr auto"
            alignItems="center"
            paddingBlockEnd="small-400"
          >
            <s-heading>Featured apps</s-heading>
            <s-button
              onClick={() => setVisible({ ...visible, featuredApps: false })}
              icon="x"
              tone="neutral"
              variant="tertiary"
              accessibilityLabel="Dismiss featured apps section"
            ></s-button>
          </s-grid>
          <s-grid
            gridTemplateColumns="repeat(auto-fit, minmax(240px, 1fr))"
            gap="base"
          >
            {/* Featured app 1 */}
            <s-clickable
              href="https://apps.shopify.com/flow"
              border="base"
              borderRadius="base"
              padding="base"
              inlineSize="100%"
              accessibilityLabel="Download Shopify Flow"
            >
              <s-grid
                gridTemplateColumns="auto 1fr auto"
                alignItems="stretch"
                gap="base"
              >
                <s-thumbnail
                  size="small"
                  src="https://cdn.shopify.com/app-store/listing_images/15100ebca4d221b650a7671125cd1444/icon/CO25r7-jh4ADEAE=.png"
                  alt="Shopify Flow icon"
                 />
                <s-box>
                  <s-heading>Shopify Flow</s-heading>
                  <s-paragraph>Free</s-paragraph>
                  <s-paragraph>
                    Automate everything and get back to business.
                  </s-paragraph>
                </s-box>
                <s-stack justifyContent="start">
                  <s-button
                    href="https://apps.shopify.com/flow"
                    icon="download"
                    accessibilityLabel="Download Shopify Flow"
                   />
                </s-stack>
              </s-grid>
            </s-clickable>
            {/* Featured app 2 */}
            <s-clickable
              href="https://apps.shopify.com/planet"
              border="base"
              borderRadius="base"
              padding="base"
              inlineSize="100%"
              accessibilityLabel="Download Shopify Planet"
            >
              <s-grid
                gridTemplateColumns="auto 1fr auto"
                alignItems="stretch"
                gap="base"
              >
                <s-thumbnail
                  size="small"
                  src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
                  alt="Shopify Planet icon"
                 />
                <s-box>
                  <s-heading>Shopify Planet</s-heading>
                  <s-paragraph>Free</s-paragraph>
                  <s-paragraph>
                    Offer carbon-neutral shipping and showcase your commitment.
                  </s-paragraph>
                </s-box>
                <s-stack justifyContent="start">
                  <s-button
                    href="https://apps.shopify.com/planet"
                    icon="download"
                    accessibilityLabel="Download Shopify Planet"
                   />
                </s-stack>
              </s-grid>
            </s-clickable>
          </s-grid>
        </s-section>
      )}

    {/* Footer help */}
    <s-stack alignItems="center" paddingBlock="large">
      <s-text color="subdued">
        Learn more about <s-link href="https://help.shopify.com" target="_blank">creating engaging puzzles</s-link>.
      </s-text>
    </s-stack>
</s-page>
)
```

##### html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>
    <title>Pattern</title>
    <script>
      // Simple global object to store handlers
      window.puzzleApp = {
        progress: 0,

        // Banner handlers
        dismissBanner: function(bannerElement) {
          if (bannerElement) {
            bannerElement.style.display = 'none';
          }
        },

        // Guide handlers
        dismissGuide: function(guideSection) {
          if (guideSection) {
            guideSection.style.display = 'none';
          }
        },

        toggleGuide: function(button, container) {
          if (button && container) {
            const isExpanded = container.style.display !== 'none';
            container.style.display = isExpanded ? 'none' : 'block';
            button.setAttribute('icon', isExpanded ? 'chevron-down' : 'chevron-up');
          }
        },

        // Step handlers
        toggleStep: function(button, detailsContainer) {
          if (button && detailsContainer) {
            const isExpanded = detailsContainer.style.display !== 'none';
            detailsContainer.style.display = isExpanded ? 'none' : 'block';
            button.setAttribute('icon', isExpanded ? 'chevron-down' : 'chevron-up');
          }
        },

        // Checkbox handlers
        updateProgress: function(checkbox, progressElement) {
          if (checkbox && progressElement) {
            this.progress += checkbox.checked ? 1 : -1;
            progressElement.textContent = `${this.progress} out of 3 steps completed`;
          }
        },

        // Section dismissal handlers
        dismissSection: function(section) {
          if (section) {
            section.style.display = 'none';
          }
        }
      };
    </script>
  </head>
  <body>
    <!-- === -->
    <!-- Home page pattern -->
    <!-- === -->
    <s-page>
      <s-button slot="primary-action">Create puzzle</s-button>
      <s-button slot="secondary-actions">Browse templates</s-button>
      <s-button slot="secondary-actions">Import image</s-button>
      <!-- === -->
      <!-- Banner -->
      <!-- Use banners sparingly. Only one banner should be visible at a time. -->
      <!-- If dismissed, use local storage or a database entry to avoid showing this section again to the same user. -->
      <!-- === -->
      <s-banner
        id="upgrade-banner"
        dismissible
        onDismiss="window.puzzleApp.dismissBanner(this)"
      >
        3 of 5 puzzles created.
        <s-link href="#">Upgrade to Puzzlify Pro</s-link> to create unlimited puzzles.
      </s-banner>
      <!-- === -->
      <!-- Setup Guide -->
      <!-- Keep instructions brief and direct. Only ask merchants for required information. -->
      <!-- If dismissed, use local storage or a database entry to avoid showing this section again to the same user. -->
      <!-- === -->
      <s-section id="setup-guide-section">
        <s-grid gap="base">
          <!-- Header -->
          <s-grid gap="small-200">
            <s-grid gridTemplateColumns="1fr auto auto" gap="small-300" alignItems="center">
              <s-heading>Setup Guide</s-heading>
              <s-button
                accessibilityLabel="Dismiss Guide"
                onClick="window.puzzleApp.dismissGuide(document.getElementById('setup-guide-section'))"
                variant="tertiary"
                tone="neutral"
                icon="x"
              ></s-button>
              <s-button
                id="toggle-guide-button"
                accessibilityLabel="Toggle setup guide"
                onClick="window.puzzleApp.toggleGuide(this, document.getElementById('steps-container'))"
                variant="tertiary"
                tone="neutral"
                icon="chevron-up"
              ></s-button>
            </s-grid>
            <s-paragraph>
              Use this personalized guide to get your store ready for sales.
            </s-paragraph>
              <s-paragraph id="progress-text" color="subdued">0 out of 3 steps completed</s-paragraph>
          </s-grid>
          <!-- Steps Container -->
          <s-box id="steps-container" borderRadius="base" border="base" background="base">
            <!-- Step 1 -->
            <s-box>
                <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
                  <s-checkbox
                    label="Upload an image for your puzzle"
                    onInput="window.puzzleApp.updateProgress(this, document.getElementById('progress-text'))"
                  ></s-checkbox>
                  <s-button
                    id="toggle-step1-button"
                    onClick="window.puzzleApp.toggleStep(this, document.getElementById('step1-details'))"
                    accessibilityLabel="Toggle step 1 details"
                    variant="tertiary"
                    icon="chevron-down"
                  ></s-button>
                </s-grid>
              <s-box id="step1-details" padding="small" paddingBlockStart="none" style="display: none;">
                <s-box padding="base" background="subdued" borderRadius="base">
                  <s-grid gridTemplateColumns="1fr auto" gap="base">
                    <s-grid gap="small-200">
                      <s-paragraph>
                        Start by uploading a high-quality image that will be used to create your
                        puzzle. For best results, use images that are at least 1200x1200 pixels.
                      </s-paragraph>
                      <s-stack direction="inline" gap="small-200">
                        <s-button variant="primary">
                          Upload image
                        </s-button>
                        <s-button variant="tertiary" tone="neutral"> Image requirements </s-button>
                      </s-stack>
                    </s-grid>
                    <s-box maxBlockSize="80px" maxInlineSize="80px">
                      <s-image
                        src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                        alt="Customize checkout illustration"
                      ></s-image>
                    </s-box>
                  </s-grid>
                </s-box>
              </s-box>
            </s-box>
            <!-- Step 2 -->
            <s-divider></s-divider>
            <s-box>
                <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
                  <s-checkbox
                    label="Choose a puzzle template"
                    onInput="window.puzzleApp.updateProgress(this, document.getElementById('progress-text'))"
                  ></s-checkbox>
                  <s-button
                    id="toggle-step2-button"
                    onClick="window.puzzleApp.toggleStep(this, document.getElementById('step2-details'))"
                    accessibilityLabel="Toggle step 2 details"
                    variant="tertiary"
                    icon="chevron-down"
                  ></s-button>
                </s-grid>
              <s-box id="step2-details" padding="small" paddingBlockStart="none" style="display: none;">
                <s-box padding="base" background="subdued" borderRadius="base">
                  <s-grid gridTemplateColumns="1fr auto" gap="base">
                    <s-grid gap="small-200">
                      <s-paragraph>
                        Select a template for your puzzle - choose between 9-piece (beginner),
                        16-piece (intermediate), or 25-piece (advanced) layouts.
                      </s-paragraph>
                      <s-stack direction="inline" gap="small-200">
                        <s-button variant="primary">Choose template</s-button>
                        <s-button variant="tertiary" tone="neutral"> See all templates </s-button>
                      </s-stack>
                    </s-grid>
                    <s-box maxBlockSize="80px" maxInlineSize="80px">
                      <s-image
                        src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                        alt="Customize checkout illustration"
                      ></s-image>
                    </s-box>
                  </s-grid>
                </s-box>
              </s-box>
            </s-box>
            <!-- Step 3 -->
            <s-divider></s-divider>
            <s-box>
                <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
                  <s-checkbox
                    label="Customize puzzle piece shapes"
                    onInput="window.puzzleApp.updateProgress(this, document.getElementById('progress-text'))"
                  ></s-checkbox>
                  <s-button
                    id="toggle-step3-button"
                    onClick="window.puzzleApp.toggleStep(this, document.getElementById('step3-details'))"
                    accessibilityLabel="Toggle step 3 details"
                    variant="tertiary"
                    icon="chevron-down"
                  ></s-button>
                </s-grid>
              </s-box>
              <s-box id="step3-details" padding="small" paddingBlockStart="none" style="display: none;">
                <s-box padding="base" background="subdued" borderRadius="base">
                  <s-grid gridTemplateColumns="1fr auto" gap="base">
                    <s-grid gap="small-200">
                      <s-paragraph>
                        Make your puzzle unique by customizing the shapes of individual pieces.
                        Choose from classic, curved, or themed piece styles.
                      </s-paragraph>
                      <s-stack direction="inline" gap="small-200">
                        <s-button variant="primary"> Customize pieces </s-button>
                        <s-button variant="tertiary" tone="neutral">
                          Learn about piece styles
                        </s-button>
                      </s-stack>
                    </s-grid>
                    <s-box maxBlockSize="80px" maxInlineSize="80px">
                      <s-image
                        src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                        alt="Customize checkout illustration"
                      ></s-image>
                    </s-box>
                  </s-grid>
              </s-box>
            </s-box>
            <!-- Add additional steps here... -->
          </s-box>
        </s-grid>
      </s-section>
      <!-- === -->
      <!-- Metrics cards -->
      <!-- Your app homepage should provide merchants with quick statistics or status updates that help them understand how the app is performing for them. -->
      <!-- === -->
      <s-section>
          <s-grid
            gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
            gap="small"
          >
            <s-clickable
              href="#"
              paddingBlock="small-400"
              paddingInline="small-100"
              borderRadius="base"
            >
              <s-grid gap="small-300">
                <s-heading>Total Designs</s-heading>
                <s-stack direction="inline" gap="small-200">
                  <s-text>156</s-text>
                  <s-badge tone="success" icon="arrow-up"> 12% </s-badge>
                </s-stack>
              </s-grid>
            </s-clickable>
            <s-divider direction="block"></s-divider>
            <s-clickable
              href="#"
              paddingBlock="small-400"
              paddingInline="small-100"
              borderRadius="base"
            >
              <s-grid gap="small-300">
                <s-heading>Units Sold</s-heading>
                <s-stack direction="inline" gap="small-200">
                  <s-text>2,847</s-text>
                  <s-badge tone="warning">0%</s-badge>
                </s-stack>
              </s-grid>
            </s-clickable>
            <s-divider direction="block"></s-divider>
            <s-clickable
              href="#"
              paddingBlock="small-400"
              paddingInline="small-100"
              borderRadius="base"
            >
              <s-grid gap="small-300">
                <s-heading>Return Rate</s-heading>
                <s-stack direction="inline" gap="small-200">
                  <s-text>3.2%</s-text>
                  <s-badge tone="critical" icon="arrow-down"> 0.8% </s-badge>
                </s-stack>
              </s-grid>
            </s-clickable>
          </s-grid>
      </s-section>
      <!-- === -->
      <!-- Callout Card -->
      <!-- If dismissed, use local storage or a database entry to avoid showing this section again to the same user. -->
      <!-- === -->
      <s-section id="callout-section">
        <s-grid gridTemplateColumns="1fr auto" gap="small-400" alignItems="start">
          <s-grid
            gridTemplateColumns="@container (inline-size <= 480px) 1fr, auto auto"
            gap="base"
            alignItems="center"
          >
            <s-grid gap="small-200">
              <s-heading>Ready to create your custom puzzle?</s-heading>
              <s-paragraph>
                Start by uploading an image to your gallery or choose from one of our templates.
              </s-paragraph>
              <s-stack direction="inline" gap="small-200">
                <s-button> Upload image </s-button>
                <s-button tone="neutral" variant="tertiary"> Browse templates </s-button>
              </s-stack>
            </s-grid>
              <s-box maxInlineSize="200px" borderRadius="base" overflow="hidden">
                <s-image
                  src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
                  alt="Customize checkout illustration"
                  aspectRatio="1/0.5"
                ></s-image>
              </s-box>
          </s-grid>
          <s-button
            onClick="window.puzzleApp.dismissSection(document.getElementById('callout-section'))"
            icon="x"
            tone="neutral"
            variant="tertiary"
            accessibilityLabel="Dismiss card"
          ></s-button>
        </s-grid>
      </s-section>
      <!-- === -->
      <!-- Puzzle templates -->
      <!-- === -->
      <s-section>
        <s-heading>Puzzle Templates</s-heading>
        <s-grid gridTemplateColumns="repeat(auto-fit, minmax(155px, 1fr))" gap="base">
          <!-- Featured template 1 -->
          <s-box border="base" borderRadius="base" overflow="hidden">
            <s-clickable href="/puzzles/4-piece" accessibilityLabel="4-pieces puzzle template">
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="4-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
              ></s-image>
            </s-clickable>
            <s-divider></s-divider>
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>4-Pieces</s-heading>
              <s-button href="/puzzles/4-piece" accessibilityLabel="View 4-pieces puzzle template">
                View
              </s-button>
            </s-grid>
          </s-box>
          <!-- Featured template 2 -->
          <s-box border="base" borderRadius="base" background="transparent" overflow="hidden">
            <s-clickable href="/puzzles/9-piece" accessibilityLabel="9-pieces puzzle template">
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="9-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/9-pieces.png"
              ></s-image>
            </s-clickable>
            <s-divider></s-divider>
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>9-Pieces</s-heading>
              <s-button href="/puzzles/9-piece" accessibilityLabel="View 9-pieces puzzle template">
                View
              </s-button>
            </s-grid>
          </s-box>
          <!-- Featured template 3 -->
          <s-box border="base" borderRadius="base" background="transparent" overflow="hidden">
            <s-clickable href="/puzzles/16-piece" accessibilityLabel="16-pieces puzzle template">
              <s-image
                aspectRatio="1/1"
                objectFit="cover"
                alt="16-pieces puzzle template"
                src="https://cdn.shopify.com/static/images/polaris/patterns/16-pieces.png"
              ></s-image>
            </s-clickable>
            <s-divider></s-divider>
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-heading>16-Pieces</s-heading>
              <s-button
                href="/puzzles/16-piece"
                accessibilityLabel="View 16-pieces puzzle template"
              >
                View
              </s-button>
            </s-grid>
          </s-box>
        </s-grid>
        <s-stack
          direction="inline"
          alignItems="center"
          justifyContent="center"
          paddingBlockStart="base"
        >
          <s-link href="/puzzles">See all puzzle templates</s-link>
        </s-stack>
      </s-section>
      <!-- === -->
      <!-- News -->
      <!-- === -->
      <s-section>
        <s-heading>News</s-heading>
        <s-grid gridTemplateColumns="repeat(auto-fit, minmax(240px, 1fr))" gap="base">
          <!-- News item 1 -->
          <s-grid
            background="base"
            border="base"
            borderRadius="base"
            padding="base"
            gap="small-400"
          >
            <s-text>Jan 21, 2025</s-text>
            <s-link href="/news/new-shapes-and-themes">
              <s-heading>New puzzle shapes and themes added</s-heading>
            </s-link>
            <s-paragraph>
              We've added 5 new puzzle piece shapes and 3 seasonal themes to help you create more
              engaging and unique puzzles for your customers.
            </s-paragraph>
          </s-grid>
          <!-- News item 2 -->
          <s-grid
            background="base"
            border="base"
            borderRadius="base"
            padding="base"
            gap="small-400"
          >
            <s-text>Nov 6, 2024</s-text>
            <s-link href="/news/puzzle-difficulty-customization">
              <s-heading>Puzzle difficulty customization features</s-heading>
            </s-link>
            <s-paragraph>
              Now you can fine-tune the difficulty of your puzzles with new rotation controls, edge
              highlighting options, and piece recognition settings.
            </s-paragraph>
          </s-grid>
        </s-grid>
        <s-stack
          direction="inline"
          alignItems="center"
          justifyContent="center"
          paddingBlockStart="base"
        >
          <s-link href="/news">See all news items</s-link>
        </s-stack>
      </s-section>
      <!-- === -->
      <!-- Featured apps -->
      <!-- If dismissed, use local storage or a database entry to avoid showing this section again to the same user. -->
      <!-- === -->
      <s-section id="featured-apps-section">
        <s-grid gridTemplateColumns="1fr auto" alignItems="center" paddingBlockEnd="small-400">
          <s-heading>Featured apps</s-heading>
          <s-button
            onClick="window.puzzleApp.dismissSection(document.getElementById('featured-apps-section'))"
            icon="x"
            tone="neutral"
            variant="tertiary"
            accessibilityLabel="Dismiss featured apps section"
          ></s-button>
        </s-grid>
        <s-grid gridTemplateColumns="repeat(auto-fit, minmax(240px, 1fr))" gap="base">
          <!-- Featured app 1 -->
          <s-clickable
            href="https://apps.shopify.com/flow"
            border="base"
            borderRadius="base"
            padding="base"
            inlineSize="100%"
            accessibilityLabel="Download Shopify Flow"
          >
            <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
                <s-thumbnail
                  size="small"
                  src="https://cdn.shopify.com/app-store/listing_images/15100ebca4d221b650a7671125cd1444/icon/CO25r7-jh4ADEAE=.png"
                  alt="Shopify Flow icon"
                ></s-thumbnail>
              <s-box>
                <s-heading>Shopify Flow</s-heading>
                <s-paragraph>Free</s-paragraph>
                <s-paragraph> Automate everything and get back to business. </s-paragraph>
              </s-box>
              <s-stack justifyContent="start">
                <s-button
                  href="https://apps.shopify.com/flow"
                  icon="download"
                  accessibilityLabel="Download Shopify Flow"
                ></s-button>
              </s-stack>
            </s-grid>
          </s-clickable>
          <!-- Featured app 2 -->
          <s-clickable
            href="https://apps.shopify.com/planet"
            border="base"
            borderRadius="base"
            padding="base"
            inlineSize="100%"
            accessibilityLabel="Download Shopify Planet"
          >
            <s-grid gridTemplateColumns="auto 1fr auto" alignItems="stretch" gap="base">
                <s-thumbnail
                  size="small"
                  src="https://cdn.shopify.com/app-store/listing_images/87176a11f3714753fdc2e1fc8bbf0415/icon/CIqiqqXsiIADEAE=.png"
                  alt="Shopify Planet icon"
                ></s-thumbnail>
              <s-box>
                <s-heading>Shopify Planet</s-heading>
                <s-paragraph>Free</s-paragraph>
                <s-paragraph>
                  Offer carbon-neutral shipping and showcase your commitment.
                </s-paragraph>
              </s-box>
              <s-stack justifyContent="start">
                <s-button
                  href="https://apps.shopify.com/planet"
                  icon="download"
                  accessibilityLabel="Download Shopify Planet"
                ></s-button>
              </s-stack>
            </s-grid>
          </s-clickable>
        </s-grid>
      </s-section>

    <!-- Footer help -->
    <s-stack alignItems="center" paddingBlock="large">
      <s-text color="subdued">Learn more about <s-link href="https://help.shopify.com" target="_blank">creating engaging puzzles</s-link>.</s-text>
    </s-stack>
</s-page>
  </body>
</html>
```

***


---

## Pattern: index-table.md

# Index table

Most apps need a way for merchants to manage collections of items. The index table composition provides a scannable list with search, filtering, sorting, and bulk actions.

Use checkboxes for bulk selection, reveal row actions on hover, and include pagination for large data sets. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Displaying any collection of similar items that merchants need to manage
* Providing search and filter capabilities for large data sets
* Enabling bulk operations like activating, archiving, or deleting multiple items

***

## Examples

### Display an index table with search, sort, and bulk actions

Merchants need to view, search, filter, and take bulk actions on collections of items. This pattern displays an index table with search, sort, and bulk actions. Key attributes include `slot="filters"` on the [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) to place controls in the filters area, `clickDelegate` on [table rows](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table) to connect clicks to checkboxes, and `listSlot` on [table headers](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table) to control responsive stacking. Use the [Navigation API](https://shopify.dev/docs/api/app-home/apis/navigation) for programmatic navigation and the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) for confirming successful actions.

##### jsx

```tsx
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
       />
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        interestFor="sort-tooltip"
        commandFor="sort-actions"
       />
      <s-tooltip id="sort-tooltip">
        <s-text>Sort</s-text>
      </s-tooltip>
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>
                Puzzle name
              </s-choice>
              <s-choice value="pieces">Pieces</s-choice>
              <s-choice value="created">Created</s-choice>
              <s-choice value="status">Status</s-choice>
            </s-choice-list>
          </s-box>
          <s-divider />
          <s-box padding="small">
            <s-choice-list label="Order by" name="Order by">
              <s-choice value="product-title" selected>
                A-Z
              </s-choice>
              <s-choice value="created">Z-A</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header>Created</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row clickDelegate="mountain-view-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="mountain-view-checkbox" />
            <s-clickable
              href=""
              accessibilityLabel="Mountain View puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
               />
            </s-clickable>
            <s-link href="">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>Today</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">
            Active
          </s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="ocean-sunset-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="ocean-sunset-checkbox" />
            <s-clickable
              href=""
              accessibilityLabel="Ocean Sunset puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
               />
            </s-clickable>
            <s-link href="">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>Yesterday</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">
            Active
          </s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="forest-animals-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="forest-animals-checkbox" />
            <s-clickable
              href=""
              accessibilityLabel="Forest Animals puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/324/80/80"
               />
            </s-clickable>
            <s-link href="">Forest Animals</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>25</s-table-cell>
        <s-table-cell>Last week</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="neutral">
            Draft
          </s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

##### html

```html
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      ></s-text-field>
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        interestFor="sort-tooltip"
        commandFor="sort-actions"
      ></s-button>
      <s-tooltip id="sort-tooltip">
        <s-text>Sort</s-text>
      </s-tooltip>
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>Puzzle name</s-choice>
              <s-choice value="pieces">Pieces</s-choice>
              <s-choice value="created">Created</s-choice>
              <s-choice value="status">Status</s-choice>
            </s-choice-list>
          </s-box>
          <s-divider></s-divider>
          <s-box padding="small">
            <s-choice-list label="Order by" name="Order by">
              <s-choice value="product-title" selected>A-Z</s-choice>
              <s-choice value="created">Z-A</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header>Created</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row clickDelegate="mountain-view-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="mountain-view-checkbox"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Mountain View puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>Today</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="ocean-sunset-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="ocean-sunset-checkbox"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Ocean Sunset puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>Yesterday</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="forest-animals-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="forest-animals-checkbox"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Forest Animals puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/324/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="">Forest Animals</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>25</s-table-cell>
        <s-table-cell>Last week</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="neutral">Draft</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Add pagination

Table with pagination controls for navigating large datasets.

##### jsx

```tsx
// @framework-globals: useState
const [currentPage, setCurrentPage] = useState(1);
const totalPages = 3;

const puzzlesByPage = {
  1: [
    {id: 'mountain-view', name: 'Mountain View', pieces: 16, created: 'Jan 15', status: 'Active', img: 29},
    {id: 'ocean-sunset', name: 'Ocean Sunset', pieces: 9, created: 'Jan 14', status: 'Active', img: 12},
    {id: 'forest-animals', name: 'Forest Animals', pieces: 25, created: 'Jan 12', status: 'Draft', img: 324},
  ],
  2: [
    {id: 'city-skyline', name: 'City Skyline', pieces: 36, created: 'Jan 10', status: 'Active', img: 1031},
    {id: 'autumn-leaves', name: 'Autumn Leaves', pieces: 16, created: 'Jan 8', status: 'Active', img: 167},
    {id: 'northern-lights', name: 'Northern Lights', pieces: 49, created: 'Jan 5', status: 'Draft', img: 360},
  ],
  3: [
    {id: 'tropical-beach', name: 'Tropical Beach', pieces: 9, created: 'Jan 3', status: 'Active', img: 1015},
    {id: 'snowy-mountains', name: 'Snowy Mountains', pieces: 64, created: 'Dec 28', status: 'Active', img: 870},
    {id: 'flower-garden', name: 'Flower Garden', pieces: 25, created: 'Dec 22', status: 'Archived', img: 106},
  ],
};

const currentPuzzles = puzzlesByPage[currentPage];

const handlePreviousPage = () => {
  if (currentPage > 1) setCurrentPage(currentPage - 1);
};

const handleNextPage = () => {
  if (currentPage < totalPages) setCurrentPage(currentPage + 1);
};

return (
  <s-section padding="none" accessibilityLabel="Puzzles table with pagination">
    <s-table
      paginate
      hasPreviousPage={currentPage > 1}
      hasNextPage={currentPage < totalPages}
      onPreviousPage={handlePreviousPage}
      onNextPage={handleNextPage}
      paginationLabel={`Page ${currentPage} of ${totalPages}`}
    >
      <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
        <s-text-field
          label="Search puzzles"
          labelAccessibilityVisibility="exclusive"
          icon="search"
          placeholder="Searching all puzzles"
        />
        <s-button icon="sort" variant="secondary" accessibilityLabel="Sort" />
      </s-grid>

      <s-table-header-row>
        <s-table-header listSlot="primary">Puzzle</s-table-header>
        <s-table-header format="numeric">Pieces</s-table-header>
        <s-table-header>Created</s-table-header>
        <s-table-header listSlot="secondary">Status</s-table-header>
      </s-table-header-row>

      <s-table-body>
        {currentPuzzles.map((puzzle) => (
          <s-table-row key={puzzle.id}>
            <s-table-cell>
              <s-stack direction="inline" gap="small" alignItems="center">
                <s-box border="base" borderRadius="base" overflow="hidden" inlineSize="40px" blockSize="40px">
                  <s-image objectFit="cover" src={`https://picsum.photos/id/${puzzle.img}/80/80`} />
                </s-box>
                <s-link href="">{puzzle.name}</s-link>
              </s-stack>
            </s-table-cell>
            <s-table-cell>{puzzle.pieces}</s-table-cell>
            <s-table-cell>{puzzle.created}</s-table-cell>
            <s-table-cell>
              <s-badge
                color="base"
                tone={puzzle.status === 'Active' ? 'success' : puzzle.status === 'Draft' ? 'neutral' : 'info'}
              >
                {puzzle.status}
              </s-badge>
            </s-table-cell>
          </s-table-row>
        ))}
      </s-table-body>
    </s-table>
  </s-section>
);
```

##### html

```html
<!-- Index table with pagination controls - showing page 2 of 3 -->
<s-section padding="none" accessibilityLabel="Puzzles table with pagination">
  <s-table
    paginate
    hasPreviousPage="true"
    hasNextPage="true"
  >
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      ></s-text-field>
      <s-button icon="sort" variant="secondary" accessibilityLabel="Sort"></s-button>
    </s-grid>

    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header>Created</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>

    <s-table-body>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-box border="base" borderRadius="base" overflow="hidden" inlineSize="40px" blockSize="40px">
              <s-image objectFit="cover" src="https://picsum.photos/id/1031/80/80"></s-image>
            </s-box>
            <s-link href="">City Skyline</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>36</s-table-cell>
        <s-table-cell>Jan 10</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-box border="base" borderRadius="base" overflow="hidden" inlineSize="40px" blockSize="40px">
              <s-image objectFit="cover" src="https://picsum.photos/id/167/80/80"></s-image>
            </s-box>
            <s-link href="">Autumn Leaves</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>Jan 8</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-box border="base" borderRadius="base" overflow="hidden" inlineSize="40px" blockSize="40px">
              <s-image objectFit="cover" src="https://picsum.photos/id/360/80/80"></s-image>
            </s-box>
            <s-link href="">Northern Lights</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>49</s-table-cell>
        <s-table-cell>Jan 5</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="neutral">Draft</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Confirm bulk actions with Modal

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/modal-api) to confirm destructive bulk actions before executing them.

##### jsx

```tsx
// @framework-globals: useState
const puzzles = [
  { id: 'mountain-view', name: 'Mountain View', pieces: 16, created: 'Today', status: 'Active', image: 'https://picsum.photos/id/29/80/80' },
  { id: 'ocean-sunset', name: 'Ocean Sunset', pieces: 9, created: 'Yesterday', status: 'Active', image: 'https://picsum.photos/id/12/80/80' },
  { id: 'forest-animals', name: 'Forest Animals', pieces: 25, created: 'Last week', status: 'Draft', image: 'https://picsum.photos/id/324/80/80' },
];

const [selectedIds, setSelectedIds] = useState([]);

const allSelected = selectedIds.length === puzzles.length;
const someSelected = selectedIds.length > 0 && selectedIds.length < puzzles.length;
const noneSelected = selectedIds.length === 0;

const handleSelectAll = () => {
  if (allSelected) {
    setSelectedIds([]);
  } else {
    setSelectedIds(puzzles.map(p => p.id));
  }
};

const handleSelectRow = (id) => {
  if (selectedIds.includes(id)) {
    setSelectedIds(selectedIds.filter(i => i !== id));
  } else {
    setSelectedIds([...selectedIds, id]);
  }
};

const handleBulkAction = (action) => {
  console.log(`${action} items:`, selectedIds);
  // Perform bulk action here
};

return (
  <s-section padding="none" accessibilityLabel="Puzzles table with bulk selection">
    <s-table>
      {/* Bulk action bar - appears when items are selected */}
      {!noneSelected && (
        <s-box slot="filters" padding="small" background="strong">
          <s-stack direction="inline" gap="base" alignItems="center" justifyContent="space-between">
            <s-text fontWeight="semibold">
              {selectedIds.length} of {puzzles.length} selected
            </s-text>
            <s-stack direction="inline" gap="small">
              <s-button variant="secondary" onClick={() => handleBulkAction('edit')}>
                Bulk edit
              </s-button>
              <s-button variant="secondary" tone="critical" onClick={() => handleBulkAction('delete')}>
                Delete
              </s-button>
            </s-stack>
          </s-stack>
        </s-box>
      )}

      {/* Search filters - hidden when bulk action bar is visible */}
      {noneSelected && (
        <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
          <s-text-field
            label="Search puzzles"
            labelAccessibilityVisibility="exclusive"
            icon="search"
            placeholder="Searching all puzzles"
          />
          <s-button icon="sort" variant="secondary" accessibilityLabel="Sort">
            Sort
          </s-button>
        </s-grid>
      )}

      <s-table-header-row>
        <s-table-header listSlot="primary">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={handleSelectAll}
              accessibilityLabel="Select all puzzles"
            />
            <s-text>Puzzle</s-text>
          </s-stack>
        </s-table-header>
        <s-table-header format="numeric">Pieces</s-table-header>
        <s-table-header>Created</s-table-header>
        <s-table-header listSlot="secondary">Status</s-table-header>
      </s-table-header-row>

      <s-table-body>
        {puzzles.map((puzzle) => (
          <s-table-row
            key={puzzle.id}
            selected={selectedIds.includes(puzzle.id)}
            onClick={() => handleSelectRow(puzzle.id)}
          >
            <s-table-cell>
              <s-stack direction="inline" gap="small" alignItems="center">
                <s-checkbox
                  checked={selectedIds.includes(puzzle.id)}
                  onChange={() => handleSelectRow(puzzle.id)}
                  accessibilityLabel={`Select ${puzzle.name}`}
                />
                <s-clickable
                  href=""
                  accessibilityLabel={`${puzzle.name} puzzle thumbnail`}
                  border="base"
                  borderRadius="base"
                  overflow="hidden"
                  inlineSize="40px"
                  blockSize="40px"
                >
                  <s-image objectFit="cover" src={puzzle.image} />
                </s-clickable>
                <s-link href="">{puzzle.name}</s-link>
              </s-stack>
            </s-table-cell>
            <s-table-cell>{puzzle.pieces}</s-table-cell>
            <s-table-cell>{puzzle.created}</s-table-cell>
            <s-table-cell>
              <s-badge
                color="base"
                tone={puzzle.status === 'Active' ? 'success' : 'neutral'}
              >
                {puzzle.status}
              </s-badge>
            </s-table-cell>
          </s-table-row>
        ))}
      </s-table-body>
    </s-table>
  </s-section>
);
```

##### html

```html
<!-- Index table with bulk selection pattern -->
<!-- This example shows the bulk action bar visible (items selected state) -->
<s-section padding="none" accessibilityLabel="Puzzles table with bulk selection">
  <s-table>
    <!-- Bulk action bar - shown when items are selected -->
    <s-box slot="filters" padding="small" background="strong">
      <s-stack direction="inline" gap="base" alignItems="center" justifyContent="space-between">
        <s-text>2 of 3 selected</s-text>
        <s-stack direction="inline" gap="small">
          <s-button variant="secondary">Bulk edit</s-button>
          <s-button variant="secondary" tone="critical">Delete</s-button>
        </s-stack>
      </s-stack>
    </s-box>

    <s-table-header-row>
      <s-table-header listSlot="primary">
        <s-stack direction="inline" gap="small" alignItems="center">
          <!-- Indeterminate state: some items selected -->
          <s-checkbox indeterminate accessibilityLabel="Select all puzzles"></s-checkbox>
          <s-text>Puzzle</s-text>
        </s-stack>
      </s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header>Created</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>

    <s-table-body>
      <!-- Selected row -->
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox checked accessibilityLabel="Select Mountain View"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Mountain View puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image objectFit="cover" src="https://picsum.photos/id/29/80/80"></s-image>
            </s-clickable>
            <s-link href="">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>Today</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>

      <!-- Selected row -->
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox checked accessibilityLabel="Select Ocean Sunset"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Ocean Sunset puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image objectFit="cover" src="https://picsum.photos/id/12/80/80"></s-image>
            </s-clickable>
            <s-link href="">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>Yesterday</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>

      <!-- Unselected row -->
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox accessibilityLabel="Select Forest Animals"></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Forest Animals puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image objectFit="cover" src="https://picsum.photos/id/324/80/80"></s-image>
            </s-clickable>
            <s-link href="">Forest Animals</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>25</s-table-cell>
        <s-table-cell>Last week</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="neutral">Draft</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Navigate to detail pages

Use `href` attributes on row elements to navigate merchants to detail pages when they click a row.

##### jsx

```tsx
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      />
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        commandFor="sort-actions"
      />
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>Puzzle name</s-choice>
              <s-choice value="pieces">Pieces</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-clickable
              href="/app/puzzles/mountain-view"
              accessibilityLabel="View Mountain View puzzle"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
              />
            </s-clickable>
            <s-link href="/app/puzzles/mountain-view">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-clickable
              href="/app/puzzles/ocean-sunset"
              accessibilityLabel="View Ocean Sunset puzzle"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
              />
            </s-clickable>
            <s-link href="/app/puzzles/ocean-sunset">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

##### html

```html
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      ></s-text-field>
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        commandFor="sort-actions"
      ></s-button>
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>Puzzle name</s-choice>
              <s-choice value="pieces">Pieces</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-clickable
              href="/app/puzzles/mountain-view"
              accessibilityLabel="View Mountain View puzzle"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="/app/puzzles/mountain-view">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row>
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-clickable
              href="/app/puzzles/ocean-sunset"
              accessibilityLabel="View Ocean Sunset puzzle"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="/app/puzzles/ocean-sunset">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</s-section>
```

### Show bulk action feedback with Toast

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when bulk actions complete.

##### jsx

```tsx
// @validate-ignore: Type 'string' is not assignable to type 'Lowercase<string>'
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      />
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        commandFor="sort-actions"
      />
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>Puzzle name</s-choice>
              <s-choice value="pieces">Pieces</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-stack slot="bulkActions" direction="inline" gap="small-200">
      <s-button
        onClick={() => {
          shopify.toast.show('2 puzzles archived');
        }}
      >
        Archive
      </s-button>
      <s-button
        tone="critical"
        commandFor="delete-modal"
        command="--show"
      >
        Delete
      </s-button>
    </s-stack>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row clickDelegate="mountain-view-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="mountain-view-checkbox" checked />
            <s-clickable
              href=""
              accessibilityLabel="Mountain View puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
              />
            </s-clickable>
            <s-link href="">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="ocean-sunset-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="ocean-sunset-checkbox" checked />
            <s-clickable
              href=""
              accessibilityLabel="Ocean Sunset puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
              />
            </s-clickable>
            <s-link href="">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>

  <s-modal id="delete-modal" heading="Delete 2 puzzles?">
    <s-text>
      Are you sure you want to delete the selected puzzles? This action cannot be undone.
    </s-text>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      onClick={() => {
        shopify.toast.show('2 puzzles deleted');
      }}
    >
      Delete
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-section>
```

##### html

```html
<!-- @validate-ignore: Type 'string' is not assignable to type 'Lowercase<string>' -->
<s-section padding="none" accessibilityLabel="Puzzles table section">
  <s-table>
    <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
      <s-text-field
        label="Search puzzles"
        labelAccessibilityVisibility="exclusive"
        icon="search"
        placeholder="Searching all puzzles"
      ></s-text-field>
      <s-button
        icon="sort"
        variant="secondary"
        accessibilityLabel="Sort"
        commandFor="sort-actions"
      ></s-button>
      <s-popover id="sort-actions">
        <s-stack gap="none">
          <s-box padding="small">
            <s-choice-list label="Sort by" name="Sort by">
              <s-choice value="puzzle-name" selected>Puzzle name</s-choice>
              <s-choice value="pieces">Pieces</s-choice>
            </s-choice-list>
          </s-box>
        </s-stack>
      </s-popover>
    </s-grid>
    <s-stack slot="bulkActions" direction="inline" gap="small-200">
      <s-button>Archive</s-button>
      <s-button
        tone="critical"
        commandFor="delete-modal"
        command="--show"
      >Delete</s-button>
    </s-stack>
    <s-table-header-row>
      <s-table-header listSlot="primary">Puzzle</s-table-header>
      <s-table-header format="numeric">Pieces</s-table-header>
      <s-table-header listSlot="secondary">Status</s-table-header>
    </s-table-header-row>
    <s-table-body>
      <s-table-row clickDelegate="mountain-view-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="mountain-view-checkbox" checked></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Mountain View puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/29/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="">Mountain View</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>16</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
      <s-table-row clickDelegate="ocean-sunset-checkbox">
        <s-table-cell>
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox id="ocean-sunset-checkbox" checked></s-checkbox>
            <s-clickable
              href=""
              accessibilityLabel="Ocean Sunset puzzle thumbnail"
              border="base"
              borderRadius="base"
              overflow="hidden"
              inlineSize="40px"
              blockSize="40px"
            >
              <s-image
                objectFit="cover"
                src="https://picsum.photos/id/12/80/80"
              ></s-image>
            </s-clickable>
            <s-link href="">Ocean Sunset</s-link>
          </s-stack>
        </s-table-cell>
        <s-table-cell>9</s-table-cell>
        <s-table-cell>
          <s-badge color="base" tone="success">Active</s-badge>
        </s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>

  <s-modal id="delete-modal" heading="Delete 2 puzzles?">
    <s-text>
      Are you sure you want to delete the selected puzzles? This action cannot be undone.
    </s-text>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
    >Delete</s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >Cancel</s-button>
  </s-modal>
</s-section>

<!-- 
Archive handler:
shopify.toast.show('2 puzzles archived');

Delete handler:
shopify.toast.show('2 puzzles deleted');
-->
```

***


---

## Pattern: interstitial-nav.md

# Interstitial nav

As your app grows, merchants need clear paths to deeper pages without cluttering your main navigation. The interstitial nav composition provides a clean way to link to settings, features, or resources within a section.

Use this pattern on pages that serve as hubs for related functionality, like a settings overview that links to individual settings pages. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details.

#### Use cases

* Linking to individual settings or configuration pages
* Connecting merchants to feature-specific sections
* Guiding to help documentation or integration resources

***

## Examples

### Display a navigation menu with drill-down rows

Merchants need clear paths to deeper pages (e.g. settings, features) without cluttering main navigation. This pattern displays a navigation menu with drill-down rows. [Clickable](https://shopify.dev/docs/api/app-home/web-components/actions/clickable) rows sit in a bordered [box](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/box). Each row uses the [icon](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/icon) with `name="chevron-right"` to indicate navigation.

##### jsx

```tsx
<s-section heading="Preferences">
  <s-box border="base" borderRadius="base">
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Manage customer support settings and help resources"
    >
      <s-grid gridTemplateColumns="1fr auto" alignItems="center" gap="base">
        <s-box>
          <s-heading>Customer support</s-heading>
          <s-paragraph color="subdued">
            Support settings, help resources, and customer service tools.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right" />
      </s-grid>
    </s-clickable>
    <s-box paddingInline="small-100">
      <s-divider />
    </s-box>
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Configure product defaults, customer experience, and catalog settings"
    >
      <s-grid gridTemplateColumns="1fr auto" alignItems="center" gap="base">
        <s-box>
          <s-heading>Products & catalog</s-heading>
          <s-paragraph color="subdued">
            Product defaults, customer experience, and catalog display options.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right" />
      </s-grid>
    </s-clickable>
    <s-box paddingInline="small-100">
      <s-divider />
    </s-box>
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Configure shipping methods, rates, and fulfillment options"
    >
      <s-grid gridTemplateColumns="1fr auto" alignItems="center" gap="base">
        <s-box>
          <s-heading>Shipping & fulfillment</s-heading>
          <s-paragraph color="subdued">
            Shipping methods, rates, zones, and fulfillment preferences.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right" />
      </s-grid>
    </s-clickable>
  </s-box>
</s-section>
```

##### html

```html
<s-section heading="Preferences">
  <s-box
    border="base"
    borderRadius="base"
  >
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Manage customer support settings and help resources"
    >
      <s-grid
        gridTemplateColumns="1fr auto"
        alignItems="center"
        gap="base"
      >
        <s-box>
          <s-heading>Customer support</s-heading>
          <s-paragraph color="subdued">
            Support settings, help resources, and customer service
            tools.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right"></s-icon>
      </s-grid>
    </s-clickable>
    <s-box paddingInline="small-100">
      <s-divider></s-divider>
    </s-box>
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Configure product defaults, customer experience, and catalog settings"
    >
      <s-grid
        gridTemplateColumns="1fr auto"
        alignItems="center"
        gap="base"
      >
        <s-box>
          <s-heading>Products & catalog</s-heading>
          <s-paragraph color="subdued">
            Product defaults, customer experience, and catalog display
            options.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right"></s-icon>
      </s-grid>
    </s-clickable>
    <s-box paddingInline="small-100">
      <s-divider></s-divider>
    </s-box>
    <s-clickable
      padding="small-100"
      href="#"
      accessibilityLabel="Configure shipping methods, rates, and fulfillment options"
    >
      <s-grid
        gridTemplateColumns="1fr auto"
        alignItems="center"
        gap="base"
      >
        <s-box>
          <s-heading>Shipping & fulfillment</s-heading>
          <s-paragraph color="subdued">
            Shipping methods, rates, zones, and fulfillment preferences.
          </s-paragraph>
        </s-box>
        <s-icon type="chevron-right"></s-icon>
      </s-grid>
    </s-clickable>
  </s-box>
</s-section>
```

***


---

## Pattern: media-card.md

# Media card

The media card composition pattern pairs visual content (images, videos, illustrations) with actionable text to help merchants understand features or follow tutorials.

Use media cards on your homepage to introduce features, in settings to explain options, or anywhere visual context helps merchants make decisions. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Showcasing templates, themes, or presets with visual previews
* Displaying product or collection thumbnails with quick actions
* Presenting tutorials or guides with video or image previews

***

## Examples

### Display a media card with tappable image and footer

Merchants can see visual content (images, illustrations) paired with actions, like tutorials or feature highlights. This pattern displays a media card with a tappable image and footer layout. The [box](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/box) uses `border` and `borderRadius` for the container, the [clickable](https://shopify.dev/docs/api/app-home/web-components/actions/clickable) component makes the image tappable, and the [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) lays out the footer with title and action button.

##### jsx

```tsx
<s-grid justifyItems="center" alignItems="center" minBlockSize="300px">
  <s-box
    border="base"
    borderRadius="base"
    overflow="hidden"
    maxInlineSize="216px"
  >
    <s-clickable href="">
      <s-image
        aspectRatio="1/1"
        objectFit="cover"
        alt="Illustration of characters with a 4-piece puzzle"
        src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
       />
    </s-clickable>
    <s-divider />
    <s-grid
      gridTemplateColumns="1fr auto"
      background="base"
      padding="small"
      gap="small"
      alignItems="center"
    >
      <s-heading>4-Pieces</s-heading>
      <s-button href="" accessibilityLabel="View 4-pieces puzzle template">
        View
      </s-button>
    </s-grid>
  </s-box>
</s-grid>
```

##### html

```html
<s-grid justifyItems="center" alignItems="center" minBlockSize="300px">
  <s-box border="base" borderRadius="base" overflow="hidden" maxInlineSize="216px">
    <s-clickable href="">
      <s-image
        aspectRatio="1/1"
        objectFit="cover"
        alt="Illustration of characters with a 4-piece puzzle"
        src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
      ></s-image>
    </s-clickable>
    <s-divider></s-divider>
    <s-grid
      gridTemplateColumns="1fr auto"
      background="base"
      padding="small"
      gap="small"
      alignItems="center"
    >
      <s-heading>4-Pieces</s-heading>
      <s-button href="" accessibilityLabel="View 4-pieces puzzle template">
        View
      </s-button>
    </s-grid>
  </s-box>
</s-grid>
```

### Confirm delete with Modal API

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/modal-api) to confirm deletion before removing a media card item.

##### jsx

```tsx
<s-grid justifyItems="center" alignItems="center" minBlockSize="300px">
  <s-box
    border="base"
    borderRadius="base"
    overflow="hidden"
    maxInlineSize="216px"
  >
    <s-clickable href="">
      <s-image
        aspectRatio="1/1"
        objectFit="cover"
        alt="Illustration of characters with a 4-piece puzzle"
        src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
      />
    </s-clickable>
    <s-divider />
    <s-grid
      gridTemplateColumns="1fr auto auto"
      background="base"
      padding="small"
      gap="small"
      alignItems="center"
    >
      <s-heading>4-Pieces</s-heading>
      <s-button href="" accessibilityLabel="View 4-pieces puzzle template">
        View
      </s-button>
      <s-button
        tone="critical"
        variant="tertiary"
        icon="delete"
        accessibilityLabel="Delete 4-pieces puzzle"
        commandFor="delete-modal"
        command="--show"
      />
    </s-grid>

    <s-modal id="delete-modal" heading="Delete template?">
      <s-stack direction="block" gap="base">
        <s-text>
          Are you sure you want to delete the 4-Pieces template? This action cannot be undone.
        </s-text>
      </s-stack>
      <s-button
        slot="primary-action"
        variant="primary"
        tone="critical"
        commandFor="delete-modal"
        command="--hide"
      >
        Delete
      </s-button>
      <s-button
        slot="secondary-actions"
        commandFor="delete-modal"
        command="--hide"
      >
        Cancel
      </s-button>
    </s-modal>
  </s-box>
</s-grid>
```

##### html

```html
<s-grid justifyItems="center" alignItems="center" minBlockSize="300px">
  <s-box
    border="base"
    borderRadius="base"
    overflow="hidden"
    maxInlineSize="216px"
  >
    <s-clickable href="">
      <s-image
        aspectRatio="1/1"
        objectFit="cover"
        alt="Illustration of characters with a 4-piece puzzle"
        src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
      ></s-image>
    </s-clickable>
    <s-divider></s-divider>
    <s-grid
      gridTemplateColumns="1fr auto auto"
      background="base"
      padding="small"
      gap="small"
      alignItems="center"
    >
      <s-heading>4-Pieces</s-heading>
      <s-button href="" accessibilityLabel="View 4-pieces puzzle template">View</s-button>
      <s-button
        tone="critical"
        variant="tertiary"
        icon="delete"
        accessibilityLabel="Delete 4-pieces puzzle"
        commandFor="delete-modal"
        command="--show"
      ></s-button>
    </s-grid>

    <s-modal id="delete-modal" heading="Delete template?">
      <s-stack direction="block" gap="base">
        <s-text>
          Are you sure you want to delete the 4-Pieces template? This action cannot be undone.
        </s-text>
      </s-stack>
      <s-button
        slot="primary-action"
        variant="primary"
        tone="critical"
        commandFor="delete-modal"
        command="--hide"
      >Delete</s-button>
      <s-button
        slot="secondary-actions"
        commandFor="delete-modal"
        command="--hide"
      >Cancel</s-button>
    </s-modal>
  </s-box>
</s-grid>
```

### Copy link with Toast API

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when a link is copied to the clipboard.

##### jsx

```tsx
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    />
  </s-clickable>
  <s-divider />
  <s-grid
    gridTemplateColumns="1fr auto auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button href="" accessibilityLabel="View 4-pieces puzzle template">
      View
    </s-button>
    <s-button
      variant="tertiary"
      icon="link"
      accessibilityLabel="Copy link to 4-pieces puzzle template"
      onClick={() => {
        shopify.toast.show('Link copied to clipboard');
      }}
    />
  </s-grid>
</s-box>
```

##### html

```html
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    ></s-image>
  </s-clickable>
  <s-divider></s-divider>
  <s-grid
    gridTemplateColumns="1fr auto auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button href="" accessibilityLabel="View 4-pieces puzzle template">View</s-button>
    <s-button
      variant="tertiary"
      icon="link"
      accessibilityLabel="Copy link to 4-pieces puzzle template"
    ></s-button>
  </s-grid>
</s-box>

<!-- 
Copy link handler:
shopify.toast.show('Link copied to clipboard');
-->
```

### Edit resources with Intents API

Use the [Intents API](https://shopify.dev/docs/api/app-home/apis/intents) to open Shopify's resource editor when merchants click the edit button.

##### jsx

```tsx
{/* @validate-ignore: Cannot invoke an object which is possibly 'undefined' */}
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    />
  </s-clickable>
  <s-divider />
  <s-grid
    gridTemplateColumns="1fr auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button
      accessibilityLabel="Edit 4-pieces puzzle in Shopify"
      onClick={async () => {
        await shopify.intents.invoke('edit:shopify/Product,gid://shopify/Product/123');
      }}
    >
      Edit
    </s-button>
  </s-grid>
</s-box>
```

##### html

```html
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    ></s-image>
  </s-clickable>
  <s-divider></s-divider>
  <s-grid
    gridTemplateColumns="1fr auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button accessibilityLabel="Edit 4-pieces puzzle in Shopify">Edit</s-button>
  </s-grid>
</s-box>

<!-- 
Edit handler:
await shopify.intents.invoke('edit:shopify/Product,gid://shopify/Product/123');
-->
```

### Share template with Share API

Use the [Share API](https://shopify.dev/docs/api/app-home/apis/share) to let merchants share templates via the native share sheet on mobile devices.

##### jsx

```tsx
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    />
  </s-clickable>
  <s-divider />
  <s-grid
    gridTemplateColumns="1fr auto auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button href="" accessibilityLabel="View 4-pieces puzzle template">
      View
    </s-button>
    <s-button
      variant="tertiary"
      icon="share"
      accessibilityLabel="Share 4-pieces puzzle template"
      onClick={async () => {
        try {
          await navigator.share({
            text: 'Check out this puzzle template!',
            url: 'https://example.com/puzzles/4-pieces',
          });
        } catch (err) {
          console.log('Share cancelled or failed');
        }
      }}
    />
  </s-grid>
</s-box>
```

##### html

```html
<s-box
  border="base"
  borderRadius="base"
  overflow="hidden"
  maxInlineSize="216px"
>
  <s-clickable href="">
    <s-image
      aspectRatio="1/1"
      objectFit="cover"
      alt="Illustration of characters with a 4-piece puzzle"
      src="https://cdn.shopify.com/static/images/polaris/patterns/4-pieces.png"
    ></s-image>
  </s-clickable>
  <s-divider></s-divider>
  <s-grid
    gridTemplateColumns="1fr auto auto"
    background="base"
    padding="small"
    gap="small"
    alignItems="center"
  >
    <s-heading>4-Pieces</s-heading>
    <s-button href="" accessibilityLabel="View 4-pieces puzzle template">View</s-button>
    <s-button
      variant="tertiary"
      icon="share"
      accessibilityLabel="Share 4-pieces puzzle template"
    ></s-button>
  </s-grid>
</s-box>

<!-- 
Share handler:
try {
  await navigator.share({
    text: 'Check out this puzzle template!',
    url: 'https://example.com/puzzles/4-pieces',
  });
} catch (err) {
  console.log('Share cancelled or failed');
}
-->
```

***


---

## Pattern: metrics-card.md

# Metrics card

Merchants want to see how they're doing at a glance. The metrics card composition highlights important numbers, statistics, or trends so merchants can quickly understand their activity and performance.

Use metrics cards on your homepage or dashboard to surface the data merchants care about most. Include trend indicators when historical comparison adds context. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Displaying app-specific metrics like open rates or subscribers
* Showing engagement data like followers or clicks
* Visualizing trends with comparative indicators

***

## Examples

### Display metrics in a responsive grid with trend indicators

Merchants want to see key numbers and trends at a glance. This pattern displays metrics in a responsive grid with trend indicators. The [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) uses responsive column templates for side-by-side layout on large screens and stacked layout on small screens. The [badge](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge) component shows trend indicators.

##### jsx

```tsx
<s-section padding="base">
  <s-grid
    gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
    gap="small"
  >
    <s-clickable
      href=""
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Total Designs</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>156</s-text>
          <s-badge tone="success" icon="arrow-up">
            {" "}
            12%{" "}
          </s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block" />
    <s-clickable
      href=""
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Units Sold</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>2,847</s-text>
          <s-badge tone="warning">0%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block" />
    <s-clickable
      href=""
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Return Rate</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>3.2%</s-text>
          <s-badge tone="critical" icon="arrow-down">
            {" "}
            0.8%{" "}
          </s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
  </s-grid>
</s-section>
```

##### html

```html
<s-section padding="base">
    <s-grid
      gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
      gap="small"
    >
      <s-clickable
        href=""
        paddingBlock="small-400"
        paddingInline="small-100"
        borderRadius="base"
      >
        <s-grid gap="small-300">
          <s-heading>Total Designs</s-heading>
          <s-stack direction="inline" gap="small-200">
            <s-text>156</s-text>
            <s-badge tone="success" icon="arrow-up"> 12% </s-badge>
          </s-stack>
        </s-grid>
      </s-clickable>
      <s-divider direction="block"></s-divider>
      <s-clickable
        href=""
        paddingBlock="small-400"
        paddingInline="small-100"
        borderRadius="base"
      >
        <s-grid gap="small-300">
          <s-heading>Units Sold</s-heading>
          <s-stack direction="inline" gap="small-200">
            <s-text>2,847</s-text>
            <s-badge tone="warning">0%</s-badge>
          </s-stack>
        </s-grid>
      </s-clickable>
      <s-divider direction="block"></s-divider>
      <s-clickable
        href=""
        paddingBlock="small-400"
        paddingInline="small-100"
        borderRadius="base"
      >
        <s-grid gap="small-300">
          <s-heading>Return Rate</s-heading>
          <s-stack direction="inline" gap="small-200">
            <s-text>3.2%</s-text>
            <s-badge tone="critical" icon="arrow-down"> 0.8% </s-badge>
          </s-stack>
        </s-grid>
      </s-clickable>
    </s-grid>
</s-section>
```

### Navigate to analytics detail

Use `href` attributes on clickable metrics to navigate merchants to detailed analytics pages.

##### jsx

```tsx
<s-section padding="base">
  <s-grid
    gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
    gap="small"
  >
    <s-clickable
      href="/app/analytics/designs"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Total Designs</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>156</s-text>
          <s-badge tone="success" icon="arrow-up">12%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block" />
    <s-clickable
      href="/app/analytics/sales"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Units Sold</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>2,847</s-text>
          <s-badge tone="warning">0%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block" />
    <s-clickable
      href="/app/analytics/returns"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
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

##### html

```html
<s-section padding="base">
  <s-grid
    gridTemplateColumns="@container (inline-size <= 400px) 1fr, 1fr auto 1fr auto 1fr"
    gap="small"
  >
    <s-clickable
      href="/app/analytics/designs"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Total Designs</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>156</s-text>
          <s-badge tone="success" icon="arrow-up">12%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block"></s-divider>
    <s-clickable
      href="/app/analytics/sales"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
      <s-grid gap="small-300">
        <s-heading>Units Sold</s-heading>
        <s-stack direction="inline" gap="small-200">
          <s-text>2,847</s-text>
          <s-badge tone="warning">0%</s-badge>
        </s-stack>
      </s-grid>
    </s-clickable>
    <s-divider direction="block"></s-divider>
    <s-clickable
      href="/app/analytics/returns"
      paddingBlock="small-400"
      paddingInline="small-100"
      borderRadius="base"
    >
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

***


---

## Pattern: resource-index.md

# Index

Most apps need a way for merchants to manage collections of resources and perform actions on them. For React Router-based Shopify apps, that index route file (`app.[resources].jsx`) should use a plural noun for the resource type. For example, `app.products.jsx` for managing products through your app.

The index pattern provides this foundation while following proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Displaying searchable, filterable tables of resources
* Enabling bulk operations on multiple items
* Providing quick access to individual resource details

***

## Examples

### Display an index table with filters, search, and bulk actions

Merchants need to manage a collection of resources and perform actions on them. This example displays an index table for a Product Quality Auditor app with filter tabs, search, sortable columns, bulk selection, and bulk actions. The table shows product thumbnails, quality scores, issue counts, and status badges.

##### jsx

```tsx
<s-page heading="Puzzles">
      <s-button slot="primary-action" variant="primary">
        Create puzzle
      </s-button>
      <s-button slot="secondary-actions" variant="secondary">
        Export puzzles
      </s-button>
      <s-button slot="secondary-actions" variant="secondary">
        Import puzzles
      </s-button>
      {/* === */}
      {/* Empty state */}
      {/* This should only be visible if the merchant has not created any puzzles yet. */}
      {/* === */}
      <s-section accessibilityLabel="Empty state section">
        <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
          <s-box maxInlineSize="200px" maxBlockSize="200px">
            {/* aspectRatio should match the actual image dimensions (width/height) */}
            <s-image
              aspectRatio="1/0.5"
              src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
              alt="A stylized graphic of four characters, each holding a puzzle piece"
            />
          </s-box>
          <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
            <s-stack alignItems="center">
              <s-heading>Start creating puzzles</s-heading>
              <s-paragraph>
                Create and manage your collection of puzzles for players to
                enjoy.
              </s-paragraph>
            </s-stack>
            <s-button-group>
              <s-button
                slot="secondary-actions"
                accessibilityLabel="Learn more about creating puzzles"
              >
                {" "}
                Learn more{" "}
              </s-button>
              <s-button slot="primary-action" accessibilityLabel="Add a new puzzle">
                {" "}
                Create puzzle{" "}
              </s-button>
            </s-button-group>
          </s-grid>
        </s-grid>
      </s-section>

      {/* === */}
      {/* Table */}
      {/* This should only be visible if the merchant has created one or more puzzles. */}
      {/* === */}
      <s-section padding="none" accessibilityLabel="Puzzles table section">
        <s-table>
          <s-table-header-row>
            <s-table-header listSlot="primary">Puzzle</s-table-header>
            <s-table-header format="numeric">Pieces</s-table-header>
            <s-table-header>Created</s-table-header>
            <s-table-header>Status</s-table-header>
          </s-table-header-row>
          <s-table-body>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Mountain View puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image
                      objectFit="cover"
                      alt="Mountain View puzzle thumbnail"
                      src="https://picsum.photos/id/29/80/80"
                     />
                  </s-clickable>
                  <s-link href="#">Mountain View</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>16</s-table-cell>
              <s-table-cell>Today</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="success">
                  Active
                </s-badge>
              </s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Ocean Sunset puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image
                      objectFit="cover"
                      alt="Ocean Sunset puzzle thumbnail"
                      src="https://picsum.photos/id/12/80/80"
                     />
                  </s-clickable>
                  <s-link href="#">Ocean Sunset</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>9</s-table-cell>
              <s-table-cell>Yesterday</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="success">
                  Active
                </s-badge>
              </s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Forest Animals puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image
                      objectFit="cover"
                      alt="Forest Animals puzzle thumbnail"
                      src="https://picsum.photos/id/324/80/80"
                     />
                  </s-clickable>
                  <s-link href="#">Forest Animals</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>25</s-table-cell>
              <s-table-cell>Last week</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="neutral">
                  Draft
                </s-badge>
              </s-table-cell>
            </s-table-row>
            {/* Add more rows as needed here */}
            {/* If more than 100 rows are needed, index page tables should use the paginate, hasPreviousPage, hasNextPage, onPreviousPage, and onNextPage attributes to display and handle pagination) */}
          </s-table-body>
      </s-table>
    </s-section>

    {/* Footer help */}
    <s-stack alignItems="center" paddingBlock="large">
      <s-text color="subdued">
        Learn more about <s-link href="https://help.shopify.com" target="_blank">improving product quality</s-link>.
      </s-text>
    </s-stack>
</s-page>
```

##### html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>
    <title>Pattern</title>
  </head>
  <body>
    <!-- === -->
    <!-- Index page pattern -->
    <!-- === -->
    <s-page heading="Puzzles">
      <s-button slot="primary-action" variant="primary">Create puzzle</s-button>
      <s-button slot="secondary-actions" variant="secondary">Export puzzles</s-button>
      <s-button slot="secondary-actions" variant="secondary">Import puzzles</s-button>
      <!-- === -->
      <!-- Empty state -->
      <!-- This should only be visible if the merchant has not created any puzzles yet. -->
      <!-- === -->
      <s-section accessibilityLabel="Empty state section">
        <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
          <s-box maxInlineSize="200px" maxBlockSize="200px">
            <!-- aspectRatio should match the actual image dimensions (width/height) -->
            <s-image
              aspectRatio="1/0.5"
              src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
              alt="A stylized graphic of four characters, each holding a puzzle piece"
            />
          </s-box>
          <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
            <s-stack alignItems="center">
              <s-heading>Start creating puzzles</s-heading>
              <s-paragraph>
                Create and manage your collection of puzzles for players to enjoy.
              </s-paragraph>
            </s-stack>
            <s-button-group>
              <s-button slot="secondary-actions" aria-label="Learn more about creating puzzles"> Learn more </s-button>
              <s-button slot="primary-action" aria-label="Add a new puzzle"> Create puzzle </s-button>
            </s-button-group>
          </s-grid>
        </s-grid>
      </s-section>
      <!-- === -->
      <!-- Table -->
      <!-- This should only be visible if the merchant has created one or more puzzles. -->
      <!-- === -->
      <s-section padding="none" accessibilityLabel="Puzzles table section">
        <s-table>
          <s-table-header-row>
            <s-table-header listSlot="primary">Puzzle</s-table-header>
            <s-table-header format="numeric">Pieces</s-table-header>
            <s-table-header>Created</s-table-header>
            <s-table-header>Status</s-table-header>
          </s-table-header-row>
          <s-table-body>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Mountain View puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image objectFit="cover" alt="Mountain View puzzle thumbnail" src="https://picsum.photos/id/29/80/80"></s-image>
                  </s-clickable>
                  <s-link href="#">Mountain View</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>16</s-table-cell>
              <s-table-cell>Today</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="success"> Active </s-badge>
              </s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Ocean Sunset puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image objectFit="cover" alt="Ocean Sunset puzzle thumbnail" src="https://picsum.photos/id/12/80/80"></s-image>
                  </s-clickable>
                  <s-link href="#">Ocean Sunset</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>9</s-table-cell>
              <s-table-cell>Yesterday</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="success"> Active </s-badge>
              </s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>
                <s-stack direction="inline" gap="small" alignItems="center">
                  <s-clickable
                    href="#"
                    accessibilityLabel="Forest Animals puzzle thumbnail"
                    border="base"
                    borderRadius="base"
                    overflow="hidden"
                    inlineSize="40px"
                    blockSize="40px"
                  >
                    <s-image objectFit="cover" alt="Forest Animals puzzle thumbnail" src="https://picsum.photos/id/324/80/80"></s-image>
                  </s-clickable>
                  <s-link href="#">Forest Animals</s-link>
                </s-stack>
              </s-table-cell>
              <s-table-cell>25</s-table-cell>
              <s-table-cell>Last week</s-table-cell>
              <s-table-cell>
                <s-badge color="base" tone="neutral"> Draft </s-badge>
              </s-table-cell>
            </s-table-row>
            <!-- Add more rows as needed here -->
            <!-- If more than 100 rows are needed, index page tables should use the paginate, hasPreviousPage, hasNextPage, onPreviousPage, and onNextPage attributes to display and handle pagination) -->
          </s-table-body>
        </s-table>
      </s-section>

    <!-- Footer help -->
    <s-stack alignItems="center" paddingBlock="large">
      <s-text color="subdued">Learn more about <s-link href="https://help.shopify.com" target="_blank">improving product quality</s-link>.</s-text>
    </s-stack>
</s-page>
  </body>
</html>
```

### Make empty states actionable using Intents

Use the [Intents API](https://shopify.dev/docs/api/app-home/apis/intents) to open native Shopify interfaces for creating products directly from an empty state.

##### jsx

```tsx
{/* @validate-ignore: possibly 'undefined', Cannot invoke an object */}
<s-section accessibilityLabel="Empty state with intents">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="Illustration showing product creation"
      />
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>No products yet</s-heading>
        <s-paragraph>
          Add products from your Shopify catalog to get started with quality auditing.
        </s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button
          slot="secondary-actions"
          onClick={() => {
            shopify.intents.invoke('browse:shopify/Product');
          }}
        >
          Browse products
        </s-button>
        <s-button
          slot="primary-action"
          onClick={async () => {
            const activity = await shopify.intents.invoke('create:shopify/Product');
            const response = await activity.complete;
            if (response.code === 'ok') {
              shopify.toast.show('Product created');
            }
          }}
        >
          Create product
        </s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>
```

##### html

```html
<!-- Empty state with Intents API actions -->
<!-- Note: Intents require JavaScript to invoke. This HTML shows the UI structure. -->
<s-section accessibilityLabel="Empty state with intents">
  <s-grid gap="base" justifyItems="center" paddingBlock="large-400">
    <s-box maxInlineSize="200px" maxBlockSize="200px">
      <s-image
        aspectRatio="1/0.5"
        src="https://cdn.shopify.com/static/images/polaris/patterns/callout.png"
        alt="Illustration showing product creation"
      ></s-image>
    </s-box>
    <s-grid justifyItems="center" maxInlineSize="450px" gap="base">
      <s-stack alignItems="center">
        <s-heading>No products yet</s-heading>
        <s-paragraph>
          Add products from your Shopify catalog to get started with quality auditing.
        </s-paragraph>
      </s-stack>
      <s-button-group>
        <s-button slot="secondary-actions">Browse products</s-button>
        <s-button slot="primary-action">Create product</s-button>
      </s-button-group>
    </s-grid>
  </s-grid>
</s-section>

<!-- 
JavaScript usage for the buttons:

// Browse products
shopify.intents.invoke('browse:shopify/Product');

// Create product
const activity = await shopify.intents.invoke('create:shopify/Product');
const response = await activity.complete;
if (response.code === 'ok') {
  shopify.toast.show('Product created');
}
-->
```

***


---

## Pattern: resource-list.md

# Resource list

When merchants need to browse and select from a collection of similar items, a resource list provides a compact, scannable format. It helps merchants find an object and navigate to its full-page representation.

Use resource lists for smaller collections, or when you need a simpler selection interface within a card or modal. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Displaying collections of campaigns, subscribers, or templates
* Helping merchants search and filter to find items
* Enabling bulk actions on selected resources

***

## Examples

### Provide search, filtering, and row selection for a resource list

Merchants need to browse and select from a collection of items and navigate to details. This pattern provides search, filtering, and row selection for a resource list. The [text field](https://shopify.dev/docs/api/app-home/web-components/forms/text-field) uses `icon="search"` for filtering, the [popover](https://shopify.dev/docs/api/app-home/web-components/overlays/popover) holds filter options, and the [checkbox](https://shopify.dev/docs/api/app-home/web-components/forms/checkbox) enables row selection.

##### jsx

```tsx
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-grid gridTemplateColumns="1fr auto" gap="small-200" alignItems="center">
        <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
        <s-button commandFor="tagged-with">Tagged with</s-button>
        <s-popover id="tagged-with">
          <s-stack gap="small-200" padding="small-200">
            <s-text-field value="VIP" placeholder="Add tag"></s-text-field>
            <s-link href="">Clear</s-link>
          </s-stack>
        </s-popover>
      </s-grid>
      <s-button variant="secondary">Save</s-button>
    </s-grid>

    <s-stack direction="inline"  gap="small-400" paddingInline="base">
      <s-clickable-chip removable>Tagged with VIP</s-clickable-chip>
    </s-stack>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Mae Jemison"></s-button>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ellen Ochoa"></s-button>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

##### html

```html
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-grid gridTemplateColumns="1fr auto" gap="small-200" alignItems="center">
        <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
        <s-button commandFor="tagged-with">Tagged with</s-button>
        <s-popover id="tagged-with">
          <s-stack gap="small-200" padding="small-200">
            <s-text-field value="VIP" placeholder="Add tag"></s-text-field>
            <s-link href="">Clear</s-link>
          </s-stack>
        </s-popover>
      </s-grid>
      <s-button variant="secondary">Save</s-button>
    </s-grid>

    <s-stack direction="inline"  gap="small-400" paddingInline="base">
      <s-clickable-chip removable>Tagged with VIP</s-clickable-chip>
    </s-stack>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Mae Jemison"></s-button>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ellen Ochoa"></s-button>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

### Add items with Resource Picker API

Use the [Resource Picker API](https://shopify.dev/docs/api/app-home/apis/resource-picker) to let merchants add products from their catalog to the list.

##### jsx

```tsx
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter products"></s-text-field>
      <s-button
        onClick={async () => {
          const selected = await shopify.resourcePicker({
            type: 'product',
            multiple: true,
          });
          if (selected) {
            console.log('Selected products:', selected);
          }
        }}
      >
        Add products
      </s-button>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-text>Showing 2 products</s-text>
      <s-select>
        <s-option value="newest">Newest</s-option>
        <s-option value="oldest">Oldest</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
          <s-thumbnail
            size="small"
            src="https://picsum.photos/id/29/80/80"
            alt="Mountain View puzzle"
          />
          <s-stack>
            <s-heading>Mountain View</s-heading>
            <s-text>16 pieces</s-text>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Mountain View" />
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
          <s-thumbnail
            size="small"
            src="https://picsum.photos/id/12/80/80"
            alt="Ocean Sunset puzzle"
          />
          <s-stack>
            <s-heading>Ocean Sunset</s-heading>
            <s-text>9 pieces</s-text>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ocean Sunset" />
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

##### html

```html
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter products"></s-text-field>
      <s-button>Add products</s-button>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-text>Showing 2 products</s-text>
      <s-select>
        <s-option value="newest">Newest</s-option>
        <s-option value="oldest">Oldest</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
          <s-thumbnail
            size="small"
            src="https://picsum.photos/id/29/80/80"
            alt="Mountain View puzzle"
          ></s-thumbnail>
          <s-stack>
            <s-heading>Mountain View</s-heading>
            <s-text>16 pieces</s-text>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Mountain View"></s-button>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="auto 1fr auto" gap="base" alignItems="center">
          <s-thumbnail
            size="small"
            src="https://picsum.photos/id/12/80/80"
            alt="Ocean Sunset puzzle"
          ></s-thumbnail>
          <s-stack>
            <s-heading>Ocean Sunset</s-heading>
            <s-text>9 pieces</s-text>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ocean Sunset"></s-button>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>

<!-- 
Add products handler:
const selected = await shopify.resourcePicker({
  type: 'product',
  multiple: true,
});
if (selected) {
  console.log('Selected products:', selected);
}
-->
```

### Confirm delete with Modal API

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/modal-api) to confirm deletion before removing a resource list item.

##### jsx

```tsx
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="delete"
            variant="tertiary"
            tone="critical"
            accessibilityLabel="Delete Mae Jemison"
            commandFor="delete-modal"
            command="--show"
          />
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="delete"
            variant="tertiary"
            tone="critical"
            accessibilityLabel="Delete Ellen Ochoa"
            commandFor="delete-modal"
            command="--show"
          />
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>

  <s-modal id="delete-modal" heading="Delete customer?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to delete this customer? This action cannot be undone.
      </s-text>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      commandFor="delete-modal"
      command="--hide"
    >
      Delete
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-section>
```

##### html

```html
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="delete"
            variant="tertiary"
            tone="critical"
            accessibilityLabel="Delete Mae Jemison"
            commandFor="delete-modal"
            command="--show"
          ></s-button>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="delete"
            variant="tertiary"
            tone="critical"
            accessibilityLabel="Delete Ellen Ochoa"
            commandFor="delete-modal"
            command="--show"
          ></s-button>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>

  <s-modal id="delete-modal" heading="Delete customer?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to delete this customer? This action cannot be undone.
      </s-text>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      commandFor="delete-modal"
      command="--hide"
    >Delete</s-button>
    <s-button
      slot="secondary-actions"
      commandFor="delete-modal"
      command="--hide"
    >Cancel</s-button>
  </s-modal>
</s-section>
```

### Navigate to item detail

Use `href` attributes on clickable items to navigate merchants to detail pages.

##### jsx

```tsx
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-text>Showing 2 customers</s-text>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable
        href="/app/customers/mae-jemison"
        borderStyle="solid none none none"
        border="base"
        paddingInline="base"
        paddingBlock="small"
      >
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-icon type="chevron-right" />
        </s-grid>
      </s-clickable>
      <s-clickable
        href="/app/customers/ellen-ochoa"
        borderStyle="solid none none none"
        border="base"
        paddingInline="base"
        paddingBlock="small"
      >
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-icon type="chevron-right" />
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

##### html

```html
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-text>Showing 2 customers</s-text>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable
        href="/app/customers/mae-jemison"
        borderStyle="solid none none none"
        border="base"
        paddingInline="base"
        paddingBlock="small"
      >
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-icon type="chevron-right"></s-icon>
        </s-grid>
      </s-clickable>
      <s-clickable
        href="/app/customers/ellen-ochoa"
        borderStyle="solid none none none"
        border="base"
        paddingInline="base"
        paddingBlock="small"
      >
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-icon type="chevron-right"></s-icon>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

### Show action feedback with Toast API

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when actions are performed on resource list items.

##### jsx

```tsx
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
      <s-button
        onClick={() => {
          shopify.toast.show('Filters saved');
        }}
      >
        Save filters
      </s-button>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="menu-horizontal"
            variant="tertiary"
            accessibilityLabel="Actions for Mae Jemison"
            commandFor="actions-popover"
          />
          <s-popover id="actions-popover">
            <s-stack gap="none" padding="small-200">
              <s-button
                variant="tertiary"
                onClick={() => {
                  shopify.toast.show('Customer archived');
                }}
              >
                Archive
              </s-button>
              <s-button
                variant="tertiary"
                tone="critical"
                onClick={() => {
                  shopify.toast.show('Customer deleted', { isError: true });
                }}
              >
                Delete
              </s-button>
            </s-stack>
          </s-popover>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ellen Ochoa" />
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>
```

##### html

```html
<s-section padding="none">
  <s-stack gap="small-200">
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base" paddingBlockStart="base">
      <s-text-field icon="search" placeholder="Filter customers"></s-text-field>
      <s-button>Save filters</s-button>
    </s-grid>
    
    <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center" paddingInline="base">
      <s-checkbox label="Showing 2 customers"></s-checkbox>
      <s-select>
        <s-option value="newest">Newest update</s-option>
        <s-option value="oldest">Oldest update</s-option>
      </s-select>
    </s-grid>
    
    <s-stack>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Mae Jemison</s-heading>
              <s-text>Decatur, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button
            icon="menu-horizontal"
            variant="tertiary"
            accessibilityLabel="Actions for Mae Jemison"
            commandFor="actions-popover"
          ></s-button>
          <s-popover id="actions-popover">
            <s-stack gap="none" padding="small-200">
              <s-button variant="tertiary">Archive</s-button>
              <s-button variant="tertiary" tone="critical">Delete</s-button>
            </s-stack>
          </s-popover>
        </s-grid>
      </s-clickable>
      <s-clickable borderStyle="solid none none none" border="base" paddingInline="base" paddingBlock="small">
        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-checkbox></s-checkbox>
            <s-avatar></s-avatar>
            <s-stack>
              <s-heading>Ellen Ochoa</s-heading>
              <s-text>Los Angeles, USA</s-text>
            </s-stack>
          </s-stack>
          <s-button icon="menu-horizontal" variant="tertiary" accessibilityLabel="Actions for Ellen Ochoa"></s-button>
        </s-grid>
      </s-clickable>
    </s-stack>
  </s-stack>
</s-section>

<!-- 
Save filters handler:
shopify.toast.show('Filters saved');

Archive handler:
shopify.toast.show('Customer archived');

Delete handler:
shopify.toast.show('Customer deleted', { isError: true });
-->
```

***


---

## Pattern: settings.md

# Settings

All apps have settings merchants need to configure to control your app's behavior. For React Router-based Shopify apps, this will be defined in a route file like `app.settings.jsx`.

The settings template organizes related options into logical groups that provide contextual help alongside form controls. It also leverages the Save Bar API to protect unsaved changes from being lost.

The settings pattern follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines.

#### Use cases

* Configuring app behavior and preferences
* Managing notification settings and thresholds
* Organizing complex options into logical groups

***

## Examples

### Configure a settings page with toggles and contextual help

Merchants need to configure app behavior; the settings template groups options and protects unsaved changes. This example configures a settings page for a Product Quality Auditor app with quality criteria toggles, weight controls, and notification preferences in the main column and contextual help in the aside. Add `data-save-bar` to your form element to enable the [Save Bar API](https://shopify.dev/docs/api/app-home/apis/save-bar), which displays save/discard controls when the form has unsaved changes.

##### jsx

```tsx
// @validate-ignore: Argument of type 'EventTarget | null' is not assignable to parameter of type 'HTMLFormElement | undefined', Type 'null' is not assignable to type 'HTMLFormElement | undefined', Argument of type 'FormData' is not assignable to parameter of type 'Iterable<readonly [PropertyKey, any]>', Argument of type 'FormData' is not assignable to parameter of type 'Iterable<readonly any[]>'
<form
  data-save-bar
  onSubmit={(event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formEntries = Object.fromEntries(formData);
    console.log("Form data", formEntries);
  }}
  onReset={(event) => {
    console.log("Handle discarded changes if necessary");
  }}
>
      <s-page heading="Settings" inlineSize="small">
        {/* === */}
        {/* Store Information */}
        {/* === */}
        <s-section heading="Store Information">
          <s-text-field
            label="Store name"
            name="store-name"
            value="Puzzlify Store"
            placeholder="Enter store name"
          />
          <s-text-field
            label="Business address"
            name="business-address"
            value="123 Main St, Anytown, USA"
            placeholder="Enter business address"
          />
          <s-text-field
            label="Store phone"
            name="store-phone"
            value="+1 (555) 123-4567"
            placeholder="Enter phone number"
          />
          <s-choice-list label="Primary currency" name="currency">
            <s-choice value="usd" selected>
              US Dollar ($)
            </s-choice>
            <s-choice value="cad">Canadian Dollar (CAD)</s-choice>
            <s-choice value="eur">Euro (€)</s-choice>
          </s-choice-list>
        </s-section>

        {/* === */}
        {/* Notifications */}
        {/* === */}
        <s-section heading="Notifications">
          <s-select
            label="Notification frequency"
            name="notification-frequency"
          >
            <s-option value="immediately" selected>
              Immediately
            </s-option>
            <s-option value="hourly">Hourly digest</s-option>
            <s-option value="daily">Daily digest</s-option>
          </s-select>
          <s-choice-list
            label="Notification types"
            name="notifications-type"
            multiple
          >
            <s-choice value="new-order" selected>
              New order notifications
            </s-choice>
            <s-choice value="low-stock">Low stock alerts</s-choice>
            <s-choice value="customer-review">
              Customer review notifications
            </s-choice>
            <s-choice value="shipping-updates">Shipping updates</s-choice>
          </s-choice-list>
        </s-section>

        {/* === */}
        {/* Connected accounts */}
        {/* === */}
        <s-section heading="Connected accounts">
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
            <s-text>
              By clicking Connect, you agree to accept Sample App's terms and
              conditions. You'll pay a commission rate of 15% on sales made through
              Sample App.
            </s-text>
          </s-stack>
        </s-section>

        {/* === */}
        {/* Preferences */}
        {/* === */}
        <s-section heading="Preferences">
          <s-box border="base" borderRadius="base">
            <s-clickable
              padding="small-100"
              href="/app/settings/shipping"
              accessibilityLabel="Configure shipping methods, rates, and fulfillment options"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Shipping & fulfillment</s-heading>
                  <s-paragraph color="subdued">
                    Shipping methods, rates, zones, and fulfillment preferences.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right" />
              </s-grid>
            </s-clickable>
            <s-box paddingInline="small-100">
              <s-divider />
            </s-box>

            <s-clickable
              padding="small-100"
              href="/app/settings/products_catalog"
              accessibilityLabel="Configure product defaults, customer experience, and catalog settings"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Products & catalog</s-heading>
                  <s-paragraph color="subdued">
                    Product defaults, customer experience, and catalog display
                    options.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right" />
              </s-grid>
            </s-clickable>
            <s-box paddingInline="small-100">
              <s-divider />
            </s-box>

            <s-clickable
              padding="small-100"
              href="/app/settings/customer_support"
              accessibilityLabel="Manage customer support settings and help resources"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Customer support</s-heading>
                  <s-paragraph color="subdued">
                    Support settings, help resources, and customer service
                    tools.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right" />
              </s-grid>
            </s-clickable>
          </s-box>
        </s-section>

        {/* === */}
        {/* Tools */}
        {/* === */}
        <s-section heading="Tools">
          <s-stack
            gap="none"
            border="base"
            borderRadius="base"
            overflow="hidden"
          >
            <s-box padding="small-100">
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Reset app settings</s-heading>
                  <s-paragraph color="subdued">
                    Reset all settings to their default values. This action
                    cannot be undone.
                  </s-paragraph>
                </s-box>
                <s-button tone="critical">Reset</s-button>
              </s-grid>
            </s-box>
            <s-box paddingInline="small-100">
              <s-divider />
            </s-box>

            <s-box padding="small-100">
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Export settings</s-heading>
                  <s-paragraph color="subdued">
                    Download a backup of all your current settings.
                  </s-paragraph>
                </s-box>
                <s-button>Export</s-button>
              </s-grid>
            </s-box>
          </s-stack>
      </s-section>
  
      {/* Footer help */}
      <s-stack alignItems="center" paddingBlock="large">
        <s-text color="subdued">
          Learn more about <s-link href="https://help.shopify.com" target="_blank">quality scoring best practices</s-link>.
        </s-text>
      </s-stack>
  </s-page>
</form>
```

##### html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>
    <title>Pattern</title>
  </head>
  <body>
    <!-- === -->
    <!-- Settings page pattern -->
    <!-- === -->
    <form data-save-bar onSubmit="" onReset="">
      <s-page heading="Settings" inlineSize="small">
        <!-- === -->
        <!-- Store Information -->
        <!-- === -->
        <s-section heading="Store Information">
          <s-text-field
            label="Store name"
            name="store-name"
            value="Puzzlify Store"
            placeholder="Enter store name"
          ></s-text-field>
          <s-text-field
            label="Business address"
            name="business-address"
            value="123 Main St, Anytown, USA"
            placeholder="Enter business address"
          ></s-text-field>
          <s-text-field
            label="Store phone"
            name="store-phone"
            value="+1 (555) 123-4567"
            placeholder="Enter phone number"
          ></s-text-field>
          <s-choice-list label="Primary currency" name="currency">
            <s-choice value="usd" selected>US Dollar ($)</s-choice>
            <s-choice value="cad">Canadian Dollar (CAD)</s-choice>
            <s-choice value="eur">Euro (€)</s-choice>
          </s-choice-list>
        </s-section>
        <!-- === -->
        <!-- Notifications -->
        <!-- === -->
        <s-section heading="Notifications">
          <s-select
            label="Notification frequency"
            name="notification-frequency"
          >
            <s-option value="immediately" selected>Immediately</s-option>
            <s-option value="hourly">Hourly digest</s-option>
            <s-option value="daily">Daily digest</s-option>
          </s-select>
          <s-choice-list
            label="Notification types"
            name="notifications-type"
            multiple
          >
            <s-choice value="new-order" selected
              >New order notifications</s-choice
            >
            <s-choice value="low-stock">Low stock alerts</s-choice>
            <s-choice value="customer-review"
              >Customer review notifications</s-choice
            >
            <s-choice value="shipping-updates">Shipping updates</s-choice>
          </s-choice-list>
        </s-section>
        <!-- === -->
        <!-- Connected accounts -->
        <!-- === -->
        <s-section heading="Connected accounts">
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
            <s-text>
              By clicking Connect, you agree to accept Sample App's terms and
              conditions. You'll pay a commission rate of 15% on sales made through
              Sample App.
            </s-text>
          </s-stack>
        </s-section>
        <!-- === -->
        <!-- Preferences -->
        <!-- === -->
        <s-section heading="Preferences">
          <s-box
            border="base"
            borderRadius="base"
          >
            <s-clickable
              padding="small-100"
              href="/app/settings/shipping"
              accessibilityLabel="Configure shipping methods, rates, and fulfillment options"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Shipping & fulfillment</s-heading>
                  <s-paragraph color="subdued">
                    Shipping methods, rates, zones, and fulfillment preferences.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right"></s-icon>
              </s-grid>
            </s-clickable>
            <s-box paddingInline="small-100">
              <s-divider></s-divider>
            </s-box>
            <s-clickable
              padding="small-100"
              href="/app/settings/products_catalog"
              accessibilityLabel="Configure product defaults, customer experience, and catalog settings"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Products & catalog</s-heading>
                  <s-paragraph color="subdued">
                    Product defaults, customer experience, and catalog display
                    options.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right"></s-icon>
              </s-grid>
            </s-clickable>
            <s-box paddingInline="small-100">
              <s-divider></s-divider>
            </s-box>
            <s-clickable
              padding="small-100"
              href="/app/settings/customer_support"
              accessibilityLabel="Manage customer support settings and help resources"
            >
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Customer support</s-heading>
                  <s-paragraph color="subdued">
                    Support settings, help resources, and customer service
                    tools.
                  </s-paragraph>
                </s-box>
                <s-icon type="chevron-right"></s-icon>
              </s-grid>
            </s-clickable>
          </s-box>
        </s-section>
        <!-- === -->
        <!-- Tools -->
        <!-- === -->
        <s-section heading="Tools">
          <s-stack
            gap="none"
            border="base"
            borderRadius="base"
            overflow="hidden"
          >
            <s-box padding="small-100">
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Reset app settings</s-heading>
                  <s-paragraph color="subdued">
                    Reset all settings to their default values. This action
                    cannot be undone.
                  </s-paragraph>
                </s-box>
                <s-button tone="critical">Reset</s-button>
              </s-grid>
            </s-box>
            <s-box paddingInline="small-100">
              <s-divider></s-divider>
            </s-box>
            <s-box padding="small-100">
              <s-grid
                gridTemplateColumns="1fr auto"
                alignItems="center"
                gap="base"
              >
                <s-box>
                  <s-heading>Export settings</s-heading>
                  <s-paragraph color="subdued">
                    Download a backup of all your current settings.
                  </s-paragraph>
                </s-box>
                <s-button>Export</s-button>
              </s-grid>
            </s-box>
          </s-stack>
        </s-section>
      
      <!-- Footer help -->
      <s-stack alignItems="center" paddingBlock="large">
        <s-text color="subdued">
          Learn more about <s-link href="https://help.shopify.com" target="_blank">quality scoring best practices</s-link>.
        </s-text>
      </s-stack>
  </s-page>
    </form>
  </body>
</html>
```

### Confirm reset with Modal API

Use the [Modal API](https://shopify.dev/docs/api/app-home/apis/user-interface-and-interactions/modal-api) to confirm destructive actions like resetting all settings to their default values.

##### jsx

```tsx
<s-grid justifyItems="center" alignItems="center" minBlockSize="200px">
  <s-box padding="small-100">
    <s-grid
      gridTemplateColumns="1fr auto"
      alignItems="center"
      gap="base"
    >
      <s-box>
        <s-heading>Reset app settings</s-heading>
        <s-paragraph color="subdued">
          Reset all settings to their default values. This action cannot be undone.
        </s-paragraph>
      </s-box>
      <s-button
        tone="critical"
        commandFor="reset-modal"
        command="--show"
      >
        Reset
      </s-button>
    </s-grid>
  </s-box>

  <s-modal id="reset-modal" heading="Reset all settings?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to reset all settings to their default values? This will clear all your customizations and cannot be undone.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          This will reset notification preferences, connected accounts, and all other configurations.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      onClick={() => {
        shopify.toast.show('Settings reset to defaults');
      }}
    >
      Reset settings
    </s-button>
    <s-button
      slot="secondary-actions"
      commandFor="reset-modal"
      command="--hide"
    >
      Cancel
    </s-button>
  </s-modal>
</s-grid>
```

##### html

```html
<s-grid justifyItems="center" alignItems="center" minBlockSize="200px">
  <s-box padding="small-100">
    <s-grid
      gridTemplateColumns="1fr auto"
      alignItems="center"
      gap="base"
    >
      <s-box>
        <s-heading>Reset app settings</s-heading>
        <s-paragraph color="subdued">
          Reset all settings to their default values. This action cannot be undone.
        </s-paragraph>
      </s-box>
      <s-button
        tone="critical"
        commandFor="reset-modal"
        command="--show"
      >Reset</s-button>
    </s-grid>
  </s-box>

  <s-modal id="reset-modal" heading="Reset all settings?">
    <s-stack direction="block" gap="base">
      <s-text>
        Are you sure you want to reset all settings to their default values? This will clear all your customizations and cannot be undone.
      </s-text>
      <s-banner tone="warning">
        <s-text>
          This will reset notification preferences, connected accounts, and all other configurations.
        </s-text>
      </s-banner>
    </s-stack>
    <s-button
      slot="primary-action"
      variant="primary"
      tone="critical"
      onClick="shopify.toast.show('Settings reset to defaults')"
    >Reset settings</s-button>
    <s-button
      slot="secondary-actions"
      commandFor="reset-modal"
      command="--hide"
    >Cancel</s-button>
  </s-modal>
</s-grid>
```

### Show save feedback with Toast API

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when settings are saved. Combine with the Save Bar API for a complete form experience.

##### jsx

```tsx
// @validate-ignore: Argument of type 'EventTarget | null' is not assignable to parameter of type 'HTMLFormElement | undefined', Type 'null' is not assignable to type 'HTMLFormElement | undefined', Argument of type 'FormData' is not assignable to parameter of type 'Iterable<readonly [PropertyKey, any]>', Argument of type 'FormData' is not assignable to parameter of type 'Iterable<readonly any[]>'
<form
  data-save-bar
  onSubmit={(event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formEntries = Object.fromEntries(formData);
    console.log("Form data", formEntries);
    shopify.toast.show('Settings saved successfully');
  }}
  onReset={(event) => {
    console.log("Handle discarded changes if necessary");
  }}
>
  <s-section heading="Notifications">
    <s-select
      label="Notification frequency"
      name="notification-frequency"
    >
      <s-option value="immediately" selected>Immediately</s-option>
      <s-option value="hourly">Hourly digest</s-option>
      <s-option value="daily">Daily digest</s-option>
    </s-select>
    <s-choice-list
      label="Notification types"
      name="notifications-type"
      multiple
    >
      <s-choice value="new-order" selected>New order notifications</s-choice>
      <s-choice value="low-stock">Low stock alerts</s-choice>
      <s-choice value="customer-review">Customer review notifications</s-choice>
    </s-choice-list>
  </s-section>
</form>
```

##### html

```html
<script>
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formEntries = Object.fromEntries(formData);
    console.log("Form data", formEntries);
    shopify.toast.show('Settings saved successfully');
  }
  function handleReset(event) {
    console.log("Handle discarded changes if necessary");
  }
</script>
<form
  data-save-bar
  onSubmit="handleSubmit(event)"
  onReset="handleReset(event)"
>
  <s-section heading="Notifications">
    <s-select
      label="Notification frequency"
      name="notification-frequency"
    >
      <s-option value="immediately" selected>Immediately</s-option>
      <s-option value="hourly">Hourly digest</s-option>
      <s-option value="daily">Daily digest</s-option>
    </s-select>
    <s-choice-list
      label="Notification types"
      name="notifications-type"
      multiple
    >
      <s-choice value="new-order" selected>New order notifications</s-choice>
      <s-choice value="low-stock">Low stock alerts</s-choice>
      <s-choice value="customer-review">Customer review notifications</s-choice>
    </s-choice-list>
  </s-section>
</form>
```

***


---

## Pattern: setup-guide.md

# Setup guide

New merchants need guidance to get started with your app. The setup guide composition provides an interactive checklist with visual progress tracking to walk them through essential onboarding or configuration tasks.

Use this composition on your homepage or a dedicated onboarding page. Mark tasks as complete when merchants finish them to reinforce progress. This composition follows proven design guidelines that help your app feel native to the Shopify admin. See [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) for more details on these guidelines for apps.

#### Use cases

* Guiding merchants through initial app setup
* Tracking completion of required configuration steps
* Showing progress through multi-step onboarding

***

## Examples

### Guide merchants through setup with expandable steps

New merchants need an interactive checklist to complete onboarding or setup tasks. This pattern guides merchants through setup with expandable steps and completion tracking. The [checkbox](https://shopify.dev/docs/api/app-home/web-components/forms/checkbox) tracks completion status. Each step includes a heading, description, illustration, and action button, with a progress indicator for overall completion.

##### jsx

```tsx
// @framework-globals: useState
const [expanded, setExpanded] = useState({
  guide: true,
  step1: true,
  step2: false,
  step3: false,
});

return (
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid
        gridTemplateColumns="1fr auto auto"
        gap="small-300"
        alignItems="center"
      >
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
         />
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          onClick={() => setExpanded({ ...expanded, guide: !expanded.guide })}
          icon={expanded.guide ? "chevron-up" : "chevron-down"}
         />
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">0 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box
      borderRadius="base"
      border="base"
      background="base"
      display={expanded.guide ? "auto" : "none"}
    >
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Upload an image for your puzzle" />
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            onClick={() => setExpanded({ ...expanded, step1: !expanded.step1 })}
            icon={expanded.step1 ? "chevron-up" : "chevron-down"}
           />
        </s-grid>
        <s-box
          padding="small"
          paddingBlockStart="none"
          display={expanded.step1 ? "auto" : "none"}
        >
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Start by uploading a high-quality image that will be used to
                  create your puzzle. For best results, use images that are at
                  least 1200x1200 pixels.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Upload image</s-button>
                  <s-button variant="tertiary" tone="neutral">
                    {" "}
                    Image requirements{" "}
                  </s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Customize checkout illustration"
                 />
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Choose a puzzle template" />
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            onClick={() => setExpanded({ ...expanded, step2: !expanded.step2 })}
            icon={expanded.step2 ? "chevron-up" : "chevron-down"}
           />
        </s-grid>
        <s-box
          padding="small"
          paddingBlockStart="none"
          display={expanded.step2 ? "auto" : "none"}
        >
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Choose from our library of puzzle templates including classic
                  jigsaw, hexagonal, and irregular shapes.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Browse templates</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Template selection illustration"
                 />
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Customize puzzle piece shapes" />
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            onClick={() => setExpanded({ ...expanded, step3: !expanded.step3 })}
            icon={expanded.step3 ? "chevron-up" : "chevron-down"}
           />
        </s-grid>
        <s-box
          padding="small"
          paddingBlockStart="none"
          display={expanded.step3 ? "auto" : "none"}
        >
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Fine-tune the shape and interlocking style of your puzzle
                  pieces for a unique experience.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Customize shapes</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Customization illustration"
                 />
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
)
```

##### html

```html
<script>
  function toggleGuide(button) {
    const stepsContainer = document.getElementById('setup-steps');
    const isExpanded = stepsContainer.style.display !== 'none';
    stepsContainer.style.display = isExpanded ? 'none' : 'block';
    button.setAttribute('icon', isExpanded ? 'chevron-down' : 'chevron-up');
  }
  function toggleStep(button, stepId) {
    const detailsContainer = document.getElementById(stepId);
    const isExpanded = detailsContainer.style.display !== 'none';
    detailsContainer.style.display = isExpanded ? 'none' : 'block';
    button.setAttribute('icon', isExpanded ? 'chevron-down' : 'chevron-up');
  }
</script>
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid gridTemplateColumns="1fr auto auto" gap="small-300" alignItems="center">
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
        ></s-button>
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          icon="chevron-up"
          onClick="toggleGuide(this)"
        ></s-button>
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">0 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box id="setup-steps" borderRadius="base" border="base" background="base">
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Upload an image for your puzzle"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            icon="chevron-up"
            onClick="toggleStep(this, 'step1-details')"
          ></s-button>
        </s-grid>
        <s-box id="step1-details" padding="small" paddingBlockStart="none">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
              <s-grid gap="small-200">
                <s-paragraph>
                  Start by uploading a high-quality image that will be used to create your
                  puzzle. For best results, use images that are at least 1200x1200 pixels.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Upload image</s-button>
                  <s-button variant="tertiary" tone="neutral">Image requirements</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Customize checkout illustration"
                ></s-image>
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Choose a puzzle template"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            icon="chevron-down"
            onClick="toggleStep(this, 'step2-details')"
          ></s-button>
        </s-grid>
        <s-box id="step2-details" padding="small" paddingBlockStart="none" style="display: none;">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
              <s-grid gap="small-200">
                <s-paragraph>
                  Choose from our library of puzzle templates including classic
                  jigsaw, hexagonal, and irregular shapes.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Browse templates</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Template selection illustration"
                ></s-image>
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Customize puzzle piece shapes"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            icon="chevron-down"
            onClick="toggleStep(this, 'step3-details')"
          ></s-button>
        </s-grid>
        <s-box id="step3-details" padding="small" paddingBlockStart="none" style="display: none;">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
              <s-grid gap="small-200">
                <s-paragraph>
                  Fine-tune the shape and interlocking style of your puzzle
                  pieces for a unique experience.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Customize shapes</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Customization illustration"
                ></s-image>
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
```

### Navigate to step actions

Use `href` attributes on step action buttons to navigate merchants to relevant pages for completing each step.

##### jsx

```tsx
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid
        gridTemplateColumns="1fr auto auto"
        gap="small-300"
        alignItems="center"
      >
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
        />
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          icon="chevron-up"
        />
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">0 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box borderRadius="base" border="base" background="base">
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Upload an image for your puzzle" />
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            icon="chevron-up"
          />
        </s-grid>
        <s-box padding="small" paddingBlockStart="none">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Start by uploading a high-quality image that will be used to
                  create your puzzle.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary" href="/app/upload">
                    Upload image
                  </s-button>
                  <s-button variant="tertiary" tone="neutral" href="/app/help/images">
                    Image requirements
                  </s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Upload illustration"
                />
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Choose a puzzle template" />
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            icon="chevron-down"
          />
        </s-grid>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Customize puzzle piece shapes" />
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            icon="chevron-down"
          />
        </s-grid>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
```

##### html

```html
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid
        gridTemplateColumns="1fr auto auto"
        gap="small-300"
        alignItems="center"
      >
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
        ></s-button>
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          icon="chevron-up"
        ></s-button>
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">0 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box borderRadius="base" border="base" background="base">
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Upload an image for your puzzle"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            icon="chevron-up"
          ></s-button>
        </s-grid>
        <s-box padding="small" paddingBlockStart="none">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Start by uploading a high-quality image that will be used to
                  create your puzzle.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary" href="/app/upload">Upload image</s-button>
                  <s-button variant="tertiary" tone="neutral" href="/app/help/images">Image requirements</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Upload illustration"
                ></s-image>
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Choose a puzzle template"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            icon="chevron-down"
          ></s-button>
        </s-grid>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Customize puzzle piece shapes"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            icon="chevron-down"
          ></s-button>
        </s-grid>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
```

### Show step completion with Toast

Use the [Toast API](https://shopify.dev/docs/api/app-home/apis/toast) to show feedback when merchants complete setup steps.

##### jsx

```tsx
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid
        gridTemplateColumns="1fr auto auto"
        gap="small-300"
        alignItems="center"
      >
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
        />
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          icon="chevron-up"
        />
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">1 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box borderRadius="base" border="base" background="base">
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox
            label="Upload an image for your puzzle"
            checked
            onChange={() => {
              shopify.toast.show('Step 1 completed!');
            }}
          />
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            icon="chevron-down"
          />
        </s-grid>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox
            label="Choose a puzzle template"
            onChange={() => {
              shopify.toast.show('Step 2 completed!');
            }}
          />
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            icon="chevron-up"
          />
        </s-grid>
        <s-box padding="small" paddingBlockStart="none">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Choose from our library of puzzle templates or create your own custom layout.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Browse templates</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Templates illustration"
                />
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider />
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox
            label="Customize puzzle piece shapes"
            onChange={() => {
              shopify.toast.show('Step 3 completed!');
            }}
          />
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            icon="chevron-down"
          />
        </s-grid>
      </s-box>
    </s-box>
  </s-grid>
</s-section>
```

##### html

```html
<s-section>
  <s-grid gap="base">
    <s-grid gap="small-200">
      <s-grid
        gridTemplateColumns="1fr auto auto"
        gap="small-300"
        alignItems="center"
      >
        <s-heading>Setup Guide</s-heading>
        <s-button
          accessibilityLabel="Dismiss Guide"
          variant="tertiary"
          tone="neutral"
          icon="x"
        ></s-button>
        <s-button
          accessibilityLabel="Toggle setup guide"
          variant="tertiary"
          tone="neutral"
          icon="chevron-up"
        ></s-button>
      </s-grid>
      <s-paragraph>
        Use this personalized guide to get your store ready for sales.
      </s-paragraph>
      <s-paragraph color="subdued">1 out of 3 steps completed</s-paragraph>
    </s-grid>
    <s-box borderRadius="base" border="base" background="base">
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Upload an image for your puzzle" checked></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 1 details"
            variant="tertiary"
            icon="chevron-down"
          ></s-button>
        </s-grid>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Choose a puzzle template"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 2 details"
            variant="tertiary"
            icon="chevron-up"
          ></s-button>
        </s-grid>
        <s-box padding="small" paddingBlockStart="none">
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="base"
              alignItems="center"
            >
              <s-grid gap="small-200">
                <s-paragraph>
                  Choose from our library of puzzle templates or create your own custom layout.
                </s-paragraph>
                <s-stack direction="inline" gap="small-200">
                  <s-button variant="primary">Browse templates</s-button>
                </s-stack>
              </s-grid>
              <s-box maxBlockSize="80px" maxInlineSize="80px">
                <s-image
                  src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                  alt="Templates illustration"
                ></s-image>
              </s-box>
            </s-grid>
          </s-box>
        </s-box>
      </s-box>
      <s-divider></s-divider>
      <s-box>
        <s-grid gridTemplateColumns="1fr auto" gap="base" padding="small">
          <s-checkbox label="Customize puzzle piece shapes"></s-checkbox>
          <s-button
            accessibilityLabel="Toggle step 3 details"
            variant="tertiary"
            icon="chevron-down"
          ></s-button>
        </s-grid>
      </s-box>
    </s-box>
  </s-grid>
</s-section>

<!-- 
Step completion handlers:
shopify.toast.show('Step 1 completed!');
shopify.toast.show('Step 2 completed!');
shopify.toast.show('Step 3 completed!');
-->
```

***


---

## Reference: accessibility.md

# Accessibility best practices for Shopify themes

When you create a theme, make design choices that help keep content accessible. An accessible theme is designed so that it can be used by everyone, including people who rely on [assistive technology](https://www.w3.org/WAI/perspective-videos/). Accessibility for your theme is essential to providing an inclusive experience for merchants and customers.

The accessibility best practices for Shopify themes were created with the [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG21/) in mind.

**Note:**

There are many factors to consider when creating an accessible theme. Following only the best practices on this page doesn't guarantee that your theme is completely accessible.

***

## Accessibility testing

You can test the accessibility of your theme by using tools such as:

* [Accessibility Insights for Web](https://accessibilityinsights.io/en/)

* [Lighthouse](https://developers.google.com/web/tools/lighthouse)

* [WAVE](https://wave.webaim.org/).

  If you use a continuous integration (CI) process for your themes during development, then you can add a CI check to make sure that changes to your theme code don't have a significant negative impact on your accessibility score. You can do so using [the Shopify Lighthouse CI GitHub action](https://shopify.dev/docs/storefronts/themes/tools/lighthouse-ci), a Shopify-developed GitHub action that uploads your theme code to a benchmark shop and then measures and calculates your theme accessibility.

***

## Accessibility principles

When creating your theme, focus on the main principles of the WCAG 2.0 Guidelines:

* **Perceivable**: Information and UI components must be presentable to users in ways that they can perceive.

* **Operable**: UI components and navigation must be operable.

* **Understandable**: Information and the operation of the UI must be understandable.

* **Robust**: Content must be clear enough that it can be interpreted reliably by a wide variety of user agents, including assistive technologies.

  The following sections provide a list of accessibility best practices for how merchants and customers interact with your theme.

***

## Keyboard and gesture controls

Merchants and customers who have visual or motor impairments might use a keyboard to navigate and complete tasks online. These users rely on a visual indicator to communicate where their keyboard's focus is on a web page. Your theme must allow for all links, buttons, dropdown navigation, and form controls to be controlled using a keyboard.

### Keyboard support

* The focus indicator is visible and consistent on active elements. When navigating with either the mouse or the keyboard, the focus indicator is apparent on active elements.
* The keyboard focus order must match the DOM order. Focus should move from top to bottom and left to right.
* The focus style is visible on the desktop when using a keyboard.
* Your theme doesn't rely on a mouse hover action to be visible or accessible.
* The `Tab` key and `Shift` + `Tab` keys can be used to navigate your theme.
* No sudden changes of context when a part of your theme receives focus. For example, when navigating with a keyboard, focus must not switch to something else when a control receives focus.

### Gesture support

* Zooming gestures, for example pinch to zoom, are always available.
* Any functionality that requires several fingers or complex gestures, for example navigating 3D models, should be available with a single tap or click.

***

## Page structure

Your theme must be built using valid HTML. You can validate the generated HTML using the [W3 HTML checker](https://validator.w3.org/nu/#textarea). The following sections provides best practices for specific elements of the page structure

### Global

* The page `lang` attribute is set on the `html` element to help screen readers pronounce content in the correct accent and dialect.
* The viewport zoom is enabled. Your theme shouldn't use the `maximum-scale` and `user-scalable=”no”` attributes.
* Skip link is available and visible when focused to provide quick access to page content by skipping past common content such as headers. Your themes should include `tabindex="-1"` on the container for the main content to receive focus.
* The content flow is linear. Your themes uses no `tabindex` attributes values other than `0` or `-1` and no `autofocus` attribute. Positive `tabindex` values in use and autofocus take the power away from the user by forcing a specific focus order. Let the user discover page content organically.

### Headings

* The HTML heading elements use heading markup. Your theme uses heading tags (`h1` to `h6`) to communicate the organization of the content on the page.
* The heading tags are used in sequence. Your theme shouldn't use headings for design but rather to set the logical order of content on the page.
* The `h1` element is used to identify the main topic of a page.

### Navigation

* The navigation areas are wrapped with the `nav` HTML element.
* `aria-current` is used to communicate the current page when traversing links.
* `role=”menu”` or `role=”menuitem”` aren't used for navigation.

### Drop-down menu navigation

* `aria-expanded` is used to communicate the state of collapsible navigation.
* `aria-controls` is used to convey to assistive technology that there's a visually-hidden container that the drop-down menu controls.
* `aria-current` is used to communicate the current location or page when traversing navigation items.
* `Enter` and `Space` keys are supported to open the drop-down menu. Your theme must keep focus on the launcher control. The `Tab` key moves focus to the first item in the drop-down menu.
* The `Esc` key is supported to collapse the drop-down menu and return focus to the launcher control.

### Product information

* Product images include descriptive [alt text](https://ux.shopify.com/considerations-when-writing-alt-text-a9c1985a8204).
* Sale and regular prices are marked differently, both visually and by using markup for screen readers. Your theme must use visually-hidden text to help discern the regular price from the sales price.
* If your theme dynamically changes a product price and availability when different variants are selected, then the changes must also be communicated to screen readers.
* `aria-live` is used to communicate dynamic changes in the UI.

### Controls

* The `a` element is used for links. Your theme should use links for navigation, loading a new page, or shifting keyboard focus from one element to another.
* The `button` element is used for on-screen actions such as launching a modal window and sorting a data table.
* The destination of your link must be clear from the text alone.
* Links that open a new window include a warning. Your theme should include a visual icon with alternative text to help screen reader and sighted, keyboard-only users understand that clicking the link opens a new window.

### Tables

* The `table` element is used for tables data.
* The `caption` element is used to help assistive technology identify that a table is being read.
* The `th` element is used for headers with `scope` attributes.
* The `scope="col"` element is used for column headers, and `scope="row"` for row headers.

### Forms

* All form fields include a label. Fields can use `aria-label`, the `.visuallyhidden` element, floating labels, or a visible label to label forms. Form inputs and controls have names that clearly state their purpose.
* Form inputs have labels with `for` attributes, including form labels in the theme settings.
* Required inputs have the `required` attribute.
* Fields use the `autocomplete` attribute. Auto-complete helps people fill in form fields by using the data stored in their browser.

#### Form errors

* Focus is placed on the feedback message. Any errors returned as a result of completing or submitting a form are communicated to screen readers where possible and as soon as possible.
* Error messages are clear and descriptive.
* The `aria-describedby` attribute is applied to `input` elements which reference the error text container.
* Notifications, error messages, success messages are announced aloud. Critical information is announced by screen readers using `aria-live`.

***

## Media

Media can be distracting, disruptive, or unexpected. All the media in your theme should adhere to the following best practices:

* Media doesn't autoplay.
* Media controls are marked up using native HTML elements. Make sure your theme has a toggle state for buttons and range input for sliders.
* Media can be paused using the `Space` key.

### Images and icons

* All `img` elements must have an `alt` attribute. Without an `alt` attribute, screen readers announce the name and path of the image file.
* Product or content images feature `alt` text which describes the image for screen reader users.
* Decorative images use empty values for `alt` attributes. Use `<img src="/content/assets/images/…" alt="" />` to hide images and icons from screen readers.

### Video

* Closed captions are available.
* Descriptive audio is available.
* If an auto-playing video is required, including videos in slideshows, the sound is muted.
* Videos with audio aren't visually obstructed.
* The `Space` key can be used to pause and play the video.

### Audio

* Transcripts are available.
* Auto-playing audio can be paused.

***

## Color and contrast

When you add colors to your theme, make sure that all of your text is accessible to merchants and customers who are colorblind or have other visual impairments. These merchants and customers rely on adequate color contrast to visually differentiate one thing from another.

You can use an [online contrast ratio tool](https://contrast-ratio.com/) to check the contrast of the different parts of your store. The content in your theme should adhere to the following best practices:

* Text that is less than 24 pixels (regular) or 18.5 pixels (bold) has a contrast ratio of 4.5:1 against its background.
* Text that is 24 pixels (regular), or 18.5 pixels (bold) and larger, has a contrast ratio of 3.0:1 against its background.
* Icons have a contrast ratio of 3.0:1 against their background.
* Input element borders have a contrast ratio of 3.0:1 against their background.
* Color isn't the only indicator used to convey information.

***

## Dynamic components

Dynamic components such as slideshows, predictive search, modal windows, and tabs can be complex and difficult to navigate. Use elements that can be interpreted by screen readers, provide context, and include keyboard functionality.

### Drawers and modals

* When a drawer or modal is opened, focus is moved to the element that labels the drawer or modal.
* Navigating with the keyboard stays within the open drawer or modal.
* The `Esc` key is supported to close drawers and modals, and returns keyboard focus to the launcher element.
* The role used to identify modals is `dialog`.

### Slideshows

* Content that plays automatically in a slideshow can be paused or stopped.
* Content in a slideshow can be accessed through next and previous buttons.

***

## Touch screen and mobile devices

The main consideration for touch screens and mobile devices is to make sure that the merchant or customer can easily change the orientation and tap the target to navigate the content.

Touch targets on primary controls and links need to be at least 44 by 44 pixels. Primary touch targets include controls and links such as:

* Main menu links (regardless if first or third level)
* Submit buttons for any forms, such as contact forms, comment forms, search, and add to cart,
* Menu buttons for carts and for hamburger menus
* Close buttons for modals
* Product page variants and options, such as color, size, and quantity.

***


---

## Reference: required-layout-theme-object.md

# Required​Layout​Theme​Object

Makes sure that the [theme.liquid layout file](https://shopify.dev/docs/storefronts/themes/architecture/layouts) contains the required `{{ content_for_header }}` and `{{ content_for_layout }}` objects.

***

## Options

The following example contains the default configuration for this check:

```yaml
RequiredLayoutThemeObject:
  enabled: true
  severity: error
```

| Parameter | Description |
| - | - |
| `enabled` | Whether this check is enabled. |
| `severity` | The [severity](https://shopify.dev/themes/tools/theme-check/configuration#check-severity) of the check. |

***

## Auto-correction

Theme Check can correct this error using the `--auto-correct` flag. When the flag is specified, Theme Check automatically adds any missing tags to `theme.liquid`. The `{{ content_for_header }}` object is added before the closing `</head>` tag, and the `{{ content_for_layout }}` object is added before the closing `</body>` tag.

***

## Disabling this check

This check is safe to [disable](https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration).

***


---

## Decision Trees

### "Which action component should I use?"

```
Need to trigger an action?
â”œâ”€â”€ Standard button action â†’ s-button
â”œâ”€â”€ Group of related actions â†’ s-button-group
â”œâ”€â”€ Text navigation within content â†’ s-link
â”œâ”€â”€ Make arbitrary content clickable â†’ s-clickable
â”œâ”€â”€ Interactive removable label â†’ s-clickable-chip
â””â”€â”€ Dropdown list of actions â†’ s-menu
```

### "Which form input should I use?"

```
What type of data?
â”œâ”€â”€ Text (single line) â†’ s-text-field
â”œâ”€â”€ Text (multi-line) â†’ s-text-area
â”œâ”€â”€ Email address â†’ s-email-field
â”œâ”€â”€ URL â†’ s-url-field
â”œâ”€â”€ Password â†’ s-password-field
â”œâ”€â”€ Number â†’ s-number-field
â”œâ”€â”€ Money/currency â†’ s-money-field
â”œâ”€â”€ Search query â†’ s-search-field
â”œâ”€â”€ Date â†’ s-date-field or s-date-picker
â”œâ”€â”€ Color â†’ s-color-field or s-color-picker
â”œâ”€â”€ File upload â†’ s-drop-zone
â”œâ”€â”€ One from a list (dropdown) â†’ s-select
â”œâ”€â”€ One from a few options (radio) â†’ s-choice-list (without multiple)
â”œâ”€â”€ Multiple from a few options â†’ s-choice-list multiple
â”œâ”€â”€ Boolean on/off (persistent) â†’ s-switch
â””â”€â”€ Boolean on/off (in forms) â†’ s-checkbox
```

### "Which layout component should I use?"

```
What layout do I need?
â”œâ”€â”€ Page-level structure â†’ s-page
â”œâ”€â”€ Group related content â†’ s-section
â”œâ”€â”€ Multi-column grid â†’ s-grid
â”œâ”€â”€ Linear stack (row/column) â†’ s-stack
â”œâ”€â”€ Spacing/decoration wrapper â†’ s-box
â”œâ”€â”€ Visual separator â†’ s-divider
â”œâ”€â”€ Data in rows/columns â†’ s-table
â”œâ”€â”€ Container query context â†’ s-query-container
â”œâ”€â”€ Bulleted list â†’ s-unordered-list
â””â”€â”€ Numbered list â†’ s-ordered-list
```

### "Which feedback/status component should I use?"

```
What are you communicating?
â”œâ”€â”€ Inline status label â†’ s-badge
â”œâ”€â”€ Important page-level message â†’ s-banner
â”œâ”€â”€ Loading state â†’ s-spinner
â”œâ”€â”€ Static category label â†’ s-chip
â”œâ”€â”€ Hover/focus help text â†’ s-tooltip
â””â”€â”€ Inline toned text â†’ s-text (with tone prop)
```

### "Which media component should I use?"

```
What are you displaying?
â”œâ”€â”€ User/person profile â†’ s-avatar
â”œâ”€â”€ Small product preview â†’ s-thumbnail
â”œâ”€â”€ Full/responsive image â†’ s-image
â””â”€â”€ Symbolic icon â†’ s-icon
```

### "Which overlay should I use?"

```
What interaction?
â”œâ”€â”€ Focused task/confirmation â†’ s-modal
â””â”€â”€ Contextual menu/options â†’ s-popover
```

### "Which page template should I use?"

```
What page type?
â”œâ”€â”€ App landing/dashboard â†’ Homepage pattern
â”œâ”€â”€ Resource list/management â†’ Index pattern
â”œâ”€â”€ Single resource edit/view â†’ Details pattern
â””â”€â”€ App configuration â†’ Settings pattern
```

---

## AI Usage Guide

### Generating a New Page

1. Start with `<s-page heading="Page Title">`
2. Add page actions in appropriate slots
3. Add breadcrumb if not top-level
4. Structure content in `<s-section>` blocks
5. Use `<s-grid>` for multi-column layouts
6. Add footer help at the bottom
7. Wrap in `<form data-save-bar>` if page has editable fields

### Generating a Form

1. Wrap in `<form data-save-bar>` for save/discard behavior
2. Group fields in `<s-section heading="Group">` blocks
3. Use `<s-grid gap="base">` inside sections for field spacing
4. Choose appropriate field type for each input
5. Always include `label` and `name` props
6. Add `details` prop for help text, `error` for validation errors
7. Use `labelAccessibilityVisibility="exclusive"` only for search fields

### Generating a Data Table

1. Use `<s-section padding="none">` as container
2. Add `<s-table>` with optional `paginate` prop
3. Add `slot="filters"` grid for search/sort controls
4. Define headers with `<s-table-header-row>` â†’ `<s-table-header>`
5. Use `listSlot="primary"` on the main column, `listSlot="secondary"` on the last
6. Use `format="numeric"` for number columns
7. Add `clickDelegate` on rows for checkbox selection

### Generating a Modal

1. Add `<s-modal id="unique-id" heading="Title">` to the page
2. Add content as children
3. Add `<s-button slot="primary-action">` for main action
4. Add `<s-button slot="secondary-actions" commandFor="unique-id" command="--hide">Cancel</s-button>`
5. Add trigger: `<s-button commandFor="unique-id" command="--show">Open</s-button>`

### Handling Destructive Actions

1. Always confirm with a Modal
2. Use `tone="critical"` on both trigger button and confirm button
3. Include a `<s-banner tone="warning">` in modal body explaining consequences
4. Provide clear cancel option

### Showing Feedback

```javascript
// Success
shopify.toast.show('Settings saved successfully');

// Error
shopify.toast.show('Failed to save', { isError: true });
```

---

## Anti-Patterns

### DO NOT:

1. **Don't use `<div>` or `<span>` for layout** â€” Use `s-box`, `s-stack`, `s-grid` instead.
2. **Don't add custom CSS classes** â€” Use component properties for all styling.
3. **Don't use Bootstrap, Material, or Tailwind** â€” Only Polaris components.
4. **Don't invent props** â€” Only use documented properties.
5. **Don't nest `s-page` inside `s-page`** â€” Only one page component per route.
6. **Don't use multiple primary buttons** â€” One `variant="primary"` per view.
7. **Don't hide essential info in tooltips** â€” Tooltips don't work on mobile.
8. **Don't use banners for non-important info** â€” Use sparingly, one at a time.
9. **Don't skip heading levels** â€” Let `s-section` nesting handle h2â†’h3â†’h4.
10. **Don't use `s-badge` for interactive elements** â€” Badges are read-only.
11. **Don't put interactive elements in tooltips** â€” They dismiss on mouse-out.
12. **Don't use `s-text` for block content** â€” Use `s-paragraph` for multi-sentence blocks.
13. **Don't forget `accessibilityLabel` on icon-only buttons** â€” Required for screen readers.
14. **Don't forget `alt` on images** â€” Every `s-image` and `s-thumbnail` needs alt text.
15. **Don't auto-play media** â€” Always provide user controls.

### DO:

1. **Use `data-save-bar` on forms** that need save/discard behavior.
2. **Use `commandFor`/`command`** for modal and popover triggers.
3. **Use `interestFor`** to connect tooltips to their triggers.
4. **Use responsive `gridTemplateColumns`** with container queries.
5. **Use `s-section heading="..."` to group content** and manage heading levels.
6. **Include footer help** at the bottom of every page.
7. **Confirm destructive actions** with modals.
8. **Show transient feedback** with the Toast API.
9. **Use empty states** when collections have no items.
10. **Dismiss promotional content** and remember dismissal state.

---

## Cross References

### Component Relationships

| If you need... | Use this | Not this |
|---------------|----------|----------|
| Page-level message | `s-banner` | `s-badge` |
| Inline status | `s-badge` | `s-banner` |
| Static label | `s-chip` | `s-clickable-chip` |
| Interactive label | `s-clickable-chip` | `s-chip` |
| Block text | `s-paragraph` | `s-text` |
| Inline text | `s-text` | `s-paragraph` |
| User profile image | `s-avatar` | `s-thumbnail` |
| Product preview | `s-thumbnail` | `s-avatar` |
| Full image | `s-image` | `s-thumbnail` |
| Page title | `s-page heading` | `s-heading` alone |
| Section title | `s-heading` (in `s-section`) | `<h2>` tag |
| Toggle setting | `s-switch` | `s-checkbox` |
| Form agreement | `s-checkbox` | `s-switch` |
| Single dropdown | `s-select` | `s-choice-list` |
| Radio options | `s-choice-list` | `s-select` |
| Focused dialog | `s-modal` | `s-popover` |
| Context menu | `s-popover` | `s-modal` |
| Navigation text | `s-link` | `s-button` |
| Action trigger | `s-button` | `s-link` |
| Clickable area | `s-clickable` | `s-button` |

### Slot Reference

| Component | Available Slots |
|-----------|----------------|
| `s-page` | children, primary-action, secondary-actions, breadcrumb-actions, aside |
| `s-modal` | children, primary-action, secondary-actions |
| `s-button-group` | children, primary-action, secondary-actions |
| `s-banner` | children, secondary-actions |
| `s-table` | filters (via `s-grid slot="filters"`) |
| `s-chip` | children, graphic |
| `s-clickable-chip` | children, graphic |
| `s-text-field` | accessory |

### Event Naming Conventions

| Pattern | Components |
|---------|-----------|
| `change` / `input` | All form components |
| `blur` / `focus` | All form components, button |
| `click` | Button, clickable-chip |
| `afterhide` / `aftershow` | Modal, popover, banner |
| `hide` / `show` | Modal, popover |
| `dismiss` | Banner |
| `load` / `error` | Avatar, image, thumbnail |
| `remove` | Clickable-chip |

---

## Accessibility Reference

### Key WCAG Requirements for Polaris Apps

1. **Perceivable**
   - All images have alt text
   - Color is not the only means of conveying information
   - Text has minimum 4.5:1 contrast ratio (3:1 for large text)
   - Icons have 3:1 contrast against background

2. **Operable**
   - All functionality available via keyboard
   - Focus indicators visible on all interactive elements
   - No keyboard traps (modals manage focus correctly)
   - Touch targets at least 44Ã—44px

3. **Understandable**
   - Form inputs have clear labels
   - Error messages are descriptive
   - Navigation is consistent
   - Language is specified via `lang` attribute

4. **Robust**
   - Valid HTML structure
   - Proper heading hierarchy (automatic with `s-section`/`s-heading`)
   - ARIA attributes used correctly
   - Works with assistive technologies

### Polaris Accessibility Props

| Prop | Purpose | Used On |
|------|---------|---------|
| `accessibilityLabel` | Screen reader text | Buttons, icons, sections |
| `accessibilityRole` | ARIA role | Box, heading |
| `accessibilityVisibility` | Show/hide from assistive tech | Heading, paragraph, text |
| `labelAccessibilityVisibility` | Label visibility mode | Form fields |
| `alt` | Image description | Avatar, image, thumbnail |

---

## Final Validation

### Completeness Checklist

- [x] All 49 components documented with tag, properties, events, slots, examples
- [x] 7 component categories defined (Actions, Feedback, Forms, Layout, Overlays, Media, Typography)
- [x] Page patterns: Homepage, Details, Settings, Index
- [x] Composition patterns: Empty State, Callout Card, Metrics Card, Account Connection, App Card, Media Card, Setup Guide, Footer Help, Interstitial Nav, Resource List, Index Table
- [x] Global design principles defined
- [x] Global accessibility rules documented
- [x] Global layout rules documented
- [x] Global composition rules documented
- [x] Design tokens (spacing, colors, sizes, borders) documented
- [x] Decision trees for component selection
- [x] AI usage guide with step-by-step workflows
- [x] Anti-patterns clearly listed
- [x] Cross-reference tables for component relationships
- [x] Slot reference table
- [x] Event naming conventions
- [x] Accessibility reference with WCAG principles

### API Coverage Verification

- All component tags follow `s-{name}` pattern âœ“
- No invented properties or events âœ“
- All examples use only documented APIs âœ“
- Patterns use only documented components âœ“
- Accessibility attributes preserved from source docs âœ“
- All official examples from documentation included âœ“

---

*End of Shopify Polaris Master Context Pack*
