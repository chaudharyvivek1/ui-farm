/* ------------------------------------------------------------------
 * UI Farm — the component registry.
 *
 * GENERATED FILE. Each component's entry lives in
 * registry/components/<slug>.json; edit that file, then run
 * `npm run registry` to rebuild this module.
 *
 * The registry is the single source the sidebar, the index page, the docs
 * page, the Studio and the static site read from.
 * ------------------------------------------------------------------ */

export type Category =
  | 'Foundation'
  | 'Layout'
  | 'Forms'
  | 'Feedback'
  | 'Navigation'
  | 'Data'
  | 'Media'
  | 'Chat'
  | 'Marketing';

/** 'new' marks a component added by the 63-component plan. */
export type ComponentStatus = 'existing' | 'new';

export type PropRow = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type ComponentMeta = {
  slug: string;
  name: string;
  category: Category;
  /** One line, shown in the index and the sidebar. */
  summary: string;
  /** Short paragraph on the component page. */
  overview: string;
  /** Bullet list: when this component is the right choice. */
  whenToUse: string[];
  /** Set when the component needs 'use client' in the App Router. */
  client?: boolean;
  /** Angular file name inside registry/angular. */
  angularFile: string;
  /** Exported names to import. */
  exports: string[];
  props: PropRow[];
  accessibility: string[];
  notes?: string[];
  /** Where the component came from: the original 26, or the 63-component plan. */
  status?: ComponentStatus;
  /** Version the component first shipped in. */
  since?: string;
  /** TypeScript type of the collection a component renders, shown on its docs page. */
  dataShape?: string;
  /** Named prop bundles the Studio offers as one click. */
  presets?: Record<string, Record<string, unknown>>;
  /** Example children the Studio and the usage snippet show, when the component takes children. */
  childrenLabel?: string;
};

export const components: ComponentMeta[] = [
  {
    "slug": "button",
    "name": "Button",
    "category": "Foundation",
    "status": "existing",
    "summary": "Six variants, three sizes, a loading state and a link-safe class helper.",
    "overview": "The primary action element. Every variant is built from the design tokens, so it follows the theme without extra work. Use `buttonStyles()` when the action is a link and you want the same look on an <a> or Next.js <Link>.",
    "whenToUse": [
      "One primary action per view; everything else is outline or ghost.",
      "Form submits, dialog confirmations and navigation that must look like a button."
    ],
    "angularFile": "button.component.ts",
    "exports": [
      "Button",
      "buttonStyles"
    ],
    "props": [
      {
        "name": "variant",
        "type": "'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger'",
        "defaultValue": "'primary'",
        "description": "Visual style."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Padding and text size."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows a spinner and blocks clicks."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Native disabled state, dimmed to 50%."
      },
      {
        "name": "...props",
        "type": "ButtonHTMLAttributes",
        "description": "Everything else goes to the underlying <button> — onClick, type, aria-*."
      }
    ],
    "accessibility": [
      "Renders a real <button>, so Enter and Space work by default.",
      "focus-visible ring is 2px with an offset, visible on both themes.",
      "aria-busy is set while loading; the spinner is aria-hidden so it is not announced."
    ],
    "childrenLabel": "Save changes",
    "presets": {
      "primary": {
        "variant": "primary",
        "size": "md",
        "radius": "full"
      },
      "danger": {
        "variant": "danger",
        "size": "md",
        "radius": "full",
        "tone": "danger"
      },
      "ghost-sm": {
        "variant": "ghost",
        "size": "sm",
        "radius": "md"
      }
    }
  },
  {
    "slug": "badge",
    "name": "Badge",
    "category": "Foundation",
    "status": "existing",
    "summary": "Small status label with seven variants, a tone override and an optional dot.",
    "overview": "Use a badge for state that belongs to an item — plan, status, category, count. It is not a button and should never be the only way to see important information. Size, corner rounding and tone travel in CSS variables, so one class string covers every combination; a `tone` replaces the colour family the variant implies.",
    "whenToUse": [
      "Status next to a heading: \"Active\", \"Draft\", \"Paid\".",
      "Category or plan labels on cards and table rows."
    ],
    "angularFile": "badge.component.ts",
    "exports": [
      "Badge"
    ],
    "props": [
      {
        "name": "variant",
        "type": "'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline'",
        "defaultValue": "'default'",
        "description": "Tone of the badge."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control height and text size."
      },
      {
        "name": "radius",
        "type": "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number",
        "defaultValue": "'full'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "tone",
        "type": "'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning'",
        "description": "Colour family; overrides the one the variant implies."
      },
      {
        "name": "dot",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders a small dot before the label, in the current colour."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLSpanElement>",
        "description": "Everything else goes to the root <span> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Text carries the meaning; colour is decorative reinforcement only.",
      "Do not rely on the dot alone — pair it with a word."
    ],
    "childrenLabel": "Active",
    "presets": {
      "success": {
        "variant": "success",
        "size": "md",
        "radius": "full",
        "dot": true
      },
      "outline": {
        "variant": "outline",
        "size": "md",
        "radius": "full",
        "dot": false
      }
    }
  },
  {
    "slug": "card",
    "name": "Card",
    "category": "Foundation",
    "status": "existing",
    "summary": "Surface with header, title, description, content and footer parts.",
    "overview": "The container used across the site for features, pricing and project tiles. `interactive` adds the hover lift for cards that link somewhere; leave it off for static content so the page does not suggest a click that does nothing.",
    "whenToUse": [
      "Grouping related content that can be scanned as one unit.",
      "Grids of features, plans, products or projects."
    ],
    "angularFile": "card.component.ts",
    "exports": [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardContent",
      "CardFooter"
    ],
    "props": [
      {
        "name": "interactive",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Hover lift and border highlight."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Passed to the outer div."
      }
    ],
    "accessibility": [
      "Card is a plain div — keep the heading inside it a real heading (h2/h3) to preserve the outline.",
      "If the whole card is a link, wrap the title in the anchor rather than making the div clickable."
    ],
    "presets": {
      "featured": {
        "radius": "lg",
        "padding": "lg",
        "elevation": "md",
        "tone": "surface"
      },
      "compact": {
        "radius": "md",
        "padding": "sm",
        "elevation": "none",
        "tone": "surface-muted"
      }
    }
  },
  {
    "slug": "avatar",
    "name": "Avatar",
    "category": "Foundation",
    "status": "existing",
    "summary": "Image with an initials fallback, an optional status dot and three sizes.",
    "overview": "Falls back to initials when no image is set or the image fails to load, so a broken URL never leaves a hole in the layout. Box size, text size and the status dot move together through the size prop, and the fallback colour comes from a tone token (or `fallbackTone`). A new `src` gets a fresh chance to load.",
    "whenToUse": [
      "Account menus, comments, assignee columns, team lists.",
      "Anything where a person is identified repeatedly."
    ],
    "client": true,
    "angularFile": "avatar.component.ts",
    "exports": [
      "Avatar"
    ],
    "props": [
      {
        "name": "src",
        "type": "string",
        "description": "Image URL. Falls back to initials when empty or on error."
      },
      {
        "name": "alt",
        "type": "string",
        "description": "Alt text. Defaults to the name."
      },
      {
        "name": "name",
        "type": "string",
        "defaultValue": "''",
        "description": "Used for the initials fallback when the image is missing or fails."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control height and text size: 32, 40 or 56 px."
      },
      {
        "name": "tone",
        "type": "'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning'",
        "description": "Colour of the initials fallback. Defaults to 'primary'."
      },
      {
        "name": "fallbackTone",
        "type": "'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning'",
        "description": "Explicit fallback colour; wins over `tone`."
      },
      {
        "name": "status",
        "type": "'online' | 'away' | 'offline'",
        "description": "Shows a status ring around the avatar."
      },
      {
        "name": "fallback",
        "type": "React.ReactNode",
        "description": "Replaces the initials when the image is missing or fails."
      },
      {
        "name": "onImageError",
        "type": "() => void",
        "description": "Called once when the image fails to load, before the fallback shows."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLSpanElement>",
        "description": "Everything else goes to the root <span> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "The image gets an alt attribute from `alt` or `name`.",
      "The initials are hidden from screen readers when a name is provided, so the name is not read twice.",
      "The status dot carries an aria-label — do not use it as the only status indicator."
    ]
  },
  {
    "slug": "separator",
    "name": "Separator",
    "category": "Foundation",
    "status": "existing",
    "summary": "Horizontal or vertical rule with adjustable spacing and an optional label.",
    "overview": "A hairline in the border colour. The labelled form is for splitting two groups of actions or two sign-in options (\"or\"), and `labelAlign` decides whether the text sits in the centre or at one end. `spacing` sets the gap around the rule through the `--sep-gap` CSS variable.",
    "whenToUse": [
      "Between groups of fields in a long form.",
      "Between \"continue with email\" and OAuth buttons."
    ],
    "angularFile": "separator.component.ts",
    "exports": [
      "Separator",
      "SeparatorLabelAlign"
    ],
    "props": [
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "defaultValue": "'horizontal'",
        "description": "Direction of the rule."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Optional label, e.g. \"or\". Only used for horizontal separators."
      },
      {
        "name": "spacing",
        "type": "'none' | 'xs' | 'sm' | 'md' | 'lg' | number",
        "defaultValue": "'none'",
        "description": "Space around the rule: a token name or a number of pixels."
      },
      {
        "name": "labelAlign",
        "type": "'start' | 'center' | 'end'",
        "defaultValue": "'center'",
        "description": "Where the label sits when the rule is horizontal."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Renders role=\"separator\" with the matching aria-orientation.",
      "The rule is decorative to a screen reader when a label is present; the label text carries the meaning."
    ]
  },
  {
    "slug": "sidebar",
    "name": "Sidebar",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Vertical navigation rail with groups, badges, an active trail, nested items and a 64 px collapse mode.",
    "overview": "The shell of every dashboard. The sidebar owns the navigation tree, the active state and the optional collapse, and nothing else: it does not fetch and it does not route — it calls `onNavigate(item)` and lets the page decide. Width, item height, radius, surface tone, padding and shadow are all props, bridged through `--sb-*` variables, so the same file serves a 280 px admin rail and a 64 px icon rail. Pass `items` for a flat tree or `groups` for labelled sections; `groups` wins when both are given.",
    "whenToUse": [
      "A product with six or more destinations that persist across pages.",
      "Admin dashboards, settings areas and documentation sites.",
      "When the navigation must stay visible while the content scrolls.",
      "Not for three or four destinations — use a Navbar instead."
    ],
    "client": true,
    "angularFile": "sidebar.component.ts",
    "exports": [
      "Sidebar",
      "SidebarItem",
      "SidebarGroup"
    ],
    "props": [
      {
        "name": "items",
        "type": "SidebarItem[]",
        "defaultValue": "[]",
        "description": "The navigation tree. Shape below."
      },
      {
        "name": "groups",
        "type": "SidebarGroup[]",
        "defaultValue": "[]",
        "description": "Grouped navigation with optional section labels. Wins over `items` when both are given."
      },
      {
        "name": "width",
        "type": "number | string",
        "defaultValue": "280",
        "description": "Rail width. A number is pixels. Collapsed mode overrides it with 64 px."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Item height and text size: 32, 40, 48 px."
      },
      {
        "name": "radius",
        "type": "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding of the rail: a token name or a number of pixels."
      },
      {
        "name": "tone",
        "type": "'surface' | 'surface-muted' | 'background'",
        "defaultValue": "'surface'",
        "description": "Rail background, from the token set."
      },
      {
        "name": "elevation",
        "type": "'none' | 'sm' | 'md' | 'lg'",
        "defaultValue": "'sm'",
        "description": "Shadow depth."
      },
      {
        "name": "padding",
        "type": "'none' | 'sm' | 'md' | 'lg' | 'xl' | number",
        "defaultValue": "'sm'",
        "description": "Inner spacing of the rail: a token name or a number of pixels."
      },
      {
        "name": "collapsible",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the collapse control and allows the 64 px icon rail."
      },
      {
        "name": "collapsed",
        "type": "boolean",
        "description": "Controlled collapse state. Leave undefined to let the component hold it."
      },
      {
        "name": "defaultCollapsed",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Collapse state on first render."
      },
      {
        "name": "onCollapsedChange",
        "type": "(collapsed: boolean) => void",
        "description": "Called when the user collapses or expands."
      },
      {
        "name": "activeHref",
        "type": "string",
        "description": "Marks the item whose href matches as current, with aria-current='page'."
      },
      {
        "name": "onNavigate",
        "type": "(item: SidebarItem) => void",
        "description": "Called with the clicked item, before routing."
      },
      {
        "name": "header",
        "type": "React.ReactNode",
        "description": "Slot above the list: logo or workspace switcher."
      },
      {
        "name": "footer",
        "type": "React.ReactNode",
        "description": "Slot below the list: user card, version."
      },
      {
        "name": "sticky",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Sticks to the top of the viewport with max-h-dvh while the content scrolls."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <aside> — id, aria-label, data-*."
      }
    ],
    "accessibility": [
      "The root is an <aside aria-label=\"Sidebar\">, so the landmark is named without extra work; override the label when a page has more than one rail.",
      "The current page is marked with aria-current='page', not colour alone.",
      "A parent with children is a button with aria-expanded and aria-controls pointing at its sub-list.",
      "In collapsed mode labels are hidden visually but stay in the accessibility tree via sr-only, and each item gets a title tooltip.",
      "Disabled items use aria-disabled and still take focus, so a keyboard user learns they exist."
    ],
    "notes": [
      "Groups win over items: when both are passed the flat `items` array is ignored.",
      "One branch opens at a time — clicking a second parent closes the first, because the open id is a single state value.",
      "Collapsed mode forces 64 px and swaps each badge for a dot on the item's corner.",
      "An empty tree renders the line 'No navigation items' instead of a blank rail.",
      "Below 768 px render the sidebar inside a Drawer rather than as a permanent rail.",
      "sticky already adds max-h-dvh, so the footer slot stays on screen while the page scrolls."
    ],
    "dataShape": "export type SidebarItem = {\n  id: string;\n  label: string;\n  href?: string;\n  icon?: React.ReactNode;\n  badge?: string | number;\n  badgeTone?: 'primary' | 'accent' | 'danger';\n  active?: boolean;\n  disabled?: boolean;\n  children?: SidebarItem[];\n};\n\nexport type SidebarGroup = {\n  label?: string;\n  items: SidebarItem[];\n};",
    "presets": {
      "expanded": {
        "width": 280,
        "size": "md",
        "radius": "lg",
        "tone": "surface",
        "elevation": "sm",
        "padding": "sm",
        "collapsible": false
      },
      "collapsed-rail": {
        "width": 280,
        "size": "md",
        "radius": "lg",
        "tone": "surface",
        "elevation": "sm",
        "collapsible": true,
        "defaultCollapsed": true
      },
      "floating": {
        "width": 280,
        "size": "md",
        "radius": "xl",
        "tone": "surface-muted",
        "elevation": "lg",
        "padding": "md"
      }
    }
  },
  {
    "slug": "navbar",
    "name": "Navbar",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Top bar with brand, links, actions and a mobile menu; height, blur, border and alignment are props.",
    "overview": "The horizontal counterpart to the Sidebar. One row: brand on the left, links in the middle, actions on the right, and under `mobileBreakpoint` the same links open as a panel below the bar. Height, blur, border, sticky behaviour and link alignment are props, so the same file gives a translucent marketing header and a solid application bar. A link may carry one level of sub-links, shown as a dropdown on desktop and indented in the mobile panel.",
    "whenToUse": [
      "Any page with a logo and up to seven top-level destinations.",
      "Marketing sites where the header should sit over the hero.",
      "Apps without a sidebar.",
      "Not when you need a second level of navigation on every page — that is a Sidebar's job."
    ],
    "client": true,
    "angularFile": "navbar.component.ts",
    "exports": [
      "Navbar",
      "NavLink"
    ],
    "props": [
      {
        "name": "brand",
        "type": "React.ReactNode",
        "description": "Logo or wordmark, left side."
      },
      {
        "name": "links",
        "type": "NavLink[]",
        "defaultValue": "[]",
        "description": "Top-level links. Shape below."
      },
      {
        "name": "actions",
        "type": "React.ReactNode",
        "description": "Right-side nodes: buttons, avatar, theme toggle."
      },
      {
        "name": "height",
        "type": "number",
        "defaultValue": "64",
        "description": "Bar height in pixels, bridged through --nav-h."
      },
      {
        "name": "radius",
        "type": "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'",
        "defaultValue": "'none'",
        "description": "Corner rounding: a token name. Useful for a floating bar."
      },
      {
        "name": "tone",
        "type": "'surface' | 'background' | 'transparent'",
        "defaultValue": "'surface'",
        "description": "Background source. 'transparent' leaves the bar unfilled."
      },
      {
        "name": "blur",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a backdrop blur and mixes the background to 80% opacity."
      },
      {
        "name": "bordered",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Bottom hairline."
      },
      {
        "name": "sticky",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Sticks to the top while scrolling; false renders it relative."
      },
      {
        "name": "elevation",
        "type": "'none' | 'sm' | 'md'",
        "defaultValue": "'none'",
        "description": "Shadow depth."
      },
      {
        "name": "align",
        "type": "'start' | 'center' | 'end'",
        "defaultValue": "'start'",
        "description": "Where the links sit."
      },
      {
        "name": "activeHref",
        "type": "string",
        "description": "Marks the matching link as current, with aria-current='page'. A link's own `active` flag works too."
      },
      {
        "name": "mobileBreakpoint",
        "type": "number",
        "defaultValue": "768",
        "description": "Below this width the links collapse into the menu; read with matchMedia."
      },
      {
        "name": "onNavigate",
        "type": "(link: NavLink) => void",
        "description": "Called on any link activation, including a child link."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <header> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "The desktop link list is a <nav aria-label=\"Main\">; the mobile panel is a second <nav aria-label=\"Mobile\">.",
      "The menu button carries aria-expanded, aria-controls and an aria-label that flips between 'Open menu' and 'Close menu'.",
      "Active links use aria-current='page'; a link with children also sets aria-haspopup.",
      "Escape closes the mobile panel, and the menu button stays in the tab order so focus is never lost.",
      "Every link has a 2px focus-visible ring in --ring."
    ],
    "notes": [
      "A link with children opens a dropdown on hover or focus-within; the trigger is still an anchor pointing at its own href.",
      "The mobile menu is a panel below the bar, not a Drawer: it closes on link click and on Escape, and scrolls past 70dvh.",
      "The breakpoint is read with window.matchMedia in an effect, so the links render expanded on first paint and collapse after mount.",
      "blur over a hero needs a solid fallback for browsers without backdrop-filter.",
      "Do not set sticky on both the Navbar and a PageHeader — they stack and cover the content; the page header offsets by --nav-h."
    ],
    "dataShape": "export type NavLink = {\n  label: string;\n  href: string;\n  active?: boolean;\n  /** One level of sub-links, shown as a dropdown on desktop. */\n  children?: { label: string; href: string }[];\n};",
    "presets": {
      "solid": {
        "height": 64,
        "radius": "none",
        "tone": "surface",
        "blur": false,
        "bordered": true,
        "sticky": true,
        "elevation": "none",
        "align": "start"
      },
      "blur": {
        "height": 72,
        "radius": "none",
        "tone": "surface",
        "blur": true,
        "bordered": false,
        "sticky": true,
        "elevation": "sm",
        "align": "start"
      },
      "floating": {
        "height": 64,
        "radius": "lg",
        "tone": "surface",
        "blur": true,
        "bordered": false,
        "sticky": false,
        "elevation": "md",
        "align": "center"
      }
    }
  },
  {
    "slug": "footer",
    "name": "Footer",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Column footer with a brand block, link groups, a bottom bar and a slot above the divider.",
    "overview": "A grid of link columns plus a bottom bar. The component takes columns as data, a brand slot and a bottom line, and exposes the column count, gap, divider and tone as props. A children slot above the divider holds a newsletter form or a CTA. It has no state and no 'use client', so it renders on the server and costs no JavaScript.",
    "whenToUse": [
      "Marketing pages and documentation sites.",
      "Anywhere legal links and a copyright line are needed.",
      "Not inside an app shell where the sidebar already carries navigation.",
      "Not when there is nothing to put in it — an empty footer reads as an unfinished page."
    ],
    "client": false,
    "angularFile": "footer.component.ts",
    "exports": [
      "Footer",
      "FooterColumn"
    ],
    "childrenLabel": "Subscribe to the monthly GST digest",
    "props": [
      {
        "name": "brand",
        "type": "React.ReactNode",
        "description": "Logo and one-line description, in the first grid column."
      },
      {
        "name": "columns",
        "type": "FooterColumn[]",
        "defaultValue": "[]",
        "description": "Link groups. Shape below."
      },
      {
        "name": "bottom",
        "type": "React.ReactNode",
        "description": "Copyright line, left side of the bottom bar."
      },
      {
        "name": "legal",
        "type": "{ label: string; href: string }[]",
        "defaultValue": "[]",
        "description": "Legal links, right side of the bottom bar."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "Slot above the divider: a newsletter form or a CTA."
      },
      {
        "name": "columnCount",
        "type": "2 | 3 | 4 | 5",
        "defaultValue": "4",
        "description": "Columns on desktop; the grid is a single column on mobile."
      },
      {
        "name": "gap",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'lg'",
        "description": "Space between columns: 24, 40, 64 px."
      },
      {
        "name": "divider",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Hairline above the bottom bar."
      },
      {
        "name": "tone",
        "type": "'surface' | 'background' | 'surface-muted'",
        "defaultValue": "'surface'",
        "description": "Background, from the token set."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <footer> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Column headings are real <h3> elements, so a screen-reader user can jump between groups.",
      "Each link group is a <ul>, not a pile of anchors, so the link count is announced.",
      "Body text uses --muted, which passes 4.5:1 on --surface in both themes.",
      "A form in the children slot needs a <label> — it is the most common unlabelled input on a website."
    ],
    "notes": [
      "The brand/columns grid is skipped when there is neither brand nor columns, and the bottom bar is skipped when there is neither `bottom` nor `legal`.",
      "On mobile the grid collapses to one column; column order becomes the reading order.",
      "The footer is always full width with its own px-6 py-12 and a top border — put it outside a Container.",
      "The tone is written straight to --ft-bg, so a custom tone must be a token name, not a hex value."
    ],
    "dataShape": "export type FooterColumn = {\n  heading: string;\n  links: { label: string; href: string }[];\n};",
    "presets": {
      "columns": {
        "columnCount": 4,
        "gap": "lg",
        "divider": true,
        "tone": "surface"
      },
      "compact": {
        "columnCount": 2,
        "gap": "sm",
        "divider": false,
        "tone": "surface"
      },
      "muted": {
        "columnCount": 4,
        "gap": "md",
        "divider": true,
        "tone": "surface-muted"
      }
    }
  },
  {
    "slug": "container",
    "name": "Container",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Width-constrained page column with gutter, max-width and vertical rhythm props.",
    "overview": "Every page needs one column that stops growing. `Container` is that column: a max width from a named scale, a responsive gutter, optional vertical padding and an optional centred or left-aligned position. It is fifteen lines of code and it removes a hundred hand-typed `max-w-6xl mx-auto px-4` strings.",
    "whenToUse": [
      "Every page shell, at the top of the content column.",
      "Wrapping a section that must not exceed the reading width.",
      "As 'main' or 'article' through the `as` prop, once per page."
    ],
    "client": false,
    "angularFile": "container.component.ts",
    "exports": [
      "Container"
    ],
    "props": [
      {
        "name": "size",
        "type": "'prose' | 'content' | 'page' | 'wide' | 'full'",
        "defaultValue": "'page'",
        "description": "Max width from the scale: max-w-2xl, 4xl, 6xl, screen-2xl, none."
      },
      {
        "name": "maxWidth",
        "type": "number | string",
        "description": "Escape hatch: an exact max width. A number is pixels. Wins over size."
      },
      {
        "name": "gutter",
        "type": "'none' | 'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Horizontal padding: 0, 16, 24, 40 px."
      },
      {
        "name": "paddingY",
        "type": "'none' | 'sm' | 'md' | 'lg' | 'xl'",
        "defaultValue": "'none'",
        "description": "Vertical padding: 0, 16, 32, 48, 80 px."
      },
      {
        "name": "center",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Centres the column with mx-auto."
      },
      {
        "name": "as",
        "type": "React.ElementType",
        "defaultValue": "'div'",
        "description": "Render as main, section, article, …"
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the rendered element — id, aria-*, tabIndex."
      }
    ],
    "accessibility": [
      "No ARIA needed. The only decision is the element: use as='main' once per page.",
      "If the container is main, give it tabIndex={-1} so a skip link can move focus into it."
    ],
    "notes": [
      "A max-w- class and an inline maxWidth can disagree; the escape prop wins, by design.",
      "Gutters on a full-bleed hero must be applied inside the hero, not on the container that wraps it.",
      "Never nest two containers — the inner one wins and the outer does nothing."
    ],
    "presets": {
      "page": {
        "size": "page",
        "gutter": "md",
        "paddingY": "none",
        "center": true
      },
      "prose": {
        "size": "prose",
        "gutter": "sm",
        "paddingY": "lg",
        "center": true
      },
      "dashboard": {
        "size": "wide",
        "gutter": "lg",
        "paddingY": "md",
        "center": true
      }
    }
  },
  {
    "slug": "page-header",
    "name": "Page Header",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Title block with breadcrumbs, description, actions and an optional row for tabs or filters.",
    "overview": "The top of every interior page: an optional breadcrumb trail, a title, a one-line description, a row of actions on the right and a children row underneath for a tab strip or filter bar. It is pure layout and takes slots, so it never guesses your domain. The title is the page's h1, and the breadcrumbs are handed straight to the Breadcrumbs component.",
    "whenToUse": [
      "Every page below the top level of an app.",
      "Detail pages, settings pages and list pages with filters.",
      "Not when it would repeat the page name the navbar already shows as current.",
      "Not as a hero — marketing needs a Hero, not a page header."
    ],
    "client": false,
    "angularFile": "page-header.component.ts",
    "exports": [
      "PageHeader"
    ],
    "childrenLabel": "Filter row under the title",
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "The page title, rendered as the page's h1. Required."
      },
      {
        "name": "description",
        "type": "string",
        "description": "One line under the title."
      },
      {
        "name": "breadcrumbs",
        "type": "BreadcrumbItem[]",
        "description": "Passed straight to the Breadcrumbs component; the trail renders only when the array is non-empty."
      },
      {
        "name": "actions",
        "type": "React.ReactNode",
        "description": "Buttons on the right of the title row."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "Row under the title: tabs, filters, a search field."
      },
      {
        "name": "align",
        "type": "'start' | 'center'",
        "defaultValue": "'start'",
        "description": "Alignment of the title block; 'center' centres the title, description and breadcrumbs."
      },
      {
        "name": "divider",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Hairline under the header."
      },
      {
        "name": "sticky",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Pins the header under the navbar, offset by --nav-h with a 64 px fallback."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      },
      {
        "name": "headingLevel",
        "type": "1 | 2 | 3 | 4 | 5 | 6",
        "defaultValue": "1",
        "description": "Heading level for the title — use 2 when the page already has an h1."
      }
    ],
    "accessibility": [
      "Exactly one h1 per page: the title is it, so do not render a second one in the content.",
      "The breadcrumbs bring their own <nav aria-label=\"Breadcrumb\"> landmark from the Breadcrumbs component.",
      "The sticky variant offsets by --nav-h (64 px fallback) so the title does not hide under the navbar.",
      "DOM order is breadcrumbs, title, description, actions, children, which is also the reading order."
    ],
    "notes": [
      "Actions wrap under the title on mobile; keep them to two buttons and move the rest into a menu.",
      "If sticky is on, keep the page header outside any overflow-hidden parent.",
      "The title block is flex-wrap with justify-between, so a long description and wide actions stack instead of overlapping.",
      "The file has no 'use client'; the stateful part of the trail lives inside Breadcrumbs."
    ],
    "dataShape": "export type BreadcrumbItem = { label: string; href?: string };",
    "presets": {
      "default": {
        "align": "start",
        "divider": false,
        "sticky": false
      },
      "centered": {
        "align": "center",
        "divider": false,
        "sticky": false
      },
      "sticky-divided": {
        "align": "start",
        "divider": true,
        "sticky": true
      }
    }
  },
  {
    "slug": "breadcrumbs",
    "name": "Breadcrumbs",
    "category": "Layout",
    "status": "new",
    "since": "0.2.0",
    "summary": "Hierarchy trail with a collapse for long paths and a proper nav landmark.",
    "overview": "A small component with one subtle job: show where you are, and let the user go back up. The last item is the current page and is not a link. When the trail is longer than `maxItems`, the middle collapses to an ellipsis button that reveals the hidden steps on click.",
    "whenToUse": [
      "Any page three or more levels deep.",
      "Detail pages reached from a list.",
      "Inside a PageHeader, which passes its breadcrumbs straight through."
    ],
    "client": true,
    "angularFile": "breadcrumbs.component.ts",
    "exports": [
      "Breadcrumbs",
      "BreadcrumbItem"
    ],
    "props": [
      {
        "name": "items",
        "type": "BreadcrumbItem[]",
        "defaultValue": "[]",
        "description": "Trail, root first: label plus an optional href. Omit href on the last item."
      },
      {
        "name": "maxItems",
        "type": "number",
        "defaultValue": "4",
        "description": "Beyond this the middle collapses to an ellipsis button."
      },
      {
        "name": "separator",
        "type": "'chevron' | 'slash' | 'dot'",
        "defaultValue": "'chevron'",
        "description": "Glyph between items; decorative and aria-hidden."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'sm'",
        "description": "Text size: 12 or 14 px."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <nav>."
      }
    ],
    "accessibility": [
      "Root is a <nav aria-label=\"Breadcrumb\"> with an ordered list, so the hierarchy and the step count are announced.",
      "The last item is plain text with aria-current='page' and is not a link.",
      "Separators are aria-hidden; the ellipsis is a real button with a label such as 'Show 3 hidden breadcrumbs'.",
      "Every link has a 2px focus-visible ring in --ring."
    ],
    "notes": [
      "The spec header calls this a server component, but collapsing a long trail needs state, so the file is 'use client' (as the spec's own code listing shows).",
      "With no items the component renders nothing — a trail of one item is noise.",
      "Labels are truncated at 16rem so a long path never forces a horizontal scroll at 360 px."
    ],
    "dataShape": "export type BreadcrumbItem = { label: string; href?: string };",
    "presets": {
      "default": {
        "maxItems": 4,
        "separator": "chevron",
        "size": "sm"
      },
      "slash": {
        "maxItems": 4,
        "separator": "slash",
        "size": "md"
      },
      "long": {
        "maxItems": 2,
        "separator": "chevron",
        "size": "sm"
      }
    }
  },
  {
    "slug": "input",
    "name": "Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Text field with focus ring, error state and optional inline icons.",
    "overview": "A styled native input — no wrapper state, no custom keyboard handling. Pair it with Label and a helper line, and use `invalid` to paint the error state and set aria-invalid together.",
    "whenToUse": [
      "Single-line text, email, password, search and tel fields.",
      "Anywhere a native input is enough — which is most of the time."
    ],
    "angularFile": "input.component.ts",
    "exports": [
      "Input"
    ],
    "props": [
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error border and ring; sets aria-invalid."
      },
      {
        "name": "startIcon",
        "type": "ReactNode",
        "description": "Rendered inside the field, left of the text."
      },
      {
        "name": "endIcon",
        "type": "ReactNode",
        "description": "Rendered inside the field, right of the text."
      },
      {
        "name": "...props",
        "type": "InputHTMLAttributes",
        "description": "type, placeholder, value, onChange and so on."
      }
    ],
    "accessibility": [
      "Always connect a <Label htmlFor> and, for errors, a line with aria-describedby.",
      "aria-invalid is set automatically when `invalid` is true.",
      "The focus ring is 2px and never removed."
    ],
    "presets": {
      "default": {
        "size": "md",
        "radius": "md"
      },
      "compact": {
        "size": "sm",
        "radius": "sm"
      },
      "invalid": {
        "size": "md",
        "radius": "md",
        "invalid": true
      }
    }
  },
  {
    "slug": "textarea",
    "name": "Textarea",
    "category": "Forms",
    "status": "existing",
    "summary": "Multi-line field that resizes vertically but not horizontally.",
    "overview": "Same visual language as Input, with `resize-y` so a long message cannot break the layout by dragging sideways.",
    "whenToUse": [
      "Messages, notes, descriptions, anything longer than one line."
    ],
    "angularFile": "textarea.component.ts",
    "exports": [
      "Textarea"
    ],
    "props": [
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error border and ring; sets aria-invalid."
      },
      {
        "name": "rows",
        "type": "number",
        "defaultValue": "4",
        "description": "Initial visible height."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "TextareaHTMLAttributes<HTMLTextAreaElement>",
        "description": "Passed to the <textarea> — placeholder, value, onChange, name."
      }
    ],
    "accessibility": [
      "Pair with a Label and describe limits in visible text, not only in maxlength.",
      "aria-invalid is set when `invalid` is true."
    ]
  },
  {
    "slug": "select",
    "name": "Select",
    "category": "Forms",
    "status": "existing",
    "summary": "Styled native select with three sizes — mobile pickers and keyboard support included.",
    "overview": "Deliberately a native <select>. It submits with forms, opens the OS picker on mobile and needs no focus trap. Padding, text size and the chevron offset move together through the size prop and the `--select-*` CSS variables. For filtering with search, use a command palette pattern instead.",
    "whenToUse": [
      "Five or more mutually exclusive options.",
      "Country, plan, category, sort order."
    ],
    "angularFile": "select.component.ts",
    "exports": [
      "Select"
    ],
    "props": [
      {
        "name": "options",
        "type": "SelectOption[]",
        "defaultValue": "[]",
        "description": "label / value / disabled objects."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error border and ring; sets aria-invalid."
      },
      {
        "name": "placeholder",
        "type": "string",
        "description": "Text shown for an empty value, e.g. \"Choose a plan\"."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control padding and text size."
      },
      {
        "name": "radius",
        "type": "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "placeholderDisabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the placeholder row, so a value must be chosen."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>",
        "description": "value, onChange, name, required."
      }
    ],
    "accessibility": [
      "Native select: arrow keys, type-ahead and screen reader support come from the browser.",
      "The chevron is aria-hidden and pointer-events-none so it never blocks the click."
    ]
  },
  {
    "slug": "switch",
    "name": "Switch",
    "category": "Forms",
    "status": "existing",
    "summary": "On/off toggle that applies immediately, with label, description, tone and a loading state.",
    "overview": "Use a switch for settings that take effect as soon as they are flipped. If the change needs a Save button, use a checkbox instead — the control should match the behaviour. Track height, knob size and travel move together through the size prop, and `tone` picks the colour the track turns on.",
    "whenToUse": [
      "Preferences: notifications, dark mode, auto-renew.",
      "Admin toggles where the change is applied instantly."
    ],
    "client": true,
    "angularFile": "switch.component.ts",
    "exports": [
      "Switch",
      "SwitchTone"
    ],
    "props": [
      {
        "name": "checked",
        "type": "boolean",
        "description": "Controlled value."
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Uncontrolled initial value."
      },
      {
        "name": "onCheckedChange",
        "type": "(checked: boolean) => void",
        "description": "Fires with the next value."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Visible text next to the control; also becomes its accessible name."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Muted second line."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Track size."
      },
      {
        "name": "tone",
        "type": "'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger'",
        "defaultValue": "'primary'",
        "description": "Colour family of the track when it is on."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows a spinner in the knob and blocks the toggle."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Blocks the toggle and dims the control."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'size'>",
        "description": "Everything else goes to the <button> — id, name, aria-*."
      }
    ],
    "accessibility": [
      "role=\"switch\" with aria-checked, so screen readers announce on/off rather than pressed.",
      "Reachable and operable with Space and Enter; the focus ring is visible.",
      "The visible label is tied to the button with aria-labelledby; pass aria-label when there is no label.",
      "aria-busy is set while loading and the knob spinner is aria-hidden."
    ]
  },
  {
    "slug": "checkbox",
    "name": "Checkbox",
    "category": "Forms",
    "status": "existing",
    "summary": "Custom-painted checkbox with label, description, size, tone and indeterminate state.",
    "overview": "A real <input type=\"checkbox\"> with `appearance-none` and a painted tick, so forms, labels and keyboard behaviour keep working while the look matches the theme. `indeterminate` is for \"select all\" headers; box and icon scale together with `size`, and `tone` colours the checked box.",
    "whenToUse": [
      "Multi-select lists and filters.",
      "Consent and \"remember me\" rows where nothing happens until submit."
    ],
    "client": true,
    "angularFile": "checkbox.component.ts",
    "exports": [
      "Checkbox",
      "CheckboxTone"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Clickable label text."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Muted second line."
      },
      {
        "name": "indeterminate",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders an indeterminate dash instead of a tick."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Box size."
      },
      {
        "name": "tone",
        "type": "'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger'",
        "defaultValue": "'primary'",
        "description": "Colour when checked or indeterminate."
      },
      {
        "name": "id",
        "type": "string",
        "description": "Id for the input; generated with useId when omitted."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>",
        "description": "checked, defaultChecked, onChange, name, value."
      }
    ],
    "accessibility": [
      "Native checkbox semantics are preserved — no ARIA to get wrong.",
      "The label is tied to the input with htmlFor/id, generated by useId when no id is given.",
      "The tick and the dash are aria-hidden; state is exposed by the input itself."
    ]
  },
  {
    "slug": "label",
    "name": "Label",
    "category": "Forms",
    "status": "existing",
    "summary": "Form label with a required marker, a size scale, a tone and an optional right-side hint.",
    "overview": "A small component that keeps every field label consistent: one text size, one weight, the required asterisk in a tone colour (danger by default) and a muted hint aligned to the right. Size and tone travel through the `--label-text` and `--label-tone` CSS variables.",
    "whenToUse": [
      "Every form field.",
      "Section labels inside long forms."
    ],
    "angularFile": "label.component.ts",
    "exports": [
      "Label"
    ],
    "props": [
      {
        "name": "required",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Appends an asterisk for required fields."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted hint shown to the right of the label."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Label text size."
      },
      {
        "name": "tone",
        "type": "'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning'",
        "defaultValue": "'danger'",
        "description": "Colour of the required marker."
      },
      {
        "name": "htmlFor",
        "type": "string",
        "description": "Id of the field it labels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "LabelHTMLAttributes<HTMLLabelElement>",
        "description": "Everything else goes to the <label> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Always point htmlFor at the field id.",
      "The asterisk is aria-hidden — also set `required` on the input so assistive tech knows."
    ],
    "childrenLabel": "Work email",
    "presets": {
      "required": {
        "required": true,
        "size": "md",
        "tone": "danger"
      }
    }
  },
  {
    "slug": "text-input",
    "name": "Text Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Text field with character filtering, casing transforms, a counter and a clear button.",
    "overview": "The field you reach for most often. `allowed` drops characters that should never reach your state (letters only for a name, digits only for a PIN), and `transform` fixes casing as the user types — so \"vivek chaudhary\" becomes \"Vivek Chaudhary\" without a separate cleanup pass. Everything else is the same visual language as Input, with label, hint and error built in. A `defaultValue` is cleaned once on mount, so a prefilled value never contradicts the transform.",
    "whenToUse": [
      "Names and places: allowed=\"alpha\" with transform=\"capitalize-words\".",
      "Codes, PINs and OTPs: allowed=\"digits\" with maxLength and showCount.",
      "Any text field that also needs a label, a helper line and an error message in one component."
    ],
    "client": true,
    "angularFile": "text-input.component.ts",
    "exports": [
      "TextInput"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Label above the control, tied to the input with a generated id."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted helper line under the control; hidden while an error is shown."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error message; also switches the control to its invalid style."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the error styling and sets aria-invalid without a message."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "defaultValue": "''",
        "description": "Initial value for the uncontrolled field; cleaned once on mount."
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "description": "Receives the cleaned, transformed value on every keystroke."
      },
      {
        "name": "allowed",
        "type": "'any' | 'alpha' | 'alphanumeric' | 'digits'",
        "defaultValue": "'any'",
        "description": "Drops characters that are not allowed as the user types."
      },
      {
        "name": "allowSpaces",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Keeps spaces when `allowed` is \"alpha\" or \"alphanumeric\"."
      },
      {
        "name": "transform",
        "type": "'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim'",
        "defaultValue": "'none'",
        "description": "Casing applied on every keystroke, e.g. \"capitalize-words\" for names."
      },
      {
        "name": "maxLength",
        "type": "number",
        "description": "Hard character limit; also slices a pasted value."
      },
      {
        "name": "showCount",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows \"12 / 60\" under the field when `maxLength` is set."
      },
      {
        "name": "clearable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a clear button once there is a value."
      },
      {
        "name": "startIcon",
        "type": "React.ReactNode",
        "description": "Node shown inside the left edge; the input gets pl-10."
      },
      {
        "name": "endIcon",
        "type": "React.ReactNode",
        "description": "Node shown inside the right edge; the input gets pr-10."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control padding and text size (FieldSize)."
      },
      {
        "name": "...props",
        "type": "InputHTMLAttributes<HTMLInputElement>",
        "description": "Everything else goes to the underlying <input> — placeholder, name, autoComplete, aria-*."
      }
    ],
    "accessibility": [
      "The label is tied to the input with a generated id; the error line is announced with role=\"alert\".",
      "aria-invalid is set from `error` or `invalid` — no need to remember it separately.",
      "The message line has an id and the input points aria-describedby at it.",
      "The clear button is a real <button> with aria-label=\"Clear\".",
      "Filtering happens on input, so the value never briefly contains characters you would have to reject later."
    ]
  },
  {
    "slug": "number-input",
    "name": "Number Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Integer or float field with min/max clamping, decimals, steppers and grouped thousands.",
    "overview": "Keeps the raw string while you type — so \"12.\", \"-\" and \"0.5\" are all typeable — then normalises on blur: clamps to min/max, rounds to the number of decimals you asked for, and re-groups thousands. `decimals={0}` is an integer field, `decimals={2}` a float field. Arrow keys and the optional stepper buttons move by `step`. Rounding and the corner radius go through the `--ni-radius` bridge, and `grouping` picks Indian (1,24,000) or Western (124,000) grouping.",
    "whenToUse": [
      "Quantities and counts: decimals={0}, min={0}, stepper.",
      "Rates, weights and measurements: decimals={2} or {3}.",
      "Large figures where grouping helps: thousandSeparator with Indian grouping."
    ],
    "client": true,
    "angularFile": "number-input.component.ts",
    "exports": [
      "NumberInput"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Label above the control, tied to the input with a generated id."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted helper line under the control; hidden while an error is shown."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error message; also switches the control to its invalid style."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the error styling and sets aria-invalid without a message."
      },
      {
        "name": "value",
        "type": "number | null",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "number | null",
        "defaultValue": "null",
        "description": "Initial value for the uncontrolled field."
      },
      {
        "name": "onValueChange",
        "type": "(value: number | null) => void",
        "description": "Fires with a number, or null when the field is empty."
      },
      {
        "name": "min",
        "type": "number",
        "description": "Lower bound, applied on blur and to the stepper."
      },
      {
        "name": "max",
        "type": "number",
        "description": "Upper bound, applied on blur and to the stepper."
      },
      {
        "name": "step",
        "type": "number",
        "defaultValue": "1",
        "description": "Amount added or removed by the stepper buttons and arrow keys."
      },
      {
        "name": "decimals",
        "type": "number",
        "defaultValue": "0",
        "description": "Digits after the decimal point. 0 makes it an integer field."
      },
      {
        "name": "allowNegative",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Allows a leading minus."
      },
      {
        "name": "thousandSeparator",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Groups thousands while the field is not focused: 1,24,000."
      },
      {
        "name": "indianGrouping",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Indian grouping (1,24,000) instead of Western (124,000)."
      },
      {
        "name": "grouping",
        "type": "'indian' | 'western'",
        "description": "Grouping rule; takes precedence over `indianGrouping`."
      },
      {
        "name": "stepper",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows − and + buttons."
      },
      {
        "name": "prefix",
        "type": "string",
        "description": "Unit shown inside the left edge, e.g. \"₹\" or \"kg\"."
      },
      {
        "name": "suffix",
        "type": "string",
        "description": "Unit shown inside the right edge, e.g. \"%\"."
      },
      {
        "name": "placeholder",
        "type": "string",
        "description": "Placeholder text for the empty field."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control padding and text size (FieldSize)."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Native disabled state, dimmed to 60%."
      },
      {
        "name": "id",
        "type": "string",
        "description": "Id of the input; generated when omitted."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Extra classes appended to the input."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Name for native form posts; the plain number travels in a hidden input."
      },
      {
        "name": "required",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Marks the field required and shows the asterisk on the label."
      },
      {
        "name": "onBlur",
        "type": "() => void",
        "description": "Called when the field loses focus, after the value is normalised."
      }
    ],
    "accessibility": [
      "inputMode is \"numeric\" for integer fields and \"decimal\" when decimals > 0, so the right keypad opens on mobile.",
      "Arrow Up and Arrow Down step the value, matching native number inputs.",
      "Stepper buttons are tabindex=\"-1\" so they do not add two stops to the tab order.",
      "The grouped display is only visual: a hidden input posts the plain number under `name`."
    ],
    "notes": [
      "The value is only clamped on blur, so typing \"150\" into a max-100 field is not fought keystroke by keystroke.",
      "While the field is focused the raw text is shown, so the caret never jumps as thousands are re-grouped."
    ]
  },
  {
    "slug": "currency-input",
    "name": "Currency Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Money field — two decimals, grouped thousands and a currency symbol resolved from the locale.",
    "overview": "A NumberInput with the settings that are almost always right for money: two decimals, grouped thousands, no negatives and the currency's own symbol rendered inside the field. The symbol comes from `Intl.NumberFormat` for the `currency` and `locale` you pass (INR + en-IN → ₹), and a locale ending in -IN switches the grouping to Indian (1,24,000). Pass `symbol` to override the resolved one and `allowNegative` for refunds or adjustments.",
    "whenToUse": [
      "Invoice amounts, salaries, budgets and expense lines.",
      "Anywhere a plain number field would let someone type three decimals or a stray letter."
    ],
    "client": true,
    "angularFile": "currency-input.component.ts",
    "exports": [
      "CurrencyInput"
    ],
    "props": [
      {
        "name": "symbol",
        "type": "string",
        "description": "Symbol shown inside the field. Defaults to the one `currency` implies."
      },
      {
        "name": "currency",
        "type": "string",
        "defaultValue": "'INR'",
        "description": "ISO 4217 code, e.g. \"INR\", \"USD\"."
      },
      {
        "name": "locale",
        "type": "string",
        "defaultValue": "'en-IN'",
        "description": "BCP 47 locale; decides the symbol and the grouping rule."
      },
      {
        "name": "decimals",
        "type": "number",
        "defaultValue": "2",
        "description": "Digits after the decimal point."
      },
      {
        "name": "allowNegative",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Allow a leading minus for refunds and adjustments."
      },
      {
        "name": "...props",
        "type": "NumberInputProps",
        "description": "Every other NumberInput prop — label, hint, error, min, max, size, radius, stepper, onValueChange — passes straight through."
      }
    ],
    "accessibility": [
      "The symbol is decorative text inside the field; the accessible name comes from the label.",
      "Grouped thousands are only shown while the field is blurred, so the caret never jumps mid-typing.",
      "An unknown currency code or locale falls back to the code itself instead of breaking the field."
    ]
  },
  {
    "slug": "phone-input",
    "name": "Phone Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Ten-digit mobile field with a country code, live grouping and an optional country picker.",
    "overview": "Digits only, capped at the country's length, shown as 98765 43210 while typing. By default the prefix is the fixed `countryCode`; pass `countries` and it becomes a picker, and the dialling prefix, length and placeholder follow the selected country. The value handed back is the raw digits — what a backend usually stores — while the display stays readable. The caret is put back after re-formatting, and Backspace over a formatting space deletes the digit next to it.",
    "whenToUse": [
      "Sign-up, OTP and enquiry forms for Indian numbers.",
      "Anywhere a phone number is captured and later used for SMS.",
      "International forms where the visitor picks the country first."
    ],
    "client": true,
    "angularFile": "phone-input.component.ts",
    "exports": [
      "PhoneInput"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Label above the control, tied to the input with a generated id."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted helper line under the control; hidden while an error is shown."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error message; also switches the control to its invalid style."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the error styling and sets aria-invalid without a message."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "defaultValue": "''",
        "description": "Initial value for the uncontrolled field."
      },
      {
        "name": "onValueChange",
        "type": "(digits: string) => void",
        "description": "Receives the digits without spaces or the country code."
      },
      {
        "name": "countryCode",
        "type": "string",
        "defaultValue": "'+91'",
        "description": "Country code shown as a fixed prefix."
      },
      {
        "name": "countries",
        "type": "PhoneCountry[]",
        "description": "Countries offered in the prefix picker. Without it the prefix is fixed."
      },
      {
        "name": "defaultCountry",
        "type": "string",
        "defaultValue": "'IN'",
        "description": "Country selected first: an ISO code or a dialling prefix."
      },
      {
        "name": "length",
        "type": "number",
        "defaultValue": "10",
        "description": "Digits allowed after the country code."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'98765 43210'",
        "description": "Placeholder text for the empty field."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control padding and text size (FieldSize)."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Native disabled state, dimmed to 60%."
      },
      {
        "name": "id",
        "type": "string",
        "description": "Id of the input; generated when omitted."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Extra classes appended to the input."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Name for native form posts; the raw digits travel in a hidden input."
      },
      {
        "name": "required",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Marks the field required and shows the asterisk on the label."
      }
    ],
    "accessibility": [
      "type=\"tel\" and inputMode=\"numeric\" give the phone keypad and the right autofill.",
      "With `countries` the prefix is a real <select> labelled \"Country code\"; without it the prefix is plain text, read once.",
      "The value is re-formatted on every keystroke, so the caret is restored to the same digit."
    ],
    "notes": [
      "Padding, text size and radius are bridged through --phone-pad-x, --phone-pad-y, --phone-text and --phone-radius so the prefix and the input line up at every size."
    ]
  },
  {
    "slug": "password-input",
    "name": "Password Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Password field with a show/hide toggle, a reveal delay and an optional strength meter.",
    "overview": "A password field that lets people check what they typed, which is the single biggest cause of failed sign-ups. The strength meter is a hint computed from length and character variety — it is not a policy, and the real rules belong on the server. `revealDelay` holds the toggle back for a moment so a stray click does not reveal the value, `strengthSlot` replaces the built-in meter, and `radius` goes through the `--pi-radius` bridge.",
    "whenToUse": [
      "Sign-in and sign-up forms.",
      "Password reset, where a visible toggle matters most."
    ],
    "client": true,
    "angularFile": "password-input.component.ts",
    "exports": [
      "PasswordInput"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Label above the control, tied to the input with a generated id."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted helper line under the control; hidden while an error is shown."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error message; also switches the control to its invalid style."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the error styling and sets aria-invalid without a message."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "defaultValue": "''",
        "description": "Initial value for the uncontrolled field."
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "description": "Receives the value on every keystroke."
      },
      {
        "name": "showStrength",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the strength meter under the field."
      },
      {
        "name": "strengthSlot",
        "type": "React.ReactNode",
        "description": "Replaces the built-in strength meter with your own node."
      },
      {
        "name": "revealDelay",
        "type": "number",
        "defaultValue": "0",
        "description": "Milliseconds before the show/hide toggle takes effect. 0 is immediate."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'••••••••'",
        "description": "Placeholder text for the empty field."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control padding and text size (FieldSize)."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Native disabled state, dimmed to 60%."
      },
      {
        "name": "id",
        "type": "string",
        "description": "Id of the input; generated when omitted."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Extra classes appended to the input."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Name for native form posts."
      },
      {
        "name": "required",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Marks the field required and shows the asterisk on the label."
      },
      {
        "name": "autoComplete",
        "type": "string",
        "defaultValue": "'current-password'",
        "description": "Use \"new-password\" on sign-up so managers offer a generated password."
      }
    ],
    "accessibility": [
      "The toggle is a button with aria-pressed and a label that changes between Show and Hide.",
      "The strength meter is decorative; the text label carries the meaning.",
      "aria-invalid is set from `error` or `invalid`."
    ],
    "notes": [
      "The meter is a heuristic. Enforce length, breach checks and reuse rules on the server.",
      "A pending reveal is cleared on unmount, so a delayed toggle cannot fire after the field is gone."
    ]
  },
  {
    "slug": "slider",
    "name": "Slider",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Single-value range input with a filled track, tick marks and a value bubble.",
    "overview": "A styled wrapper around a native input[type=range], not a rebuilt drag surface. The native input already handles touch, keyboard, RTL and screen readers; the component only paints the filled track and the thumb on top. That choice removes about 200 lines of pointer maths and most of the accessibility bugs in slider implementations. Track height, thumb size, fill colour and rounding are driven by custom properties, so `size`, `tone` and `radius` need no extra classes.",
    "whenToUse": [
      "Approximate values where the exact number matters less: volume, opacity, zoom.",
      "When the range is wide and the user benefits from dragging.",
      "A numeric setting or filter with a visible lower and upper bound."
    ],
    "client": true,
    "angularFile": "slider.component.ts",
    "exports": [
      "Slider"
    ],
    "props": [
      {
        "name": "value",
        "type": "number",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "number",
        "defaultValue": "0",
        "description": "Uncontrolled starting value."
      },
      {
        "name": "onValueChange",
        "type": "(value: number) => void",
        "description": "Fires on every step while dragging."
      },
      {
        "name": "min",
        "type": "number",
        "defaultValue": "0",
        "description": "Lower bound."
      },
      {
        "name": "max",
        "type": "number",
        "defaultValue": "100",
        "description": "Upper bound."
      },
      {
        "name": "step",
        "type": "number",
        "defaultValue": "1",
        "description": "Increment per arrow key or drag step."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Track height: 4, 6 or 10 px."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent' | 'success'",
        "defaultValue": "'primary'",
        "description": "Filled track colour."
      },
      {
        "name": "marks",
        "type": "SliderMark[]",
        "description": "Tick marks under the rail."
      },
      {
        "name": "tooltip",
        "type": "'none' | 'always' | 'drag'",
        "defaultValue": "'none'",
        "description": "Value bubble behaviour."
      },
      {
        "name": "format",
        "type": "(value: number) => string",
        "description": "Formats the tooltip and the aria-valuetext."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Value'",
        "description": "Accessible name when there is no visible label."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Forwarded to the native range input so the value submits with a form."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'full'",
        "description": "Corner rounding of the rail and the thumb: a token name or pixels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the control."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The native input[type=range] is the control, so arrow keys, Home/End and touch dragging come from the browser.",
      "The painted track, thumb, tooltip and marks are aria-hidden; the value is announced through aria-valuetext, which `format` also feeds.",
      "`label` becomes the input's aria-label — pass the visible label text when there is no <label> beside it.",
      "Focus-visible widens the thumb ring, so keyboard focus is visible on both themes."
    ],
    "notes": [
      "Not for exact amounts — use NumberInput; for fewer than four discrete options use RadioGroup or a segmented control.",
      "The value bubble is aria-hidden decoration; the number is already in aria-valuetext.",
      "`marks` labels fall back to the raw value when `label` is omitted."
    ],
    "dataShape": "export type SliderMark = {\n  value: number;\n  label?: string; // falls back to the raw value\n}",
    "presets": {
      "default": {
        "min": 0,
        "max": 100,
        "step": 1,
        "size": "md",
        "tone": "primary",
        "tooltip": "none"
      },
      "marked": {
        "min": 0,
        "max": 10000,
        "step": 500,
        "tone": "accent",
        "tooltip": "always",
        "marks": [
          {
            "value": 0,
            "label": "₹0"
          },
          {
            "value": 5000,
            "label": "₹5,000"
          },
          {
            "value": 10000,
            "label": "₹10,000"
          }
        ]
      },
      "compact": {
        "size": "sm",
        "tone": "primary",
        "tooltip": "drag"
      }
    }
  },
  {
    "slug": "range-slider",
    "name": "Range Slider",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Two-handle range input for a minimum and maximum, with a live span and a min-gap rule.",
    "overview": "Two thumbs, one rail: a price filter, a size band, a time window. Built from two native range inputs stacked, with only the thumbs taking pointer events and the shared track painted between them. `minGap` stops the handles crossing, which is the bug every hand-rolled version has, and `showValues` prints both ends above the rail.",
    "whenToUse": [
      "Filtering by a numeric window, such as a price or size band.",
      "Settings with a lower and an upper bound.",
      "A window where both ends matter and the user drags to find it."
    ],
    "client": true,
    "angularFile": "range-slider.component.ts",
    "exports": [
      "RangeSlider"
    ],
    "props": [
      {
        "name": "value",
        "type": "RangeValue",
        "description": "Controlled pair, low and high."
      },
      {
        "name": "defaultValue",
        "type": "RangeValue",
        "defaultValue": "[0, 100]",
        "description": "Uncontrolled starting pair."
      },
      {
        "name": "onValueChange",
        "type": "(value: RangeValue) => void",
        "description": "Fires with the pair on every change."
      },
      {
        "name": "min",
        "type": "number",
        "defaultValue": "0",
        "description": "Lower bound of the rail."
      },
      {
        "name": "max",
        "type": "number",
        "defaultValue": "100",
        "description": "Upper bound of the rail."
      },
      {
        "name": "step",
        "type": "number",
        "defaultValue": "1",
        "description": "Increment per key or drag step."
      },
      {
        "name": "minGap",
        "type": "number",
        "defaultValue": "0",
        "description": "Smallest allowed distance between the handles."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Track height: 4, 6 or 10 px."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent'",
        "defaultValue": "'primary'",
        "description": "Filled span colour."
      },
      {
        "name": "showValues",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Prints both values above the rail."
      },
      {
        "name": "format",
        "type": "(value: number) => string",
        "description": "Formats the printed values and the aria-valuetext."
      },
      {
        "name": "marks",
        "type": "RangeSliderMark[]",
        "description": "Shared tick marks under the rail."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Range'",
        "description": "Accessible name; the handles are named \"<label> minimum\" / \"maximum\"."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Forwarded to the range inputs so the pair submits with a form."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'full'",
        "description": "Corner rounding of the rail and the thumbs: a token name or pixels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables both handles."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "Each handle is its own native range input, labelled \"<label> minimum\" and \"<label> maximum\", so the two thumbs are distinguishable.",
      "aria-valuetext carries the formatted value, and the printed values above the rail are plain text beside it.",
      "The painted rail, the span and the marks are aria-hidden.",
      "Keyboard stepping, Home/End and touch dragging come from the native inputs; the low handle can never pass the high one."
    ],
    "notes": [
      "Two inputs are rendered: with `name` set they submit as `<name>-low` and `<name>-high`.",
      "`minGap` is enforced on both handles, so the pair can never invert.",
      "Not for two independent numbers — use two NumberInputs; not for bounds in different units."
    ],
    "dataShape": "export type RangeSliderMark = {\n  value: number;\n  label?: string;\n};\nexport type RangeValue = [number, number];",
    "presets": {
      "price-filter": {
        "min": 0,
        "max": 20000,
        "step": 500,
        "minGap": 500,
        "tone": "primary",
        "showValues": true
      },
      "compact": {
        "size": "sm",
        "showValues": false,
        "tone": "accent"
      }
    }
  },
  {
    "slug": "combobox",
    "name": "Combobox",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Searchable select with filtering, keyboard navigation, groups and multi-select.",
    "overview": "The control that replaces a 200-option select. A text input filters the list, the listbox follows the WAI-ARIA combobox pattern, and the value is a string, or a string[] when `multiple` is set. Filtering is local by default on the option label; pass `onSearch` and the component debounces 200 ms and lets the server own the list. Options may carry a `group` to render under a heading.",
    "whenToUse": [
      "More than 15 options.",
      "When the user knows the name of what they want.",
      "Multi-select from a long list, such as tags or assignees."
    ],
    "client": true,
    "angularFile": "combobox.component.ts",
    "exports": [
      "Combobox"
    ],
    "props": [
      {
        "name": "options",
        "type": "ComboboxOption[]",
        "defaultValue": "[]",
        "description": "The list. Filtered locally unless `onSearch` is given."
      },
      {
        "name": "value",
        "type": "string | string[]",
        "description": "Controlled value: a string, or a string[] when `multiple`."
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "description": "Uncontrolled starting value."
      },
      {
        "name": "onValueChange",
        "type": "(value: string | string[]) => void",
        "description": "Fires on select and clear."
      },
      {
        "name": "onSearch",
        "type": "(query: string) => void",
        "description": "Called after 200 ms of typing; omit for local filtering."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Chips in the field and multi-select."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows a spinner row instead of the list."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'Search...'",
        "description": "Input placeholder."
      },
      {
        "name": "emptyText",
        "type": "string",
        "defaultValue": "'No matches.'",
        "description": "Shown when the filter matches nothing."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Visible label above the field."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Field height: 2rem, 2.5rem or 3rem."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error styling and aria-invalid."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the field."
      },
      {
        "name": "clearable",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Shows a clear button when there is a value."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding: a token name or pixels."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Forwarded to the text input so the value submits with a form."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The input is role=\"combobox\" with aria-expanded, aria-controls and aria-autocomplete=\"list\"; the active row is pointed at by aria-activedescendant.",
      "Arrow Up/Down move the active option, Home/End jump to the ends, Enter selects and Escape closes the list.",
      "The listbox sets aria-multiselectable when `multiple`, and each row is a role=\"option\" with aria-selected.",
      "`invalid` sets aria-invalid, and the clear button and the chip remove buttons carry their own labels."
    ],
    "notes": [
      "With `multiple`, Backspace on an empty query removes the last chip.",
      "Options without a `group` render first, under no heading.",
      "The list closes on an outside pointerdown; local filtering matches the label only."
    ],
    "dataShape": "export type ComboboxOption = {\n  value: string;\n  label: string;\n  description?: string;\n  group?: string;\n  disabled?: boolean;\n};",
    "presets": {
      "single": {
        "multiple": false,
        "clearable": true,
        "size": "md"
      },
      "multi": {
        "multiple": true,
        "clearable": true,
        "size": "md",
        "placeholder": "Search assignees..."
      },
      "loading": {
        "loading": true,
        "clearable": false,
        "size": "md"
      }
    }
  },
  {
    "slug": "radio-group",
    "name": "Radio Group",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Accessible group of radio options, as plain radios or selectable cards.",
    "overview": "A fieldset with a legend, so the group has one name, and native radios underneath — arrow-key navigation inside the group is the browser's own. The card variant makes the whole row clickable and shows a description per option. The group owns the hint and the error line, which is what most hand-built versions forget.",
    "whenToUse": [
      "Two to six mutually exclusive options that should all be visible.",
      "When the choice needs an explanation under each option — use variant=\"cards\".",
      "A payment method or delivery option picked from a short list."
    ],
    "client": true,
    "angularFile": "radio-group.component.ts",
    "exports": [
      "RadioGroup"
    ],
    "props": [
      {
        "name": "options",
        "type": "RadioOption[]",
        "defaultValue": "[]",
        "description": "The choices."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "description": "Uncontrolled starting value."
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "description": "Fires on change."
      },
      {
        "name": "orientation",
        "type": "'vertical' | 'horizontal'",
        "defaultValue": "'vertical'",
        "description": "Stacked or inline."
      },
      {
        "name": "variant",
        "type": "'default' | 'cards'",
        "defaultValue": "'default'",
        "description": "Plain radios or selectable cards."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Group legend."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Helper line under the legend."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error line, and switches to invalid styling."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Shared form name."
      },
      {
        "name": "required",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Marks the group required."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables every option."
      },
      {
        "name": "columns",
        "type": "1 | 2 | 3",
        "defaultValue": "1",
        "description": "Card variant: grid columns."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding of the card variant: a token name or pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLFieldSetElement>",
        "description": "Everything else goes to the <fieldset> — id, aria-*."
      }
    ],
    "accessibility": [
      "A <fieldset> with a <legend> taken from `label`; the required marker is a text asterisk, not an image.",
      "Each option is a native radio sharing one `name`, so arrow keys move the selection and the group announces as one.",
      "The hint and the error line are tied to the group with aria-describedby; `error` also sets aria-invalid.",
      "`disabled` disables the fieldset, so every option is skipped by keyboard and pointer."
    ],
    "notes": [
      "`columns` only affects the card variant; the grid is one column on mobile and widens at sm and md.",
      "When `name` is omitted a generated name is used, so the group still behaves as one radio set.",
      "For more than six options use Combobox; for a single yes/no use Switch."
    ],
    "dataShape": "export type RadioOption = {\n  value: string;\n  label: string;\n  description?: string;\n  disabled?: boolean;\n};",
    "presets": {
      "stacked": {
        "variant": "default",
        "orientation": "vertical"
      },
      "inline": {
        "variant": "default",
        "orientation": "horizontal"
      },
      "cards": {
        "variant": "cards",
        "columns": 2
      }
    }
  },
  {
    "slug": "file-upload",
    "name": "File Upload",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Drop zone with a file list, progress bars, size and type validation and remove actions.",
    "overview": "A drop zone plus a list of files, each with a progress bar and a remove button. Type and size validation happen in the component so the message is immediate, but it never uploads: it hands you the File objects through `onFilesChange` and renders the progress you pass back in `files`. When `files` is omitted the zone keeps its own list, so it also works uncontrolled.",
    "whenToUse": [
      "Any form that takes a document, image or CSV.",
      "When several files can be uploaded at once.",
      "GST invoices, purchase bills or product photos attached to a record."
    ],
    "client": true,
    "angularFile": "file-upload.component.ts",
    "exports": [
      "FileUpload"
    ],
    "props": [
      {
        "name": "files",
        "type": "UploadFile[]",
        "description": "Files with progress, controlled by you. When omitted the zone tracks its own."
      },
      {
        "name": "onFilesChange",
        "type": "(files: File[]) => void",
        "description": "Called with the chosen files that passed `accept`, `maxSize` and `maxFiles`."
      },
      {
        "name": "onRemove",
        "type": "(id: string) => void",
        "description": "Called when a row's remove button is used."
      },
      {
        "name": "accept",
        "type": "string",
        "description": "Native accept, e.g. 'image/*,.pdf'."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Allow more than one file."
      },
      {
        "name": "maxSize",
        "type": "number",
        "description": "Bytes. Larger files are rejected with a message."
      },
      {
        "name": "maxFiles",
        "type": "number",
        "description": "Cap on the number of files."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Drop files here or click to browse'",
        "description": "Main prompt."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Line under the prompt."
      },
      {
        "name": "variant",
        "type": "'dropzone' | 'compact'",
        "defaultValue": "'dropzone'",
        "description": "Layout: a full dropzone or a single compact row."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the zone."
      },
      {
        "name": "error",
        "type": "string",
        "description": "Error line under the zone."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding of the zone: a token name or pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The zone is a role=\"button\" with tabIndex, aria-disabled and an aria-label from `label`; Enter and Space open the picker.",
      "A hidden file input carries `accept`, `multiple` and the form name, so the control submits with the form.",
      "Rejections and `error` render in a role=\"alert\" line, so the message is announced.",
      "Each row's remove button is labelled with the file name it removes."
    ],
    "notes": [
      "`maxSize` is in bytes; both the limit and the row sizes are formatted for the reader.",
      "The component never uploads — it validates, lists and reports the File objects.",
      "Not for a single avatar image (use an image field with a preview) or resumable chunked uploads."
    ],
    "dataShape": "export type UploadFile = {\n  id: string;\n  name: string;\n  size: number;\n  type?: string;\n  progress?: number; // 0-100\n  error?: string;\n};",
    "presets": {
      "dropzone": {
        "variant": "dropzone",
        "multiple": true,
        "maxSize": 5242880
      },
      "single": {
        "variant": "dropzone",
        "multiple": false,
        "maxFiles": 1,
        "accept": "image/*,.pdf"
      },
      "compact": {
        "variant": "compact",
        "multiple": true
      }
    }
  },
  {
    "slug": "otp-input",
    "name": "OTP Input",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "One-time code field with one box per character, paste, auto-advance and backspace.",
    "overview": "A code field is a small state machine: type a digit and advance, backspace and retreat, paste six digits and fill every box, fire `onComplete` when the last box is filled. Each box is its own input with a label, the group is named once, and `name` is forwarded so the code submits with a form. `type` decides whether letters are accepted, and `separatorAfter` can drop a dash in the middle of a long code.",
    "whenToUse": [
      "Two-factor codes, phone or email verification.",
      "Short numeric codes, four to eight digits.",
      "OTP confirmation after a UPI or card payment."
    ],
    "client": true,
    "angularFile": "otp-input.component.ts",
    "exports": [
      "OtpInput"
    ],
    "props": [
      {
        "name": "length",
        "type": "number",
        "defaultValue": "6",
        "description": "Number of digits."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled value."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "defaultValue": "''",
        "description": "Uncontrolled starting value."
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "description": "Fires on every change."
      },
      {
        "name": "onComplete",
        "type": "(value: string) => void",
        "description": "Fires once the last box is filled."
      },
      {
        "name": "type",
        "type": "'numeric' | 'alphanumeric'",
        "defaultValue": "'numeric'",
        "description": "Accepted characters."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Box size: 36, 44 or 52 px."
      },
      {
        "name": "mask",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders dots instead of digits."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error styling and aria-invalid."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables every box."
      },
      {
        "name": "autoFocus",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Focuses the first box on mount."
      },
      {
        "name": "separatorAfter",
        "type": "number",
        "description": "Puts a dash after this many boxes, e.g. 3 for 123-456."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'One-time code'",
        "description": "Accessible name for the group of boxes."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Forwarded to the boxes so the code submits with a form."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding of the boxes: a token name or pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The boxes sit in a role=\"group\" named by `label`; each box is labelled \"Character 3 of 6\", so the position is announced.",
      "Paste fills the boxes from the clipboard, and arrow keys and Backspace move between them.",
      "`invalid` sets aria-invalid on the boxes.",
      "`mask` switches the boxes to password inputs, so the digits are not read out."
    ],
    "notes": [
      "`separatorAfter` only draws a dash; the value is still one string of `length` characters.",
      "`autoFocus` focuses the first box on mount — turn it off when the code field is not the first thing on the page.",
      "Not for codes with symbols: use Input with inputMode; not for passwords: use PasswordInput."
    ],
    "presets": {
      "six-digits": {
        "length": 6,
        "type": "numeric",
        "size": "md",
        "autoFocus": true
      },
      "four-digits": {
        "length": 4,
        "type": "numeric",
        "size": "sm"
      },
      "grouped": {
        "length": 6,
        "separatorAfter": 3,
        "size": "lg"
      }
    }
  },
  {
    "slug": "date-picker",
    "name": "Date Picker",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Calendar popover for a single date or a range, built on Intl and the platform Date.",
    "overview": "A text field that opens a month grid, with no date library: the component needs day maths, formatting and a first-day-of-week rule, all of which Intl.DateTimeFormat and Date already give you. Range mode keeps a start and an end; `min`, `max` and the locale decide what is selectable and how it reads. The keyboard model — arrows, Home/End, PageUp/PageDown, Escape — is built in.",
    "whenToUse": [
      "Booking, scheduling, or filtering by a date window.",
      "Anywhere a native date input looks out of place or a range is needed.",
      "Invoice dates, delivery dates and report periods."
    ],
    "client": true,
    "angularFile": "date-picker.component.ts",
    "exports": [
      "DatePicker"
    ],
    "props": [
      {
        "name": "value",
        "type": "DatePickerValue",
        "description": "Controlled value: a date, a range pair, or null."
      },
      {
        "name": "defaultValue",
        "type": "Date | null",
        "defaultValue": "null",
        "description": "Uncontrolled starting value."
      },
      {
        "name": "onValueChange",
        "type": "(value: DatePickerValue) => void",
        "description": "Fires on pick and clear."
      },
      {
        "name": "mode",
        "type": "'single' | 'range'",
        "defaultValue": "'single'",
        "description": "One date or a window."
      },
      {
        "name": "min",
        "type": "Date",
        "description": "Earliest selectable day."
      },
      {
        "name": "max",
        "type": "Date",
        "description": "Latest selectable day."
      },
      {
        "name": "locale",
        "type": "string",
        "defaultValue": "'en-IN'",
        "description": "Formatting and first day of week, e.g. 'en-IN'."
      },
      {
        "name": "weekStartsOn",
        "type": "0 | 1",
        "defaultValue": "1",
        "description": "0 = Sunday, 1 = Monday."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'Pick a date'",
        "description": "Empty field text."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Field label."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Field height: 2rem, 2.5rem or 3rem."
      },
      {
        "name": "clearable",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Shows a clear button when there is a value."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the field."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error styling and aria-invalid."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding of the field and the panel: a token name or pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The field is a trigger with aria-haspopup=\"dialog\" and aria-expanded, and the panel is a role=\"dialog\" labelled by the field label.",
      "Each day is a button labelled with its full date; today carries aria-current and the picked day aria-pressed.",
      "Arrow keys move by day, Up/Down by week, Home/End to the week ends, PageUp/PageDown by month, Escape closes.",
      "The month heading is a polite live region, so the month is announced when it changes."
    ],
    "notes": [
      "Dates are formatted with `locale` (default 'en-IN') as dd/mm/yyyy.",
      "`weekStartsOn` defaults to 1 (Monday); pass 0 for a Sunday-first grid.",
      "Range mode returns a [start, end] tuple and highlights the span between the two picks."
    ],
    "presets": {
      "single": {
        "mode": "single",
        "size": "md",
        "clearable": true
      },
      "range": {
        "mode": "range",
        "size": "md",
        "clearable": true
      },
      "sunday-first": {
        "mode": "single",
        "weekStartsOn": 0,
        "locale": "en-IN"
      }
    }
  },
  {
    "slug": "tag-input",
    "name": "Tag Input",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Chips inside a text field: type, press Enter or comma, backspace to remove, suggestions optional.",
    "overview": "For keywords, labels and recipients — any free-form list. The component owns the chip list, the dedupe rule, the `max` and `maxLength` caps and the backspace rule that removes the last chip only when the input is empty. Suggestions are filtered as you type and shown under the field; text left in the input is added on blur.",
    "whenToUse": [
      "Free-form lists the user invents: labels, keywords, emails.",
      "When the list is short enough to see.",
      "Tags, cost centres or email recipients on a record."
    ],
    "client": true,
    "angularFile": "tag-input.component.ts",
    "exports": [
      "TagInput"
    ],
    "props": [
      {
        "name": "value",
        "type": "string[]",
        "description": "Controlled list."
      },
      {
        "name": "defaultValue",
        "type": "string[]",
        "defaultValue": "[]",
        "description": "Uncontrolled starting list."
      },
      {
        "name": "onValueChange",
        "type": "(tags: string[]) => void",
        "description": "Fires on add and remove."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'Add a tag...'",
        "description": "Input placeholder."
      },
      {
        "name": "max",
        "type": "number",
        "description": "Cap on the number of tags."
      },
      {
        "name": "maxLength",
        "type": "number",
        "description": "Cap on a single tag's length."
      },
      {
        "name": "suggestions",
        "type": "string[]",
        "description": "Shown while typing, filtered by the query."
      },
      {
        "name": "allowDuplicates",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Permit the same tag twice."
      },
      {
        "name": "delimiters",
        "type": "string[]",
        "defaultValue": "[',', 'Enter']",
        "description": "Keys or characters that add a tag. 'Enter' always works."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Field label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Helper line under the field."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Field height: 2rem, 2.5rem or 3rem."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error styling and aria-invalid."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the field."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Each tag is submitted as a hidden input named `<name>[]`."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding of the field and the tags: a token name or pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The input is labelled by the field label when there is one, and falls back to aria-label=\"Add a tag\".",
      "Each chip's remove button is labelled with the tag it removes.",
      "Suggestions render as a role=\"listbox\" of role=\"option\" rows, tied to the input with aria-controls.",
      "A role=\"status\" line reports the caps and duplicate rejections, so a limit is announced rather than silently dropped."
    ],
    "notes": [
      "Both `value` and `suggestions` are plain string arrays.",
      "Duplicates are dropped unless `allowDuplicates` is set; `max` and `maxLength` reject with a status message.",
      "Backspace removes the last chip only when the input is empty; text left in the input is committed on blur."
    ],
    "dataShape": "string[] // the tag list and the suggestion list are both plain strings",
    "presets": {
      "default": {
        "size": "md",
        "allowDuplicates": false
      },
      "capped": {
        "size": "md",
        "max": 5,
        "maxLength": 20
      },
      "with-suggestions": {
        "size": "md",
        "suggestions": [
          "GST",
          "TDS",
          "MSME"
        ]
      }
    }
  },
  {
    "slug": "rating",
    "name": "Rating",
    "category": "Forms",
    "status": "new",
    "since": "0.2.0",
    "summary": "Star rating with half steps, a hover preview, a review count and a read-only mode.",
    "overview": "Five stars, keyboard adjustable, with an optional half-step mode and a read-only display for review lists. It is built as a radio group, so arrow-key movement and the announced value come from the platform rather than custom ARIA. `showValue` prints \"4 of 5\" and `count` adds the review total, formatted for the Indian numbering system.",
    "whenToUse": [
      "Collecting a quick opinion out of five.",
      "Showing an average in a product or review list — set `readOnly`.",
      "A delivery or service feedback prompt after an order."
    ],
    "client": true,
    "angularFile": "rating.component.ts",
    "exports": [
      "Rating"
    ],
    "props": [
      {
        "name": "value",
        "type": "number",
        "description": "Controlled rating."
      },
      {
        "name": "defaultValue",
        "type": "number",
        "defaultValue": "0",
        "description": "Uncontrolled starting rating."
      },
      {
        "name": "onValueChange",
        "type": "(value: number) => void",
        "description": "Fires on pick."
      },
      {
        "name": "max",
        "type": "number",
        "defaultValue": "5",
        "description": "Number of stars."
      },
      {
        "name": "step",
        "type": "RatingStep",
        "defaultValue": "1",
        "description": "Half steps or whole stars."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Star size: 16, 20 or 24 px."
      },
      {
        "name": "tone",
        "type": "'warning' | 'primary'",
        "defaultValue": "'warning'",
        "description": "Star colour."
      },
      {
        "name": "readOnly",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Display only: no hover, no keyboard."
      },
      {
        "name": "showValue",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Prints \"4 of 5\" after the stars."
      },
      {
        "name": "count",
        "type": "number",
        "description": "Review count shown after the value, e.g. 1240 -> \"1,240 reviews\"."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Rating'",
        "description": "Accessible group name."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables the input."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The stars form a role=\"radiogroup\" with each star a role=\"radio\" carrying aria-checked; when `readOnly` the group becomes role=\"img\" with the value as its label.",
      "Arrow Right/Up and Left/Down move by one step, Home and End jump to the ends.",
      "`readOnly` removes the keyboard stops and the pointer handlers; `disabled` sets aria-disabled.",
      "The hover preview never commits, and the stars themselves are aria-hidden — the text carries the value."
    ],
    "notes": [
      "`step` accepts 0.5 or 1; a half step rounds the pick to the nearest 0.5.",
      "The value text and the review count use toLocaleString('en-IN'), so 1240 reads \"1,240 reviews\".",
      "For a scale that needs meaning per point use a labelled RadioGroup; for more than ten points use a slider."
    ],
    "presets": {
      "input": {
        "max": 5,
        "step": 1,
        "size": "md",
        "tone": "warning",
        "showValue": true
      },
      "average": {
        "max": 5,
        "step": 0.5,
        "readOnly": true,
        "showValue": true,
        "count": 1240
      },
      "compact": {
        "max": 5,
        "step": 1,
        "size": "sm",
        "showValue": false
      }
    }
  },
  {
    "slug": "alert",
    "name": "Alert",
    "category": "Feedback",
    "status": "existing",
    "summary": "Inline message with info, success, warning and danger tones, a built-in icon and an optional dismiss button.",
    "overview": "For messages that belong in the flow of the page: form-level errors, billing warnings, empty-state explanations. `tone` overrides the colour family the variant implies, `radius` goes through the `--alert-radius` bridge and `dismissible` adds a close button that hides the alert and calls `onDismiss`. For anything that interrupts, use Dialog instead.",
    "whenToUse": [
      "Validation summary at the top of a form.",
      "A short, persistent note next to the thing it is about.",
      "A banner the reader can dismiss once they have acted on it."
    ],
    "client": true,
    "angularFile": "alert.component.ts",
    "exports": [
      "Alert",
      "AlertTitle",
      "AlertDescription"
    ],
    "props": [
      {
        "name": "variant",
        "type": "'info' | 'success' | 'warning' | 'danger'",
        "defaultValue": "'info'",
        "description": "Tone, icon and default title colour."
      },
      {
        "name": "icon",
        "type": "boolean | React.ReactNode",
        "defaultValue": "true",
        "description": "`true` shows the built-in status icon, `false` hides it, or pass a node to replace it."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "tone",
        "type": "Tone",
        "description": "Colour family; overrides the one the variant implies."
      },
      {
        "name": "dismissible",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a close button that hides the alert and calls `onDismiss`."
      },
      {
        "name": "onDismiss",
        "type": "() => void",
        "description": "Called when the dismiss button is pressed."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root element — role, id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Danger alerts get role=\"alert\" and are announced immediately; the other tones use role=\"status\" (polite).",
      "The icon is aria-hidden — the title text must say what happened.",
      "The dismiss button is a real <button> with aria-label=\"Dismiss\" and a focus-visible ring."
    ]
  },
  {
    "slug": "dialog",
    "name": "Dialog",
    "category": "Feedback",
    "status": "existing",
    "summary": "Modal on a native <dialog> — top layer, focus trap, Escape to close and scroll lock.",
    "overview": "A focused interruption: confirmations, short forms, destructive actions. The panel is a native <dialog> opened with showModal(), so the browser puts it in the top layer, traps focus inside it, closes it on Escape and returns focus to the trigger — no hand-written backdrop, focus loop or key listener. The scrim is ::backdrop painted with --overlay, a click whose target is the dialog itself counts as a backdrop click, and body scroll is locked while it is open. For side panels use a Sheet pattern instead.",
    "whenToUse": [
      "Destructive confirmations.",
      "Short forms that should not lose the page context."
    ],
    "client": true,
    "angularFile": "dialog.component.ts",
    "exports": [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogFooter",
      "DialogClose"
    ],
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled visibility."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Initial visibility when the dialog is uncontrolled."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called with the next state whenever the dialog opens or closes."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "DialogTrigger and DialogContent."
      },
      {
        "name": "dismissOnBackdrop",
        "type": "boolean",
        "defaultValue": "true",
        "description": "DialogContent: close when the backdrop is clicked."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'xl'",
        "description": "DialogContent: corner rounding of the panel, bridged as --dialog-radius."
      },
      {
        "name": "...props",
        "type": "DialogHTMLAttributes<HTMLDialogElement>",
        "description": "DialogContent: everything else goes to the native <dialog> — aria-*, id, data-*."
      }
    ],
    "notes": [
      "The panel is a native <dialog> opened with showModal(): the browser provides the top layer, the focus trap, Escape and the focus return.",
      "The scrim is ::backdrop, painted with --overlay and a backdrop blur.",
      "Body scroll is locked while the dialog is open and restored when it closes or unmounts."
    ],
    "accessibility": [
      "showModal() makes the rest of the page inert and keeps Tab inside the panel.",
      "The panel is labelled by DialogTitle through a generated id (aria-labelledby).",
      "Escape closes the dialog; the close button has aria-label=\"Close dialog\".",
      "Focus moves to the panel itself, so a screen reader announces the title rather than the first button inside it.",
      "Body scroll is restored when the dialog closes or unmounts."
    ]
  },
  {
    "slug": "tooltip",
    "name": "Tooltip",
    "category": "Feedback",
    "status": "existing",
    "summary": "CSS-only hint on hover and keyboard focus — no JavaScript state.",
    "overview": "A span with a group-hover and group-focus-within reveal. Because it is CSS only, it costs nothing at runtime and works inside server components. It is a hint, never the only place information exists.",
    "whenToUse": [
      "Naming an icon-only button.",
      "Explaining a truncated value or a disabled action."
    ],
    "angularFile": "tooltip.directive.ts",
    "exports": [
      "Tooltip"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "Tooltip text. Keep it short — one line."
      },
      {
        "name": "side",
        "type": "'top' | 'bottom' | 'left' | 'right'",
        "defaultValue": "'top'",
        "description": "Placement relative to the child."
      },
      {
        "name": "children",
        "type": "React.ReactElement",
        "description": "The single focusable element the tooltip describes."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Extra classes on the wrapper span."
      }
    ],
    "accessibility": [
      "Shows on :focus-within, so keyboard users get it too.",
      "role=\"tooltip\" on the bubble.",
      "Never put essential information only in a tooltip — touch devices cannot hover."
    ]
  },
  {
    "slug": "progress",
    "name": "Progress",
    "category": "Feedback",
    "status": "existing",
    "summary": "Determinate or indeterminate bar with five tones, an optional value label and configurable rounding.",
    "overview": "Shows how far along a known-length task is: uploads, onboarding, quota usage. Set `indeterminate` when the total is unknown and the bar becomes a moving placeholder with no aria-valuenow. The bar height and corner rounding come from the CSS-variable bridge, so one class string covers both sizes.",
    "whenToUse": [
      "File uploads and multi-step wizards.",
      "Quota and usage meters.",
      "A slow request whose length is unknown, where a determinate bar would be a lie."
    ],
    "angularFile": "progress.component.ts",
    "exports": [
      "Progress"
    ],
    "props": [
      {
        "name": "value",
        "type": "number",
        "defaultValue": "0",
        "description": "Current value, clamped between 0 and max. Ignored when indeterminate."
      },
      {
        "name": "max",
        "type": "number",
        "defaultValue": "100",
        "description": "Upper bound."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent' | 'success' | 'warning' | 'danger'",
        "defaultValue": "'primary'",
        "description": "Bar colour."
      },
      {
        "name": "showValue",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows \"value%\" on the right."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Accessible label; falls back to the value."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'md'",
        "description": "Bar height."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'full'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "indeterminate",
        "type": "boolean",
        "defaultValue": "false",
        "description": "The total is unknown: a moving bar with no aria-valuenow."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Passed to the root div — id, aria-* and data attributes."
      }
    ],
    "accessibility": [
      "role=\"progressbar\" with aria-valuenow / valuemin / valuemax; while indeterminate aria-valuenow is omitted and aria-busy is set instead.",
      "Give it a label — a bare bar tells a screen reader user nothing.",
      "The fill animates with motion-reduce:animate-none and motion-reduce:transition-none, so it holds still when reduced motion is requested."
    ]
  },
  {
    "slug": "skeleton",
    "name": "Skeleton",
    "category": "Feedback",
    "status": "existing",
    "summary": "Loading placeholder with block, text, circle and card shapes, repeatable with count.",
    "overview": "Match the skeleton to the shape of the content that is coming, so the layout does not jump when data arrives. Prefer a skeleton over a spinner when the final layout is known. `count` repeats the shape as a stack of lines, and the corner rounding comes from the CSS-variable bridge — each shape has its own default (block and text `md`, circle `full`, card `xl`).",
    "whenToUse": [
      "First load of a card, table or profile block.",
      "Anywhere layout shift would be visible."
    ],
    "angularFile": "skeleton.component.ts",
    "exports": [
      "Skeleton",
      "SkeletonText"
    ],
    "props": [
      {
        "name": "variant",
        "type": "'block' | 'text' | 'circle' | 'card'",
        "defaultValue": "'block'",
        "description": "Prebuilt shapes for common layouts."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "description": "Corner rounding: a token name or a number of pixels. Defaults per shape — block and text `md`, circle `full`, card `xl`."
      },
      {
        "name": "count",
        "type": "number",
        "defaultValue": "1",
        "description": "Renders this many repeated lines. 1 is a single shape."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Override width and height."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Passed to the placeholder — id, aria-* and data attributes."
      },
      {
        "name": "lines",
        "type": "number",
        "defaultValue": "3",
        "description": "SkeletonText: number of text lines."
      }
    ],
    "accessibility": [
      "aria-hidden on every placeholder, so screen readers skip the noise.",
      "Announce loading state in text once per region, e.g. aria-live=\"polite\" \"Loading invoices…\"."
    ]
  },
  {
    "slug": "toast",
    "name": "Toast",
    "category": "Feedback",
    "status": "new",
    "since": "0.2.0",
    "summary": "Corner notification stack with tones, one action, auto-dismiss and a provider hook.",
    "overview": "Toasts need a queue, a timer, a pause on hover and one live region. ToastProvider owns the queue, Toast renders one item, and useToast() is the call site: `const toast = useToast(); toast({ title: 'Saved' })`. Keep the provider at the root and every page gets notifications with one line. The stack shows `max` toasts and collapses the rest into a \"+N more\" pill.",
    "whenToUse": [
      "The result of an action that does not change the page, such as save or delete.",
      "Errors that need attention but must not block.",
      "Confirming a background sync, a payment or a copy to the clipboard."
    ],
    "client": true,
    "angularFile": "toast.component.ts",
    "exports": [
      "Toast",
      "ToastProvider",
      "useToast"
    ],
    "props": [
      {
        "name": "title",
        "type": "string",
        "description": "Bold first line."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Second line, one sentence."
      },
      {
        "name": "tone",
        "type": "'info' | 'success' | 'warning' | 'danger' | 'loading'",
        "defaultValue": "'info'",
        "description": "Colour and icon. `loading` stays open until it is closed."
      },
      {
        "name": "duration",
        "type": "number",
        "defaultValue": "5000",
        "description": "Milliseconds before auto-dismiss. 0 keeps it open."
      },
      {
        "name": "action",
        "type": "ToastAction",
        "description": "One action, such as Undo."
      },
      {
        "name": "dismissible",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Shows a close button."
      },
      {
        "name": "pauseOnHover",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Pauses the timer on hover and on keyboard focus."
      },
      {
        "name": "onClose",
        "type": "() => void",
        "description": "Called when the toast dismisses itself or the close button is pressed."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "elevation",
        "type": "Elevation",
        "defaultValue": "'md'",
        "description": "Shadow depth."
      },
      {
        "name": "width",
        "type": "number",
        "defaultValue": "320",
        "description": "Width in pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "position",
        "type": "ToastPosition",
        "defaultValue": "'bottom-right'",
        "description": "ToastProvider: corner the stack sits in."
      },
      {
        "name": "max",
        "type": "number",
        "defaultValue": "3",
        "description": "ToastProvider: visible toasts before the rest collapse into \"+N more\"."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the toast <div> — aria-*, data-*. `title` is omitted because it is taken."
      }
    ],
    "accessibility": [
      "A danger toast renders role=\"alert\" with aria-live=\"assertive\"; every other tone is role=\"status\" with aria-live=\"polite\". Both are aria-atomic.",
      "The stack container is itself a polite live region, so a new toast is announced without moving focus.",
      "The timer pauses on hover and on keyboard focus when `pauseOnHover` is set.",
      "The close button carries an aria-label of \"Dismiss\", and the tone icon is aria-hidden."
    ],
    "notes": [
      "`duration` is milliseconds; 0 keeps the toast open, and the `loading` tone never auto-dismisses.",
      "The stack shows `max` toasts (default 3) and collapses the rest into a \"+N more\" pill.",
      "The two keyframes live inside the component, so a copied file carries its own motion.",
      "ToastProvider also takes duration, pauseOnHover, dismissible, radius, elevation, width and className as defaults for every toast in the stack."
    ],
    "presets": {
      "saved": {
        "tone": "success",
        "duration": 4000,
        "dismissible": true
      },
      "error": {
        "tone": "danger",
        "duration": 0,
        "dismissible": true
      },
      "long": {
        "tone": "info",
        "duration": 8000,
        "pauseOnHover": true
      }
    }
  },
  {
    "slug": "popover",
    "name": "Popover",
    "category": "Feedback",
    "status": "new",
    "since": "0.2.0",
    "summary": "Anchored panel for rich content, with placement, offset, arrow and outside-click close.",
    "overview": "A tooltip holds one line; a popover holds a form. It wraps the trigger you hand it without adding a DOM node, anchors the panel to it, flips when there is no room, closes on an outside pointerdown and on Escape, and traps focus only when `modal` is set. Placement, offset and width are props, so one component serves filters, share sheets and colour pickers.",
    "whenToUse": [
      "A small form or a few controls anchored to a button: filters, share, colour picker.",
      "Content that is too rich for a tooltip and too small for a dialog.",
      "A date or status filter hanging off a toolbar button."
    ],
    "client": true,
    "angularFile": "popover.component.ts",
    "exports": [
      "Popover"
    ],
    "childrenLabel": "Filters",
    "props": [
      {
        "name": "trigger",
        "type": "React.ReactElement<PopoverTriggerProps>",
        "description": "The element that opens the panel. It is wrapped, never copied."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "Panel content."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled open state."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Uncontrolled starting state."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called on open and close."
      },
      {
        "name": "side",
        "type": "'top' | 'bottom' | 'left' | 'right'",
        "defaultValue": "'bottom'",
        "description": "Preferred placement; flips when there is no room."
      },
      {
        "name": "align",
        "type": "'start' | 'center' | 'end'",
        "defaultValue": "'center'",
        "description": "Alignment against the trigger."
      },
      {
        "name": "offset",
        "type": "number",
        "defaultValue": "8",
        "description": "Gap in pixels between the trigger and the panel."
      },
      {
        "name": "arrow",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Draws a pointer towards the trigger."
      },
      {
        "name": "width",
        "type": "number | string",
        "description": "Panel width. Defaults to the content width."
      },
      {
        "name": "closeOnOutside",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Closes on an outside pointerdown."
      },
      {
        "name": "modal",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Traps focus and renders a scrim."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Accessible name for the panel."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "padding",
        "type": "Padding | number",
        "defaultValue": "'sm'",
        "description": "Panel padding: a token name or a number of pixels."
      },
      {
        "name": "elevation",
        "type": "Elevation",
        "defaultValue": "'md'",
        "description": "Shadow depth."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLSpanElement>",
        "description": "Everything else goes to the wrapper <span> — style, id, data-*."
      }
    ],
    "accessibility": [
      "The panel is a role=\"dialog\" named by `label`; aria-modal is set only when `modal` is true.",
      "Escape closes the panel and returns focus to the trigger.",
      "An outside pointerdown closes it unless `closeOnOutside` is false.",
      "With `modal`, focus is trapped inside the panel and a scrim is rendered; the arrow and the icons are aria-hidden."
    ],
    "notes": [
      "The trigger is wrapped, never copied, so your own refs and handlers keep working.",
      "`offset` is in pixels; `width` accepts a number or a CSS length.",
      "Placement flips to the opposite side when the preferred side has no room, and `arrow` follows the flip."
    ],
    "presets": {
      "default": {
        "side": "bottom",
        "align": "center",
        "offset": 8,
        "arrow": false
      },
      "with-arrow": {
        "side": "top",
        "align": "start",
        "offset": 12,
        "arrow": true
      },
      "modal": {
        "modal": true,
        "closeOnOutside": true,
        "elevation": "lg"
      }
    }
  },
  {
    "slug": "drawer",
    "name": "Drawer",
    "category": "Feedback",
    "status": "new",
    "since": "0.2.0",
    "summary": "Slide-in panel from any edge, with sizes, a sticky header and a footer slot.",
    "overview": "A drawer is the mobile form of a sidebar and the desktop home of filters and detail panels. It uses the native <dialog> element for the top layer, the focus trap and Escape, then paints a slide transition from the chosen side. Side, size, padding and the footer are props; the body is the only scroll container, so the header and the actions stay where they are.",
    "whenToUse": [
      "Mobile navigation.",
      "Filters and detail panels that sit beside a list.",
      "Multi-step forms that should not lose the page behind them."
    ],
    "client": true,
    "angularFile": "drawer.component.ts",
    "exports": [
      "Drawer"
    ],
    "childrenLabel": "Filters",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled open state."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called when the drawer closes: Escape, backdrop or the close button."
      },
      {
        "name": "side",
        "type": "'left' | 'right' | 'top' | 'bottom'",
        "defaultValue": "'right'",
        "description": "Edge the panel enters from."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg' | 'full'",
        "defaultValue": "'md'",
        "description": "320, 420, 560 px, or full width."
      },
      {
        "name": "title",
        "type": "string",
        "description": "Header text, also the accessible name."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Line under the title."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "Body content."
      },
      {
        "name": "footer",
        "type": "React.ReactNode",
        "description": "Sticky footer actions."
      },
      {
        "name": "closeOnBackdrop",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Clicking the backdrop closes the drawer."
      },
      {
        "name": "showClose",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Close button in the header."
      },
      {
        "name": "padding",
        "type": "Padding | number",
        "defaultValue": "'md'",
        "description": "Body padding: a token name or a number of pixels."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'none'",
        "description": "Corner rounding of the panel: a token name or a number of pixels."
      },
      {
        "name": "elevation",
        "type": "Elevation",
        "defaultValue": "'lg'",
        "description": "Shadow depth."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "DialogHTMLAttributes<HTMLDialogElement>",
        "description": "Everything else goes to the <dialog> — data-*, aria-*. `open` and `title` are omitted because they are taken."
      }
    ],
    "accessibility": [
      "The panel is a native <dialog> opened with showModal(), so it sits in the top layer, traps focus and closes on Escape.",
      "The title is the accessible name through aria-labelledby, or aria-label when there is no title.",
      "The close button is labelled \"Close\", and the header icon is aria-hidden.",
      "A backdrop click closes the drawer only while `closeOnBackdrop` is true."
    ],
    "notes": [
      "`radius` defaults to 'none' because a drawer sits flush with the edge; set it if the panel floats.",
      "The slide is one keyframe pair driven by custom properties, so the class string never changes with the side.",
      "`size` maps to 20rem, 26.25rem, 35rem or full width, and the body is the only scroll container.",
      "For a short confirmation use a Dialog, which is centred and smaller."
    ],
    "presets": {
      "right": {
        "side": "right",
        "size": "md",
        "padding": "md",
        "showClose": true
      },
      "filters": {
        "side": "left",
        "size": "sm",
        "closeOnBackdrop": true
      },
      "sheet": {
        "side": "bottom",
        "size": "full",
        "showClose": true
      }
    }
  },
  {
    "slug": "empty-state",
    "name": "Empty State",
    "category": "Feedback",
    "status": "new",
    "since": "0.2.0",
    "summary": "Centred icon, title, one line of help and a primary action for zero-data screens.",
    "overview": "The screen every product shows on day one and most teams write last. One component, four props, used in tables, lists, search results and inboxes. It also covers the error and no-permission cases, which are the same layout with `tone=\"danger\"` and a different action.",
    "whenToUse": [
      "A list, table or search with zero results.",
      "A feature the user has not set up yet.",
      "A failed request that the user can retry."
    ],
    "client": false,
    "angularFile": "empty-state.component.ts",
    "exports": [
      "EmptyState"
    ],
    "props": [
      {
        "name": "icon",
        "type": "React.ReactNode",
        "description": "Icon or illustration. 48 to 64 px at the default size."
      },
      {
        "name": "title",
        "type": "string",
        "defaultValue": "'Nothing here yet'",
        "description": "Main line."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Two lines of help at most."
      },
      {
        "name": "action",
        "type": "React.ReactNode",
        "description": "Primary action, usually a Button."
      },
      {
        "name": "secondaryAction",
        "type": "React.ReactNode",
        "description": "Quiet secondary action."
      },
      {
        "name": "tone",
        "type": "'neutral' | 'danger'",
        "defaultValue": "'neutral'",
        "description": "Error variants use danger."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Padding and icon size."
      },
      {
        "name": "bordered",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Dashed border around the block."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding of the dashed border: a token name or a number of pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The icon slot is aria-hidden, so the title and the description are the only things read out.",
      "Pass real <Button> elements as `action` and `secondaryAction`, so focus, Enter and Space work.",
      "The block is not a live region — announce a result change elsewhere, or the message will be missed by screen-reader users.",
      "Nothing is conveyed by colour alone: the danger tone changes the icon colour and the copy carries the meaning."
    ],
    "notes": [
      "Not a loading state — use Skeleton so the layout is preserved.",
      "When the data is merely filtered out, say \"No matches for X\" and offer to clear the filter.",
      "`size` drives both the padding and the icon box: 8, 12 or 16.",
      "A server component: it has no state and ships no JavaScript."
    ],
    "presets": {
      "empty": {
        "tone": "neutral",
        "size": "md",
        "bordered": true
      },
      "search": {
        "tone": "neutral",
        "size": "sm",
        "bordered": false
      },
      "error": {
        "tone": "danger",
        "size": "md",
        "bordered": true
      }
    }
  },
  {
    "slug": "spinner",
    "name": "Spinner",
    "category": "Feedback",
    "status": "new",
    "since": "0.2.0",
    "summary": "Indeterminate loading indicator in three variants and four sizes, with a delay prop.",
    "overview": "The smallest component in the library and the one that gets overused. Four sizes, a token colour, an optional label and a `delay` so a fast request shows nothing at all instead of a flash of spinner. Reduced motion falls back to a static mark.",
    "whenToUse": [
      "A request that takes longer than about 400 ms and has no known shape.",
      "Inside a button that is submitting.",
      "A report or export that is being generated."
    ],
    "client": true,
    "angularFile": "spinner.component.ts",
    "exports": [
      "Spinner"
    ],
    "props": [
      {
        "name": "size",
        "type": "'xs' | 'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "12, 16, 24 or 32 px."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent' | 'current'",
        "defaultValue": "'primary'",
        "description": "`current` inherits the text colour."
      },
      {
        "name": "variant",
        "type": "'ring' | 'dots' | 'bar'",
        "defaultValue": "'ring'",
        "description": "`ring` is the default; `dots` for inline use, `bar` for page transitions."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Loading'",
        "description": "Screen-reader text, or a visible label when `showLabel` is set."
      },
      {
        "name": "showLabel",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders the label next to the ring."
      },
      {
        "name": "delay",
        "type": "number",
        "defaultValue": "0",
        "description": "Milliseconds before the spinner appears. A fast request shows nothing."
      },
      {
        "name": "centered",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Centres the spinner in its parent."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLSpanElement>",
        "description": "Everything else goes to the root <span> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The root is role=\"status\", so `label` is announced when the spinner appears.",
      "The ring, the dots and the bar are aria-hidden — the label carries the meaning.",
      "`delay` holds the spinner back, so a fast request never announces a loading state.",
      "motion-reduce:animate-none keeps the mark static when the user prefers reduced motion."
    ],
    "notes": [
      "Returns null until `delay` has passed.",
      "`size` maps to 12, 16, 24 and 32 px; `variant` is ring, dots or bar.",
      "Not a progress indicator — use Progress when the percentage is known; not a substitute for Skeleton rows in a table."
    ],
    "presets": {
      "default": {
        "size": "md",
        "tone": "primary",
        "variant": "ring",
        "delay": 0
      },
      "inline": {
        "size": "sm",
        "tone": "current",
        "variant": "dots"
      },
      "page": {
        "size": "md",
        "tone": "accent",
        "variant": "bar",
        "centered": true
      }
    }
  },
  {
    "slug": "accordion",
    "name": "Accordion",
    "category": "Navigation",
    "status": "existing",
    "summary": "Collapsible panels, single or multiple open, bordered or ghost, with proper ARIA wiring.",
    "overview": "Each trigger is a real button with aria-expanded and aria-controls pointing at the panel. Panels use the `hidden` attribute rather than max-height animation, so collapsed content is genuinely removed from the accessibility tree and from find-in-page. `variant` swaps the card shell for a bare stack of rules, `size` moves the trigger and panel padding together, and `radius` rounds the bordered shell.",
    "whenToUse": [
      "FAQ sections and long policy pages.",
      "Progressive disclosure of secondary detail inside a form."
    ],
    "client": true,
    "angularFile": "accordion.component.ts",
    "exports": [
      "Accordion",
      "AccordionItem"
    ],
    "props": [
      {
        "name": "type",
        "type": "'single' | 'multiple'",
        "defaultValue": "'single'",
        "description": "\"single\" closes the open panel when another opens."
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "description": "Values open on first render (uncontrolled)."
      },
      {
        "name": "value",
        "type": "string | string[]",
        "description": "Controlled open values."
      },
      {
        "name": "onValueChange",
        "type": "(value: string[]) => void",
        "description": "Called with the next open values."
      },
      {
        "name": "variant",
        "type": "'bordered' | 'ghost'",
        "defaultValue": "'bordered'",
        "description": "`bordered` draws the card shell; `ghost` is a bare stack of rules."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Trigger and panel padding and text size."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding for the bordered variant."
      },
      {
        "name": "chevron",
        "type": "React.ReactNode",
        "description": "Replaces the default chevron in every trigger."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Passed to the root div — id, aria-* and data attributes."
      },
      {
        "name": "title",
        "type": "React.ReactNode",
        "description": "AccordionItem: trigger text."
      },
      {
        "name": "subtitle",
        "type": "string",
        "description": "AccordionItem: small muted line under the title in the trigger."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "AccordionItem: blocks the trigger."
      },
      {
        "name": "chevron (item)",
        "type": "React.ReactNode",
        "description": "AccordionItem: replaces the chevron for this item only."
      }
    ],
    "accessibility": [
      "Trigger is a <button> with aria-expanded; panel has role=\"region\" and a generated id.",
      "Collapsed panels carry `hidden`, so they are skipped by screen readers and page search.",
      "The chevron rotates but is decorative — state is conveyed by aria-expanded.",
      "The focus ring is drawn inset so it is not clipped by the rounded, overflow-hidden shell."
    ]
  },
  {
    "slug": "tabs",
    "name": "Tabs",
    "category": "Navigation",
    "status": "existing",
    "summary": "Segmented control in pill, underline or enclosed style that swaps one panel of content for another.",
    "overview": "Built on the tablist / tab / tabpanel pattern with roving tabindex: only the active tab is in the tab order, and inactive panels are not rendered at all. `variant` picks the shape, `size` the height and text size, `radius` rounds the enclosed list and its tabs, and `scrollable` turns the list into a horizontal scroller instead of wrapping. Arrow keys, Home and End move between the tabs.",
    "whenToUse": [
      "Two to five views of the same object (Overview, Billing, Team).",
      "Switching code samples by language."
    ],
    "client": true,
    "angularFile": "tabs.component.ts",
    "exports": [
      "Tabs",
      "TabsList",
      "TabsTrigger",
      "TabsContent"
    ],
    "props": [
      {
        "name": "defaultValue",
        "type": "string",
        "description": "Active tab on first render."
      },
      {
        "name": "value",
        "type": "string",
        "description": "Controlled active tab."
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "description": "Called with the tab that was chosen."
      },
      {
        "name": "variant",
        "type": "'underline' | 'pill' | 'enclosed'",
        "defaultValue": "'pill'",
        "description": "Tab shape."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Tab height and text size."
      },
      {
        "name": "scrollable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Scrolls the tab list sideways instead of wrapping."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'full'",
        "description": "Corner rounding of the list and the enclosed tabs."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Passed to the root div — id, aria-* and data attributes."
      },
      {
        "name": "value (trigger)",
        "type": "string",
        "description": "TabsTrigger / TabsContent: the tab this element belongs to."
      }
    ],
    "accessibility": [
      "role=\"tablist\" / \"tab\" / \"tabpanel\" with aria-selected, aria-controls and aria-labelledby.",
      "Roving tabindex keeps Tab moving between groups, not between tabs.",
      "Arrow Left, Arrow Right, Home and End move and activate tabs from the list; the inactive tabs are reachable no other way."
    ]
  },
  {
    "slug": "dropdown-menu",
    "name": "Dropdown Menu",
    "category": "Navigation",
    "status": "existing",
    "summary": "Action menu with sections, shortcuts, checkbox items, submenus, destructive items and keyboard support.",
    "overview": "A small menu anchored to a trigger: row actions in a table, an account menu, a \"more\" button. Items can be plain actions, links, destructive actions or checkbox items, and can be grouped under headings with dividers or nested into submenus up to `maxDepth`. Escape closes it and returns focus to the trigger, arrow keys move between items, and a click outside dismisses it.",
    "whenToUse": [
      "Row actions in a table when there are more than two.",
      "Account and settings menus in a header.",
      "Any \"More\" button that would otherwise become a row of links."
    ],
    "client": true,
    "angularFile": "dropdown-menu.component.ts",
    "exports": [
      "DropdownMenu"
    ],
    "props": [
      {
        "name": "trigger",
        "type": "React.ReactElement",
        "description": "The element that opens the menu. Receives the click handler and ARIA."
      },
      {
        "name": "items",
        "type": "DropdownItem[]",
        "description": "Flat list: label, onClick, href, icon, danger, disabled, separatorBefore, shortcut, checked, items (nested)."
      },
      {
        "name": "sections",
        "type": "DropdownSection[]",
        "description": "Grouped items with an optional heading."
      },
      {
        "name": "align",
        "type": "'start' | 'end'",
        "defaultValue": "'end'",
        "description": "Which edge of the trigger the menu lines up with."
      },
      {
        "name": "width",
        "type": "string",
        "defaultValue": "'w-52'",
        "description": "Menu width, e.g. \"w-56\"."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Item height and text size."
      },
      {
        "name": "maxDepth",
        "type": "number",
        "defaultValue": "2",
        "description": "How many levels of menu may render. 1 flattens submenus, 2 allows one."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Merged onto the wrapper."
      }
    ],
    "accessibility": [
      "role=\"menu\" / role=\"menuitem\" with aria-haspopup and aria-expanded on the trigger.",
      "Escape closes the menu and returns focus to the trigger instead of dropping it on <body>; Arrow Up and Arrow Down cycle through the enabled items.",
      "Checkbox items are role=\"menuitemcheckbox\" with aria-checked; submenu parents carry aria-haspopup=\"menu\" and aria-expanded.",
      "Disabled items stay in the DOM with aria-disabled so the menu does not reflow."
    ]
  },
  {
    "slug": "pagination",
    "name": "Pagination",
    "category": "Navigation",
    "status": "new",
    "since": "0.2.0",
    "summary": "Windowed page numbers with prev/next, an ellipsis, a range label and a page-size select.",
    "overview": "Pagination is deceptively fiddly: a window of pages, an ellipsis on each side, disabled edges, a total count and an optional page-size selector. This component takes `page`, `pageCount` and `onPageChange` and handles the windowing itself — the first and the last page always show, and the middle collapses into an ellipsis button that jumps five pages in one direction.",
    "whenToUse": [
      "Lists longer than one screen.",
      "Tables where the user needs to know the total.",
      "An invoice or order list that also needs a rows-per-page control."
    ],
    "client": true,
    "angularFile": "pagination.component.ts",
    "exports": [
      "Pagination"
    ],
    "props": [
      {
        "name": "page",
        "type": "number",
        "defaultValue": "1",
        "description": "Current page, one-based."
      },
      {
        "name": "pageCount",
        "type": "number",
        "defaultValue": "1",
        "description": "Total pages."
      },
      {
        "name": "onPageChange",
        "type": "(page: number) => void",
        "description": "Called with the next page."
      },
      {
        "name": "siblingCount",
        "type": "number",
        "defaultValue": "1",
        "description": "Numbers shown on each side of the current page."
      },
      {
        "name": "size",
        "type": "Size",
        "defaultValue": "'md'",
        "description": "Button height."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'md'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "variant",
        "type": "'outline' | 'ghost' | 'solid'",
        "defaultValue": "'outline'",
        "description": "Look of the page buttons."
      },
      {
        "name": "showRange",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Shows \"Showing 21-40 of 312\". Needs `totalItems` and `pageSize`."
      },
      {
        "name": "totalItems",
        "type": "number",
        "description": "Total number of items, for the range label."
      },
      {
        "name": "pageSize",
        "type": "number",
        "description": "Items per page, for the range maths."
      },
      {
        "name": "pageSizeOptions",
        "type": "number[]",
        "description": "Adds a page-size select."
      },
      {
        "name": "onPageSizeChange",
        "type": "(size: number) => void",
        "description": "Called when the page size changes."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Disables every control."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <nav> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "The root is a <nav aria-label=\"Pagination\">, so it is a landmark the user can jump to.",
      "The current page button carries aria-current=\"page\"; every page button has an aria-label such as \"Page 4\".",
      "Previous and Next are labelled buttons, disabled at the first and last page.",
      "The ellipsis is a real button labelled \"Jump back five pages\" or \"Jump forward five pages\", not decoration."
    ],
    "notes": [
      "The range label (\"Showing 21-40 of 312\") needs both `totalItems` and `pageSize`; without them it is skipped.",
      "`pageSizeOptions` renders a \"Rows per page\" select whose change is reported through `onPageSizeChange`.",
      "An ellipsis appears only once `pageCount` exceeds `siblingCount * 2 + 5`.",
      "Not for fewer than three pages — show the count instead — and never mixed with infinite scroll."
    ],
    "presets": {
      "default": {
        "siblingCount": 1,
        "size": "md",
        "variant": "outline",
        "showRange": true
      },
      "with-page-size": {
        "siblingCount": 1,
        "size": "md",
        "variant": "outline",
        "pageSizeOptions": [
          10,
          20,
          50
        ],
        "pageSize": 20
      },
      "compact": {
        "siblingCount": 0,
        "size": "sm",
        "variant": "ghost",
        "showRange": false
      }
    }
  },
  {
    "slug": "stepper",
    "name": "Stepper",
    "category": "Navigation",
    "status": "new",
    "since": "0.2.0",
    "summary": "Numbered progress through a multi-step flow, horizontal or vertical, with per-step statuses.",
    "overview": "Checkout, onboarding, wizards. The stepper shows where the user is, what is done and what is left. Steps come as data with an optional status, so the component renders any flow without knowing the domain. It is display-only: the buttons that move between steps live in your page, and completed steps become buttons only when `clickable` is set.",
    "whenToUse": [
      "A linear flow of three to six steps.",
      "When the user needs to know how much is left.",
      "Checkout, KYC or onboarding progress."
    ],
    "client": true,
    "angularFile": "stepper.component.ts",
    "exports": [
      "Stepper"
    ],
    "props": [
      {
        "name": "steps",
        "type": "Step[]",
        "defaultValue": "[]",
        "description": "The flow."
      },
      {
        "name": "current",
        "type": "number",
        "defaultValue": "0",
        "description": "Zero-based index of the active step."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "defaultValue": "'horizontal'",
        "description": "Layout direction."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Marker size: 24, 32 or 40 px."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent'",
        "defaultValue": "'primary'",
        "description": "Colour of the current step."
      },
      {
        "name": "showDescriptions",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Renders the description under each label."
      },
      {
        "name": "clickable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Completed steps become buttons."
      },
      {
        "name": "onStepClick",
        "type": "(index: number) => void",
        "description": "Called when a completed step is clicked."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLOListElement>",
        "description": "Everything else goes to the <ol> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "An <ol> of steps, so the order and the step count are announced; the current step carries aria-current=\"step\".",
      "The marker (number, tick or exclamation) is aria-hidden; the label and description carry the meaning.",
      "When `clickable` is set, a step's marker is a real button labelled \"Step 2 of 4: Payment\".",
      "An error step shows an exclamation mark as well as its label, so the status is never colour alone."
    ],
    "notes": [
      "An empty `steps` list renders \"No steps in this flow yet.\"",
      "`current` is zero-based; a step's own `status` wins over its index.",
      "A disabled step cannot be clicked, even when it is complete.",
      "Display-only: the Next and Back buttons belong to your page."
    ],
    "dataShape": "export type Step = {\n  id: string;\n  label: string;\n  description?: string;\n  status?: 'complete' | 'current' | 'upcoming' | 'error';\n  disabled?: boolean; // a disabled step cannot be clicked, even when complete\n};",
    "presets": {
      "checkout": {
        "orientation": "horizontal",
        "size": "md",
        "showDescriptions": false,
        "clickable": false
      },
      "wizard": {
        "orientation": "vertical",
        "size": "md",
        "showDescriptions": true,
        "clickable": true
      },
      "compact": {
        "orientation": "horizontal",
        "size": "sm",
        "showDescriptions": false
      }
    }
  },
  {
    "slug": "timeline",
    "name": "Timeline",
    "category": "Navigation",
    "status": "new",
    "since": "0.2.0",
    "summary": "Vertical event feed with tone-coded markers, times, descriptions and an optional icon.",
    "overview": "Activity feeds, audit logs, order history. A timeline is an ordered list where the marker carries meaning: created, updated, failed. Items come as data, each with an optional tone and icon, and the connector is drawn with a border so it never breaks across a page split.",
    "whenToUse": [
      "Activity and audit feeds.",
      "Order and delivery tracking.",
      "Release notes and changelogs."
    ],
    "client": false,
    "angularFile": "timeline.component.ts",
    "exports": [
      "Timeline"
    ],
    "props": [
      {
        "name": "items",
        "type": "TimelineItem[]",
        "defaultValue": "[]",
        "description": "Events, newest first."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'md'",
        "description": "Spacing and text size."
      },
      {
        "name": "line",
        "type": "'solid' | 'dashed' | 'none'",
        "defaultValue": "'solid'",
        "description": "Connector style."
      },
      {
        "name": "align",
        "type": "'left' | 'right'",
        "defaultValue": "'left'",
        "description": "Which side the markers sit on."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLOListElement>",
        "description": "Everything else goes to the <ol> — style, id, aria-*."
      }
    ],
    "accessibility": [
      "An <ol> of events, so the order and the count are announced.",
      "Markers, connectors and icons are aria-hidden; the title, time and description carry the meaning.",
      "Each time is a <time> element: `time` is the human-readable label and `dateTime` the machine-readable value.",
      "The tone changes the marker colour only — the title and description still say what happened."
    ],
    "notes": [
      "Newest first: sort the items before passing them in.",
      "An empty `items` list renders \"No activity to show yet.\"",
      "An item with an `icon` gets a larger marker; the icon is rendered aria-hidden.",
      "A server component: the whole feed ships as HTML with no JavaScript."
    ],
    "dataShape": "export type TimelineItem = {\n  id: string;\n  title: string;\n  time?: string;      // human-readable, e.g. \"12 Dec 2026, 4:20 pm\"\n  dateTime?: string;  // machine-readable, e.g. 2026-12-12T16:20\n  description?: string;\n  tone?: 'default' | 'primary' | 'success' | 'warning' | 'danger';\n  icon?: React.ReactNode;\n};",
    "presets": {
      "default": {
        "size": "md",
        "line": "solid",
        "align": "left"
      },
      "compact": {
        "size": "sm",
        "line": "dashed",
        "align": "left"
      },
      "right-aligned": {
        "size": "md",
        "line": "solid",
        "align": "right"
      }
    }
  },
  {
    "slug": "command-palette",
    "name": "Command Palette",
    "category": "Navigation",
    "status": "new",
    "since": "0.2.0",
    "summary": "Keyboard-first search dialog with grouped results, shortcuts and recent commands.",
    "overview": "The component that makes an app feel fast: Cmd/Ctrl-K opens a dialog, the user types, results are grouped and filtered, Enter runs the top hit. The palette takes a command list and an `onSelect`; it does not know what a command does. Filtering is local and synchronous, which is enough for a few hundred commands, and `recent` pins the commands used last.",
    "whenToUse": [
      "Any app with more than ten destinations or actions.",
      "Power users who work from the keyboard.",
      "Jumping to an invoice, a client or a report without leaving the page."
    ],
    "client": true,
    "angularFile": "command-palette.component.ts",
    "exports": [
      "CommandPalette"
    ],
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled open state."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called on open and close."
      },
      {
        "name": "commands",
        "type": "Command[]",
        "defaultValue": "[]",
        "description": "The command list."
      },
      {
        "name": "onSelect",
        "type": "(command: Command) => void",
        "description": "Runs the chosen command. Falls back to the command's own `run`."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'Type a command or search...'",
        "description": "Input placeholder."
      },
      {
        "name": "emptyText",
        "type": "string",
        "defaultValue": "'No results found.'",
        "description": "Shown when nothing matches."
      },
      {
        "name": "shortcut",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Binds Cmd/Ctrl-K to open and close the palette."
      },
      {
        "name": "recent",
        "type": "string[]",
        "description": "Command ids to show under \"Recent\" while the query is empty."
      },
      {
        "name": "maxResults",
        "type": "number",
        "defaultValue": "12",
        "description": "Rows before the list scrolls."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Command palette'",
        "description": "Accessible name for the dialog."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last."
      }
    ],
    "accessibility": [
      "Built on the Dialog primitives, so focus moves into the search input on open and Escape closes the palette.",
      "The list is a role=\"listbox\" of role=\"option\" rows, grouped under role=\"group\" headings labelled with the group name.",
      "Arrow Up/Down, Home/End and Enter work from the input; the active row is aria-selected and pointed at by aria-activedescendant.",
      "A disabled command carries aria-disabled and is skipped by the keyboard."
    ],
    "notes": [
      "Cmd/Ctrl-K is bound when `shortcut` is set and is ignored while the user is typing in a form field.",
      "The query resets every time the palette opens.",
      "`recent` lists command ids under a \"Recent\" heading while the query is empty.",
      "No passthrough props: the palette is a dialog, so it only takes className. Pass `onSelect` rather than relying on each command's `run` when the handler needs app state."
    ],
    "dataShape": "export type Command = {\n  id: string;\n  label: string;\n  group?: string;      // rows are grouped under this heading\n  icon?: React.ReactNode;\n  hint?: string;\n  shortcut?: string[]; // key caps, e.g. ['Ctrl', 'K']\n  keywords?: string[]; // extra words the filter matches on\n  disabled?: boolean;\n  run?: () => void;\n};",
    "presets": {
      "default": {
        "shortcut": true,
        "maxResults": 12,
        "placeholder": "Type a command or search..."
      },
      "compact": {
        "shortcut": false,
        "maxResults": 6,
        "emptyText": "Nothing matched."
      }
    }
  },
  {
    "slug": "table",
    "name": "Table",
    "category": "Data",
    "status": "existing",
    "summary": "Semantic table with a density scale, rounded frame, optional sticky header and horizontal scroll.",
    "overview": "Thin wrappers over the real table elements so headers, captions and row semantics survive. The outer div scrolls horizontally on small screens instead of squashing the columns. `density` writes the padding and text-size custom properties the header and cell parts read, `radius` rounds the frame, and `stickyHeader` pins the header row while the body scrolls. The density map and the alignment / hide-below maps are exported so DataTable uses the same scale.",
    "whenToUse": [
      "Comparable records: invoices, users, plans, runs.",
      "Anything with more than three columns of the same type."
    ],
    "angularFile": "table.component.ts",
    "exports": [
      "Table",
      "TableHeader",
      "TableBody",
      "TableRow",
      "TableHead",
      "TableCell",
      "TableCaption",
      "tableDensity",
      "tableDensityVars",
      "tableAlign",
      "tableHideBelow"
    ],
    "props": [
      {
        "name": "density",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Row height and text size."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding of the frame: a token name or a number of pixels."
      },
      {
        "name": "stickyHeader",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Keeps the header row pinned while the body scrolls."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Merged onto the element for column widths and alignment."
      },
      {
        "name": "...props",
        "type": "TableHTMLAttributes<HTMLTableElement>",
        "description": "Standard table attributes."
      }
    ],
    "accessibility": [
      "Real <table>/<thead>/<th> structure — use TableHead for header cells, never styled divs.",
      "Add TableCaption or an aria-label so the table has a name.",
      "Horizontal scrolling keeps the DOM order intact for screen readers."
    ]
  },
  {
    "slug": "data-table",
    "name": "Data Table",
    "category": "Data",
    "status": "existing",
    "summary": "Table driven by columns and rows, with sorting, paging, column visibility, loading rows and a row-action menu.",
    "overview": "Pass `columns` and `data` and you get a table: headers, alignment, currency and date formatting, badges, click-to-sort, client-side paging, skeleton rows while loading and an empty state. Add `actions` and the last column is built for you — inline buttons for one or two actions, a dropdown menu for more. `showColumnControl` adds a Columns button that toggles columns on and off, `density` and `radius` come from the shared Table scale. When you need markup the props cannot express, `render` per column or the plain Table primitives are still there.",
    "whenToUse": [
      "Any list of records with more than three comparable fields.",
      "Admin screens where rows need edit, view and delete actions.",
      "Screens that load data, where skeleton rows avoid a layout jump."
    ],
    "client": true,
    "angularFile": "data-table.component.ts",
    "exports": [
      "DataTable"
    ],
    "props": [
      {
        "name": "columns",
        "type": "DataTableColumn<T>[]",
        "description": "key, header, align, width, sortable, type (text | number | currency | date | badge), render, badgeTones, hideBelow, className."
      },
      {
        "name": "data",
        "type": "T[]",
        "description": "Row objects. Keys in `columns` are read from these."
      },
      {
        "name": "rowKey",
        "type": "Extract<keyof T, string> | ((row: T) => string | number)",
        "description": "Property name or function that returns a stable key per row."
      },
      {
        "name": "actions",
        "type": "DataTableAction<T>[]",
        "description": "label, onClick(row), icon, danger, disabled(row), hidden(row)."
      },
      {
        "name": "actionsHeader",
        "type": "string",
        "defaultValue": "'Actions'",
        "description": "Heading of the actions column."
      },
      {
        "name": "actionsVariant",
        "type": "'auto' | 'inline' | 'menu'",
        "defaultValue": "'auto'",
        "description": "\"auto\" shows buttons for 1–2 actions and a menu beyond that."
      },
      {
        "name": "renderActions",
        "type": "(row: T) => React.ReactNode",
        "description": "Replaces the whole actions cell."
      },
      {
        "name": "caption",
        "type": "string",
        "description": "Table caption."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders skeleton rows instead of data."
      },
      {
        "name": "loadingRows",
        "type": "number",
        "defaultValue": "5",
        "description": "How many skeleton rows to show while loading."
      },
      {
        "name": "empty",
        "type": "React.ReactNode",
        "defaultValue": "'No records yet.'",
        "description": "What to show when there are no records."
      },
      {
        "name": "striped",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shades every second row."
      },
      {
        "name": "dense",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shorthand for density=\"sm\"."
      },
      {
        "name": "hoverable",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Row hover highlight."
      },
      {
        "name": "stickyHeader",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Pins the header row while the body scrolls."
      },
      {
        "name": "density",
        "type": "TableDensity",
        "description": "Row height and text size. Defaults to \"sm\" when `dense` is set."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding of the frame: a token name or a number of pixels."
      },
      {
        "name": "columnVisibility",
        "type": "Record<string, boolean>",
        "description": "Which columns are visible, keyed by `column.key`. Missing means visible."
      },
      {
        "name": "defaultColumnVisibility",
        "type": "Record<string, boolean>",
        "description": "Initial visibility when the table owns the state."
      },
      {
        "name": "onColumnVisibilityChange",
        "type": "(next: Record<string, boolean>) => void",
        "description": "Called with the next visibility map."
      },
      {
        "name": "showColumnControl",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the Columns button that toggles columns on and off."
      },
      {
        "name": "sortable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Enables click-to-sort on columns marked sortable."
      },
      {
        "name": "defaultSort",
        "type": "{ key: string; direction: 'asc' | 'desc' }",
        "description": "Sort applied on first render."
      },
      {
        "name": "pageSize",
        "type": "number",
        "description": "Client-side pagination. Omit to render every row."
      },
      {
        "name": "onRowClick",
        "type": "(row: T) => void",
        "description": "Makes the whole row clickable."
      },
      {
        "name": "footer",
        "type": "React.ReactNode",
        "description": "A line under the table."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Merged onto the outer wrapper."
      }
    ],
    "accessibility": [
      "Real table semantics: <th scope=\"col\">, aria-sort on the sorted column, and a caption.",
      "Sorting is a real button inside the header cell, so it is keyboard operable.",
      "Loading rows are skeletons marked aria-hidden, so a screen reader is not read a table of empty cells.",
      "A clickable row is focusable and answers Enter and Space, but only when the row itself has focus — Enter on an inner button belongs to that button.",
      "The column-visibility panel is a labelled group that closes on Escape or a click outside."
    ],
    "notes": [
      "Paging and sorting are client-side — correct for a few thousand rows. For larger datasets, sort and page on the server and pass the page of rows in.",
      "Column visibility keeps at least one column on screen; the last visible column's checkbox is disabled."
    ]
  },
  {
    "slug": "stat-card",
    "name": "Stat Card",
    "category": "Data",
    "status": "new",
    "since": "0.2.0",
    "summary": "A single metric with a label, delta, trend sparkline slot and a comparison line.",
    "overview": "The dashboard unit: one number, what it means, whether it is up or down, and against what. Deltas are coloured by direction and by whether up is good, which is a prop — a fall in churn is good news, and a flat delta gets the neutral chip. The sparkline and icon are slots, so the component carries no chart library. Radius, elevation and tone go through the `--sc-*` CSS variable bridge.",
    "whenToUse": [
      "Dashboards and overview pages.",
      "Anywhere a number needs a trend next to it.",
      "Not more than six on one screen — the eye stops reading.",
      "Not for numbers that need no comparison; a plain figure is enough."
    ],
    "client": false,
    "angularFile": "stat-card.component.ts",
    "exports": [
      "StatCard",
      "StatCardSize"
    ],
    "props": [
      {
        "name": "label",
        "type": "string",
        "description": "What the number is. Required."
      },
      {
        "name": "value",
        "type": "string | number",
        "description": "The metric. Strings allow '12.4k' and '₹18.4L'. Required."
      },
      {
        "name": "delta",
        "type": "number",
        "description": "Percentage change, positive or negative. A flat 0 renders the neutral 'no change' chip."
      },
      {
        "name": "deltaLabel",
        "type": "string",
        "description": "Comparison text, e.g. 'vs last month'."
      },
      {
        "name": "upIsGood",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Flips the colour rule for churn-style metrics: when false a fall is green and a rise is red."
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "description": "Icon tile in the top-right corner, decorative and hidden from the accessibility tree."
      },
      {
        "name": "chart",
        "type": "React.ReactNode",
        "description": "Sparkline slot, rendered in a 40 px strip under the delta."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Tooltip text on the label, also exposed to screen readers as sr-only text."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Padding and value size: 1rem / text-xl, 1.25rem / text-2xl, 1.5rem / text-3xl."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Renders skeleton bars instead of the metric, with aria-busy and a 'Loading <label>' announcement."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding: a token name or a number of pixels."
      },
      {
        "name": "elevation",
        "type": "Elevation",
        "defaultValue": "'sm'",
        "description": "Shadow depth: 'none' | 'sm' | 'md' | 'lg' | 'glow'."
      },
      {
        "name": "tone",
        "type": "Tone",
        "defaultValue": "'neutral'",
        "description": "Background from the token set: 'neutral' | 'muted' | 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning'."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "The delta is not colour-only: it carries an up/down/flat arrow and a signed word ('up 12.4%', 'no change').",
      "Numbers use tabular-nums so a column of cards aligns.",
      "The hint is exposed as text, not just a title attribute — a title is invisible to touch and keyboard users.",
      "While loading the card sets aria-busy and renders 'Loading <label>' for screen readers; when the value updates live, wrap it in a polite live region at the dashboard level, not per card."
    ],
    "notes": [
      "A delta with no comparison period is meaningless: always pass deltaLabel.",
      "Down is not always bad — set upIsGood={false} for churn, bounce rate and cost per lead.",
      "Long values truncate and carry a title instead of wrapping, which would break the grid.",
      "The loading state keeps the same shell, so a card does not jump when the data arrives."
    ],
    "presets": {
      "default": {
        "size": "md",
        "radius": "lg",
        "elevation": "sm",
        "tone": "neutral",
        "upIsGood": true,
        "loading": false
      },
      "compact": {
        "size": "sm",
        "radius": "md",
        "elevation": "none",
        "tone": "neutral",
        "upIsGood": true,
        "loading": false
      },
      "churn": {
        "size": "md",
        "radius": "lg",
        "elevation": "sm",
        "tone": "neutral",
        "upIsGood": false,
        "loading": false
      }
    }
  },
  {
    "slug": "list",
    "name": "List",
    "category": "Data",
    "status": "new",
    "since": "0.2.0",
    "summary": "Generic vertical list with avatars, trailing metadata, dividers, loading rows and selectable rows.",
    "overview": "Between a table and a set of cards sits the list: one row per item, an avatar or icon on the left, a title and a subtitle, trailing text or an action. It handles dividers, dense rows, hover, skeleton rows while loading, an empty state and a selected state, and it accepts a render function so the row body can be anything. Rows become buttons when `selectable` is on, links when they carry an `href`, and plain divs otherwise.",
    "whenToUse": [
      "Inboxes, activity feeds, search results and settings lists.",
      "When rows have one or two lines and no columns.",
      "Not for more than three aligned columns — use a Data Table.",
      "Not for rich cards with images and actions — use a Card grid."
    ],
    "client": true,
    "angularFile": "list.component.ts",
    "exports": [
      "List",
      "ListItem",
      "ListVariant"
    ],
    "props": [
      {
        "name": "items",
        "type": "ListItem[]",
        "defaultValue": "[]",
        "description": "Rows. Shape below."
      },
      {
        "name": "variant",
        "type": "'plain' | 'cards' | 'dense'",
        "defaultValue": "'plain'",
        "description": "Row treatment: divided rows, cards with a gap, or tighter rows."
      },
      {
        "name": "dividers",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Hairline between rows in the plain and dense variants."
      },
      {
        "name": "selectable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Rows become buttons with a selected state."
      },
      {
        "name": "selectedId",
        "type": "string",
        "description": "Currently selected row; it gets a primary tint and aria-current."
      },
      {
        "name": "onSelect",
        "type": "(item: ListItem) => void",
        "description": "Called when a row is chosen."
      },
      {
        "name": "renderItem",
        "type": "(item: ListItem) => React.ReactNode",
        "description": "Replaces the default row body."
      },
      {
        "name": "header",
        "type": "React.ReactNode",
        "description": "Slot above the rows."
      },
      {
        "name": "empty",
        "type": "React.ReactNode",
        "description": "Shown when items is empty; defaults to a dashed panel reading 'Nothing to show'."
      },
      {
        "name": "loading",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Three skeleton rows instead of the items, marked aria-hidden."
      },
      {
        "name": "radius",
        "type": "Radius | number",
        "defaultValue": "'lg'",
        "description": "Corner rounding of card rows: a token name or a number of pixels."
      },
      {
        "name": "gap",
        "type": "Gap | number",
        "defaultValue": "'sm'",
        "description": "Gap between the row slots: a token name or a number of pixels."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Selectable rows are real <button> elements, and a row with an href is a real <a>, so Enter and Space work.",
      "The selected row carries aria-current, not colour alone.",
      "Disabled rows set aria-disabled and dim to 50% with pointer-events off.",
      "The loading skeleton rows are aria-hidden, so a screen reader is not read three empty rows.",
      "Selectable rows show a 2 px focus-visible ring."
    ],
    "notes": [
      "The root is a <div> and the rows sit in a <ul>, so the header and empty slots are outside the list element.",
      "variant='cards' ignores dividers and uses a gap plus a border and shadow per row instead.",
      "radius and gap go through the --ls-* CSS variables, so a numeric value is pixels.",
      "An empty items array renders the empty slot instead of an empty <ul>."
    ],
    "dataShape": "export type ListItem = {\n  id: string;\n  title: string;\n  subtitle?: string;\n  href?: string;\n  leading?: React.ReactNode;\n  trailing?: React.ReactNode;\n  disabled?: boolean;\n};",
    "presets": {
      "plain": {
        "variant": "plain",
        "dividers": true,
        "selectable": false
      },
      "cards": {
        "variant": "cards",
        "dividers": false,
        "selectable": false,
        "radius": "lg",
        "gap": "sm"
      },
      "selectable-dense": {
        "variant": "dense",
        "dividers": true,
        "selectable": true
      }
    }
  },
  {
    "slug": "description-list",
    "name": "Description List",
    "category": "Data",
    "status": "new",
    "since": "0.2.0",
    "summary": "Key and value pairs in one or two columns, for detail panels and receipts.",
    "overview": "Every detail page needs label-value pairs, and every team hand-rolls them with a grid and misaligned baselines. This is a real `<dl>`, `<dt>`, `<dd>` with a column layout prop, a divider option, a stacked variant for narrow cards and a copy-to-clipboard action per row for ids and keys. Empty values render an em dash with a screen-reader-only 'Not set'.",
    "whenToUse": [
      "Order details, account settings and invoice summaries.",
      "Any read-only pair list.",
      "Not for editable values — use a form with Field.",
      "Not for more than about twelve rows; group them with headings."
    ],
    "client": true,
    "angularFile": "description-list.component.ts",
    "exports": [
      "DescriptionList",
      "DescriptionItem"
    ],
    "props": [
      {
        "name": "items",
        "type": "DescriptionItem[]",
        "defaultValue": "[]",
        "description": "Key and value pairs. Shape below."
      },
      {
        "name": "columns",
        "type": "1 | 2",
        "defaultValue": "1",
        "description": "Pairs per row on desktop; two columns stack below the sm breakpoint."
      },
      {
        "name": "dividers",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Hairline between rows."
      },
      {
        "name": "layout",
        "type": "'inline' | 'stacked'",
        "defaultValue": "'inline'",
        "description": "Term beside or above the value."
      },
      {
        "name": "labelWidth",
        "type": "string",
        "defaultValue": "'10rem'",
        "description": "Fixed term width in the inline layout, written to --dl-label."
      },
      {
        "name": "copyable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a copy button per row; the button renders only when the item also has a copyValue."
      },
      {
        "name": "empty",
        "type": "React.ReactNode",
        "description": "Shown when there are no pairs; defaults to 'No details yet.'"
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDListElement>",
        "description": "Everything else goes to the root <dl> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Real <dl>, <dt> and <dd> elements, so a screen reader announces each term with its value.",
      "The copy button has a name: 'Copy <term>', switching to '<term> copied' for 1.5 s.",
      "A role='status' sr-only region announces '<term> copied to clipboard'.",
      "An empty value renders an em dash that is aria-hidden plus sr-only 'Not set', so it is not read as 'dash'."
    ],
    "notes": [
      "The copy button only appears when copyable is true and the item has a copyValue.",
      "Clipboard failures are swallowed: the check mark simply does not appear.",
      "labelWidth applies in the inline layout only; in stacked layout the term sits above the value at full width.",
      "With columns={2} and dividers, the divider is a bottom border that is dropped on the last row."
    ],
    "dataShape": "export type DescriptionItem = {\n  term: string;\n  value: React.ReactNode;\n  /** What the copy button puts on the clipboard. */\n  copyValue?: string;\n};",
    "presets": {
      "single": {
        "columns": 1,
        "layout": "inline",
        "dividers": false,
        "copyable": false
      },
      "two-column": {
        "columns": 2,
        "layout": "inline",
        "dividers": true,
        "copyable": false
      },
      "stacked": {
        "columns": 1,
        "layout": "stacked",
        "dividers": false,
        "copyable": false
      }
    }
  },
  {
    "slug": "tree-view",
    "name": "Tree View",
    "category": "Data",
    "status": "new",
    "since": "0.2.0",
    "summary": "Hierarchical tree with roving tabindex, arrow-key navigation, type-ahead and indentation guides.",
    "overview": "File trees, category trees and org charts. The ARIA tree pattern is fussy — one tab stop, arrows to move, Right to open, Left to close, type-ahead to jump — so this component implements the pattern once, and every tree in the product behaves the same. Expansion is controlled through `expandedIds` or left to the component through `defaultExpandedIds`; rows carry aria-level, aria-expanded and aria-selected.",
    "whenToUse": [
      "Hierarchies the user navigates, such as folders or categories.",
      "When several branches must be open at once.",
      "Not for two levels — use an Accordion.",
      "Not for choosing one item from a flat list — use a List or Select."
    ],
    "client": true,
    "angularFile": "tree-view.component.ts",
    "exports": [
      "TreeView",
      "TreeNode"
    ],
    "props": [
      {
        "name": "nodes",
        "type": "TreeNode[]",
        "defaultValue": "[]",
        "description": "The hierarchy. Shape below."
      },
      {
        "name": "selectedId",
        "type": "string",
        "description": "Selected node; it gets a primary tint and aria-selected."
      },
      {
        "name": "onSelect",
        "type": "(node: TreeNode) => void",
        "description": "Called on selection, from a click, Enter or Space."
      },
      {
        "name": "expandedIds",
        "type": "string[]",
        "description": "Controlled expanded set. Leave undefined to let the component hold it."
      },
      {
        "name": "defaultExpandedIds",
        "type": "string[]",
        "defaultValue": "[]",
        "description": "Expanded on first render."
      },
      {
        "name": "onExpandedChange",
        "type": "(ids: string[]) => void",
        "description": "Called when a branch opens or closes."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'md'",
        "description": "Row height: 1.75rem or 2.25rem."
      },
      {
        "name": "guides",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Indentation guide lines for each ancestor level."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Tree'",
        "description": "Accessible name of the tree."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<HTMLAttributes<HTMLUListElement>, 'onSelect'>",
        "description": "Everything else goes to the root <ul role=\"tree\"> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "role='tree' with an aria-label; every row is a role='treeitem' carrying aria-level, aria-expanded (parents only), aria-selected and aria-disabled.",
      "One tab stop for the whole tree (roving tabindex): the focused row, or the first row.",
      "ArrowDown/ArrowUp/Home/End move between visible rows, ArrowRight opens a branch or steps into it, ArrowLeft closes it or goes to the parent, Enter or Space selects and toggles.",
      "Type-ahead: typing a letter within 700 ms of the last key jumps to the next label that starts with it; disabled rows are skipped.",
      "The chevron is decorative; the expanded state is carried by aria-expanded, not by rotation alone."
    ],
    "notes": [
      "Children of an open branch live in a role='group' <ul> inside their parent item.",
      "Indentation is 16 px per level with a padding-inline-start, so it works in RTL.",
      "An empty nodes array renders one muted row reading 'Nothing to show'.",
      "Clicking a parent both selects it and toggles the branch; a disabled node ignores both.",
      "Cap visible nesting at about four levels on mobile, or labels run out of room."
    ],
    "dataShape": "export type TreeNode = {\n  id: string;\n  label: string;\n  icon?: React.ReactNode;\n  children?: TreeNode[];\n  disabled?: boolean;\n};",
    "presets": {
      "default": {
        "size": "md",
        "guides": true
      },
      "compact": {
        "size": "sm",
        "guides": true
      },
      "no-guides": {
        "size": "md",
        "guides": false
      }
    }
  },
  {
    "slug": "carousel",
    "name": "Carousel",
    "category": "Media",
    "status": "new",
    "since": "0.2.0",
    "summary": "Slide viewer on CSS scroll-snap, with arrows, dots, autoplay, a counter and a peek at the next slide.",
    "overview": "Built on CSS scroll-snap, not on a transform and a timer. The browser does the smooth scrolling, touch swiping and momentum for free; the component only adds arrows, dots, autoplay, a fraction counter and the slide sizing. `slidesPerView` is written to a CSS variable, so a fraction such as 1.5 lets the next slide peek in. Autoplay stops on hover, on focus and when the operating system asks for reduced motion.",
    "whenToUse": [
      "Image galleries and product shots.",
      "Testimonials and logo strips on a marketing page.",
      "A few cards that must stay one row on mobile.",
      "Not for critical content users must see — carousels get skipped.",
      "Not for more than about ten slides without a way to jump."
    ],
    "client": true,
    "angularFile": "carousel.component.ts",
    "exports": [
      "Carousel",
      "Slide",
      "CarouselAspect"
    ],
    "props": [
      {
        "name": "slides",
        "type": "Slide[]",
        "defaultValue": "[]",
        "description": "Slides: id, content, label. Shape below."
      },
      {
        "name": "slidesPerView",
        "type": "number",
        "defaultValue": "1",
        "description": "Slides visible at once. A fraction gives a peek at the next one."
      },
      {
        "name": "gap",
        "type": "Gap",
        "defaultValue": "'md'",
        "description": "Space between slides: 'none' | 'xs' | 'sm' | 'md' | 'lg'."
      },
      {
        "name": "arrows",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Prev and next buttons; hidden when there is nothing to scroll."
      },
      {
        "name": "dots",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Dot navigation under the track."
      },
      {
        "name": "autoplay",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Advance on a timer, paused on hover, focus and reduced motion."
      },
      {
        "name": "interval",
        "type": "number",
        "defaultValue": "5000",
        "description": "Autoplay interval in milliseconds."
      },
      {
        "name": "loop",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Wrap from the last slide to the first."
      },
      {
        "name": "radius",
        "type": "Radius",
        "defaultValue": "'lg'",
        "description": "Slide corner rounding: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'."
      },
      {
        "name": "aspect",
        "type": "CarouselAspect",
        "defaultValue": "'auto'",
        "description": "Slide aspect ratio: 'auto' | 'square' | 'video' | 'wide'."
      },
      {
        "name": "showCounter",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Prints '2 / 6' in a polite live region."
      },
      {
        "name": "label",
        "type": "string",
        "defaultValue": "'Carousel'",
        "description": "Accessible name of the region."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <section> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "aria-roledescription='carousel' on the region and 'slide' on each slide, each slide labelled by its own label or 'n of m'.",
      "The arrows are buttons with names ('Previous slide', 'Next slide') and are disabled at the ends unless loop is on.",
      "Autoplay pauses on hover, on focus and under prefers-reduced-motion, and never advances a single-slide carousel.",
      "The track is a focusable native scroll container, so it is keyboard-scrollable without pointer maths.",
      "The counter is aria-live='polite' and the dots carry aria-current."
    ],
    "notes": [
      "An empty slides array renders a dashed placeholder reading 'No slides yet.'",
      "Arrows and dots only render when there is more than one slide.",
      "slidesPerView and gap are CSS variables (--cr-per, --cr-gap), so fractional peek layouts work without a hard-coded gap.",
      "Dots are hidden while the track is being dragged by the browser's own scrolling; index follows the nearest slide on scroll.",
      "The scrollbar is hidden with [scrollbar-width:none]."
    ],
    "dataShape": "export type Slide = {\n  id: string;\n  content: React.ReactNode;\n  /** Alt text or a caption for the slide. */\n  label?: string;\n};",
    "presets": {
      "default": {
        "slidesPerView": 1,
        "gap": "md",
        "arrows": true,
        "dots": true,
        "autoplay": false,
        "loop": false,
        "aspect": "auto",
        "showCounter": false
      },
      "multi": {
        "slidesPerView": 2,
        "gap": "md",
        "arrows": true,
        "dots": true,
        "autoplay": false,
        "loop": false,
        "aspect": "video",
        "showCounter": false
      },
      "peek": {
        "slidesPerView": 1.5,
        "gap": "sm",
        "arrows": false,
        "dots": true,
        "autoplay": false,
        "loop": false,
        "aspect": "video",
        "showCounter": true
      }
    }
  },
  {
    "slug": "lightbox",
    "name": "Lightbox",
    "category": "Media",
    "status": "new",
    "since": "0.2.0",
    "summary": "Full-screen image viewer with zoom, pan, arrows, captions and a thumbnail strip.",
    "overview": "Click a thumbnail, get the image full screen. A native `<dialog>` supplies the top layer, the focus trap and Escape; the image is contained with a zoom transform, the wheel or the buttons zoom, pointer drag pans, and the arrows or the arrow keys move through the set. The component takes an array of images and an index and never owns the data — `open` is required and controlled.",
    "whenToUse": [
      "Galleries where detail matters: property photos, product shots and documents.",
      "Any image grid where clicking should not navigate away.",
      "Not for a single image — just link to it.",
      "Not when images are decorative and small."
    ],
    "client": true,
    "angularFile": "lightbox.component.ts",
    "exports": [
      "Lightbox",
      "LightboxImage"
    ],
    "props": [
      {
        "name": "images",
        "type": "LightboxImage[]",
        "defaultValue": "[]",
        "description": "The set. Shape below."
      },
      {
        "name": "index",
        "type": "number",
        "defaultValue": "0",
        "description": "Current image, clamped to the set."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled visibility. Required — the component opens and closes a native dialog."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called on close: Escape, the close button, or a click on the backdrop."
      },
      {
        "name": "onIndexChange",
        "type": "(index: number) => void",
        "description": "Called when the image changes, wrapping at the ends."
      },
      {
        "name": "zoom",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Enables zoom and pan: wheel, the + and − buttons, and the +, -, 0 keys."
      },
      {
        "name": "maxZoom",
        "type": "number",
        "defaultValue": "4",
        "description": "Upper zoom limit, in multiples of 100%."
      },
      {
        "name": "thumbnails",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the thumbnail strip; only rendered when there is more than one image."
      },
      {
        "name": "caption",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Shows the current image's caption when it has one."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      }
    ],
    "accessibility": [
      "A native <dialog> opened with showModal(): it traps focus, sits in the top layer and closes on Escape (routed through onOpenChange).",
      "The image has real alt text; the counter is a polite live region and the arrow keys change the image.",
      "The zoom controls are named buttons with a readable percentage, and a zoomed image can be panned with the pointer.",
      "The close button is the first focusable element, so Escape and Enter both get the user out; the backdrop is clickable too.",
      "Thumbnails are labelled 'Show image 3' and the current one is marked with aria-current."
    ],
    "notes": [
      "Returns null when there is no current image, so an empty images array renders nothing.",
      "While open the component sets body overflow hidden and restores the previous value on close.",
      "Wheel zoom is skipped below 768 px, where pinch zoom already exists.",
      "Zoom resets to 100% and the pan offset resets whenever the image or the open state changes.",
      "A failed image shows 'This image could not be loaded.' with the alt text instead of a broken frame; a spinner shows until load."
    ],
    "dataShape": "export type LightboxImage = {\n  id: string;\n  src: string;\n  alt: string;\n  caption?: string;\n  width?: number;\n  height?: number;\n};",
    "presets": {
      "default": {
        "zoom": false,
        "thumbnails": false,
        "caption": true,
        "index": 0
      },
      "thumbnails": {
        "zoom": false,
        "thumbnails": true,
        "caption": true,
        "index": 0
      },
      "zoom": {
        "zoom": true,
        "maxZoom": 4,
        "thumbnails": false,
        "caption": true,
        "index": 0
      }
    }
  },
  {
    "slug": "chat-box",
    "name": "Chat Box",
    "category": "Chat",
    "status": "new",
    "since": "0.2.0",
    "summary": "Full conversation surface: message list, composer, typing indicator and scroll rules.",
    "overview": "The chat surface: a scrollable message list, a composer that grows with the text, a typing row and the scroll rules that make chat feel right — pinned to the bottom when the user is at the bottom, a jump-to-latest button when they are not. Messages are data; the component renders sides, statuses and attachments through MessageBubble, and groups consecutive messages from the same author.",
    "whenToUse": [
      "Support chat, an AI assistant panel or a team thread.",
      "Any two-party conversation inside a product.",
      "Not for a comment thread on a document — use a List of Message Bubbles.",
      "Not for full messaging with read receipts across many people; that needs its own data layer."
    ],
    "client": true,
    "angularFile": "chat-box.component.ts",
    "exports": [
      "ChatBox",
      "ChatMessage"
    ],
    "props": [
      {
        "name": "messages",
        "type": "ChatMessage[]",
        "defaultValue": "[]",
        "description": "The conversation. Shape below."
      },
      {
        "name": "onSend",
        "type": "(text: string) => void",
        "description": "Called with the trimmed composer text; the draft is cleared afterwards."
      },
      {
        "name": "onAttach",
        "type": "(files: File[]) => void",
        "description": "Called with the chosen files; the attach button renders only when this is passed."
      },
      {
        "name": "me",
        "type": "string",
        "defaultValue": "'me'",
        "description": "Author id treated as the current user; those messages go out on the right."
      },
      {
        "name": "typing",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows the typing indicator."
      },
      {
        "name": "typingLabel",
        "type": "string",
        "defaultValue": "'Typing...'",
        "description": "Indicator text."
      },
      {
        "name": "placeholder",
        "type": "string",
        "defaultValue": "'Write a message...'",
        "description": "Composer placeholder, also used as the textarea's aria-label."
      },
      {
        "name": "header",
        "type": "React.ReactNode",
        "description": "Slot above the list: avatar, name, status."
      },
      {
        "name": "height",
        "type": "number | string",
        "defaultValue": "480",
        "description": "Panel height. A number is pixels."
      },
      {
        "name": "radius",
        "type": "Radius",
        "defaultValue": "'lg'",
        "description": "Panel corner rounding."
      },
      {
        "name": "maxLength",
        "type": "number",
        "defaultValue": "2000",
        "description": "Composer character cap, with a counter past 80% of the cap."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Read-only view of the thread: the composer is replaced by a line saying so."
      },
      {
        "name": "emptyState",
        "type": "React.ReactNode",
        "description": "Shown when there are no messages; defaults to 'No messages yet. Say hello.'"
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "The message list is role='log' with aria-live='polite' and aria-label='Conversation', so new messages are announced and old ones are not re-read.",
      "Enter sends and Shift+Enter adds a line; the send button is a named button that is disabled while the draft is empty.",
      "The typing indicator is a polite live region and stops when the other side stops typing.",
      "The attach control is a labelled file input with an sr-only 'Attach files'; attachments are links with names, not icon-only buttons."
    ],
    "notes": [
      "Auto-scroll only while the user is pinned to the bottom (within 48 px); scrolling up reveals the jump-to-latest button instead of yanking them down.",
      "Consecutive messages from the same author are grouped: the author name shows on the first, the avatar on the last, and only the last bubble gets a tail.",
      "The composer grows to 128 px and then scrolls; the counter appears once the draft passes 80% of maxLength.",
      "The component renders message text only — sanitise at the call site if markdown is needed.",
      "height and radius go through the --cb-* CSS variables."
    ],
    "dataShape": "export type ChatMessage = {\n  id: string;\n  authorId: string;\n  authorName?: string;\n  avatar?: string;\n  content: string;\n  /** Already formatted, e.g. '10:42'. */\n  time?: string;\n  status?: 'sending' | 'sent' | 'failed';\n  attachments?: { name: string; url: string; size?: number }[];\n};",
    "presets": {
      "default": {
        "height": 480,
        "radius": "lg",
        "maxLength": 2000,
        "typing": false,
        "disabled": false
      },
      "compact": {
        "height": 360,
        "radius": "md",
        "maxLength": 500,
        "typing": false,
        "disabled": false
      },
      "panel": {
        "height": 600,
        "radius": "lg",
        "maxLength": 2000,
        "typing": true,
        "disabled": false
      }
    }
  },
  {
    "slug": "message-bubble",
    "name": "Message Bubble",
    "category": "Chat",
    "status": "new",
    "since": "0.2.0",
    "summary": "A single chat message with author, avatar, tail, timestamp and delivery status.",
    "overview": "The atom inside Chat Box and Chat Widget, exported separately because comment threads, activity notes and AI answers all need the same bubble. It is a pure function of its props, so it renders on the server. `side` decides alignment and colour, `status` prints a word rather than a tick, and a `system` side renders a centred pill with no bubble at all.",
    "whenToUse": [
      "Anywhere a single message is rendered outside a full chat surface.",
      "Comment threads and review notes.",
      "Not for whole conversations — use Chat Box, which owns the list, scroll and composer."
    ],
    "client": false,
    "angularFile": "message-bubble.component.ts",
    "exports": [
      "MessageBubble",
      "Attachment",
      "MessageBubbleSide",
      "MessageBubbleStatus"
    ],
    "props": [
      {
        "name": "content",
        "type": "string",
        "description": "Message text. Rendered as text, never as HTML. Required."
      },
      {
        "name": "author",
        "type": "string",
        "description": "Sender name, shown in group threads when showAuthor is on."
      },
      {
        "name": "avatar",
        "type": "string",
        "description": "Avatar image URL; drawn only on incoming bubbles and marked decorative."
      },
      {
        "name": "side",
        "type": "'incoming' | 'outgoing' | 'system'",
        "defaultValue": "'incoming'",
        "description": "Which side and colour; 'system' renders a centred pill instead of a bubble."
      },
      {
        "name": "time",
        "type": "string",
        "description": "Pre-formatted timestamp, e.g. '10:42'."
      },
      {
        "name": "status",
        "type": "'sending' | 'sent' | 'failed'",
        "description": "Delivery state, printed as a word under the bubble."
      },
      {
        "name": "attachments",
        "type": "Attachment[]",
        "description": "Files sent with the message, as links with their size. Shape below."
      },
      {
        "name": "showAuthor",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Prints the author name above the bubble."
      },
      {
        "name": "tail",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Rounded corner on the sender's side."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root <div> — id, aria-*, data-*."
      }
    ],
    "accessibility": [
      "Side is visual; the meaning comes from the author name and the log's live region, not from colour.",
      "The bubble is text, so a screen reader reads it in order — do not split a sentence across bubbles.",
      "Status is a word ('sending', 'sent', 'failed, retry'), not a coloured tick alone.",
      "Avatar images have empty alt and aria-hidden, because the author name is already in the text."
    ],
    "notes": [
      "Attachment sizes are humanised to B, KB or MB.",
      "A system message ignores side styling, time and status and renders a centred pill.",
      "Long unbroken strings wrap because the bubble uses break-words; the bubble is capped at 78% of its container.",
      "Do not render HTML from the content; sanitise at the call site if markdown is needed."
    ],
    "dataShape": "export type Attachment = {\n  name: string;\n  url: string;\n  size?: number;\n};",
    "presets": {
      "incoming": {
        "side": "incoming",
        "tail": true,
        "showAuthor": true
      },
      "outgoing": {
        "side": "outgoing",
        "tail": true,
        "status": "sent"
      },
      "system": {
        "side": "system"
      }
    }
  },
  {
    "slug": "chat-widget",
    "name": "Chat Widget",
    "category": "Chat",
    "status": "new",
    "since": "0.2.0",
    "summary": "Floating launcher bubble that opens a chat panel in the corner of the page.",
    "overview": "The support bubble in the corner: a button that opens a panel containing a Chat Box, with an unread count, a teaser message, a position prop and a bubble or pill launcher. It owns placement and open state; the conversation is whatever you pass as children. Focus moves into the panel on open and back to the launcher on close, and below 640 px the panel goes full screen.",
    "whenToUse": [
      "Support or sales chat on a marketing site.",
      "An AI assistant available on every page.",
      "Not inside an app that already has a chat panel.",
      "Not two widgets on one page."
    ],
    "client": true,
    "angularFile": "chat-widget.component.ts",
    "exports": [
      "ChatWidget"
    ],
    "childrenLabel": "Chat Box",
    "props": [
      {
        "name": "children",
        "type": "React.ReactNode",
        "description": "Panel content, usually a Chat Box."
      },
      {
        "name": "title",
        "type": "string",
        "defaultValue": "'Chat with us'",
        "description": "Panel header, also the dialog's aria-label."
      },
      {
        "name": "subtitle",
        "type": "string",
        "description": "Header second line."
      },
      {
        "name": "position",
        "type": "'bottom-right' | 'bottom-left'",
        "defaultValue": "'bottom-right'",
        "description": "Which corner the launcher and panel sit in."
      },
      {
        "name": "open",
        "type": "boolean",
        "description": "Controlled open state. Leave undefined to let the component hold it."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Open on first render."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "description": "Called on toggle."
      },
      {
        "name": "unread",
        "type": "number",
        "defaultValue": "0",
        "description": "Badge count on the launcher; caps at '9+'."
      },
      {
        "name": "teaser",
        "type": "string",
        "description": "Message card text, shown after a delay while the panel is closed."
      },
      {
        "name": "teaserDelay",
        "type": "number",
        "defaultValue": "4000",
        "description": "Milliseconds before the teaser shows."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Panel width: 340, 380 or 420 px."
      },
      {
        "name": "variant",
        "type": "'bubble' | 'pill'",
        "defaultValue": "'bubble'",
        "description": "Round launcher, or a wide launcher with a 'Chat with us' label."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      }
    ],
    "accessibility": [
      "The launcher is a button with aria-expanded and aria-controls pointing at the panel, and its label states the unread count ('Open chat, 3 unread messages').",
      "The panel is role='dialog' labelled by the title and receives focus on open; closing returns focus to the launcher.",
      "Escape closes the panel.",
      "The teaser card offers explicit 'Open chat' and 'Dismiss' buttons rather than a timed-only prompt.",
      "The unread badge is aria-hidden, because the launcher's label already carries the count."
    ],
    "notes": [
      "The root is position: fixed at bottom-4 with z-50, so render it once at the layout level, not per page section.",
      "It has no ...props spread: the component owns the fixed positioning and only takes the props above.",
      "The panel is 520 px tall and capped at 100dvh minus 2rem; below the sm breakpoint it becomes fixed full screen.",
      "The teaser appears once after teaserDelay and is dismissed as soon as the panel is opened.",
      "variant='pill' adds the 'Chat with us' label beside the icon."
    ],
    "presets": {
      "bubble": {
        "position": "bottom-right",
        "size": "md",
        "variant": "bubble",
        "unread": 0,
        "teaserDelay": 4000
      },
      "pill": {
        "position": "bottom-right",
        "size": "md",
        "variant": "pill",
        "unread": 0,
        "teaserDelay": 4000
      },
      "teaser": {
        "position": "bottom-right",
        "size": "md",
        "variant": "bubble",
        "unread": 3,
        "teaserDelay": 4000
      }
    }
  },
  {
    "slug": "hero",
    "name": "Hero",
    "category": "Marketing",
    "status": "new",
    "since": "0.2.0",
    "summary": "Above-the-fold block: eyebrow, headline, subline, two actions, media and social proof.",
    "overview": "The top of a landing page in one component with slots: an eyebrow, an h1, a subline, a primary and a secondary action, a media slot and a row of logos or avatars as proof. Alignment, media position, background treatment and size are props, so the same block covers a split launch page and a centred announcement. `mediaPosition=\"none\"` hides the media slot even when `media` is passed.",
    "whenToUse": [
      "The top of a marketing page, a product launch or a feature landing page.",
      "One hero per page — it owns the page's only h1.",
      "Not inside an app; that is a Page Header."
    ],
    "client": false,
    "angularFile": "hero.component.ts",
    "exports": [
      "Hero"
    ],
    "props": [
      {
        "name": "eyebrow",
        "type": "string",
        "description": "Small label above the headline. Rendered as a paragraph, not a heading."
      },
      {
        "name": "title",
        "type": "string",
        "description": "The headline. Rendered as the page's only h1. Required."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Subline under the headline, two lines maximum."
      },
      {
        "name": "primaryAction",
        "type": "React.ReactNode",
        "description": "Main call to action, usually a Button."
      },
      {
        "name": "secondaryAction",
        "type": "React.ReactNode",
        "description": "Quiet second action."
      },
      {
        "name": "media",
        "type": "React.ReactNode",
        "description": "Screenshot, video or illustration."
      },
      {
        "name": "proof",
        "type": "React.ReactNode",
        "description": "Logos, avatars or a rating line."
      },
      {
        "name": "align",
        "type": "'left' | 'center'",
        "defaultValue": "'left'",
        "description": "Text alignment."
      },
      {
        "name": "mediaPosition",
        "type": "'right' | 'bottom' | 'none'",
        "defaultValue": "'right'",
        "description": "Where the media sits. 'none' hides the slot."
      },
      {
        "name": "tone",
        "type": "'background' | 'surface' | 'gradient'",
        "defaultValue": "'background'",
        "description": "Background treatment."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Vertical padding and headline scale, bridged through --hero-pad and --hero-title."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <section> — id, aria-*, data-*."
      },
      {
        "name": "headingLevel",
        "type": "1 | 2 | 3 | 4 | 5 | 6",
        "defaultValue": "1",
        "description": "Heading level for the title — use 2 when the hero sits under another h1."
      }
    ],
    "accessibility": [
      "One h1 per page and this is it; the eyebrow is a paragraph, not a heading.",
      "Text stays left-aligned by default — centred paragraphs over three lines are hard to read.",
      "The media slot needs real alt text, or aria-hidden when it is decorative.",
      "Buttons in the action row are in reading order: primary first."
    ],
    "notes": [
      "A gradient built from a token with an alpha modifier needs the token to be a plain colour; the gradient uses color-mix over var(--primary), so do not override --primary with an rgba string.",
      "Do not stack two heroes on one page; the second one has no h1 to give.",
      "Large display type must not overflow: text-balance plus a max width keeps headlines to three lines."
    ],
    "presets": {
      "split": {
        "align": "left",
        "mediaPosition": "right",
        "tone": "background",
        "size": "md"
      },
      "centered": {
        "align": "center",
        "mediaPosition": "bottom",
        "tone": "gradient",
        "size": "lg"
      },
      "stacked": {
        "align": "left",
        "mediaPosition": "none",
        "tone": "surface",
        "size": "sm"
      }
    }
  },
  {
    "slug": "pricing-card",
    "name": "Pricing Card",
    "category": "Marketing",
    "status": "new",
    "since": "0.2.0",
    "summary": "Plan card with price, period, a feature list that marks included and missing rows, and a CTA.",
    "overview": "One plan: name, price, period, a short pitch, a feature list that distinguishes included from missing, and a call to action. The featured plan gets a ring and a badge from one prop, so three cards on a page stay in sync. `current` marks the plan the user is already on, in words as well as colour.",
    "whenToUse": [
      "Pricing pages with two to four plans.",
      "Upgrade screens inside an app.",
      "More than four plans — group them or use a comparison table instead."
    ],
    "client": false,
    "angularFile": "pricing-card.component.ts",
    "exports": [
      "PricingCard",
      "PricingFeature"
    ],
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "Plan name. Rendered as an h3. Required."
      },
      {
        "name": "price",
        "type": "string | number",
        "description": "Amount, pre-formatted or numeric. Required."
      },
      {
        "name": "period",
        "type": "string",
        "defaultValue": "'/month'",
        "description": "Billing period suffix. Pass an empty string to hide it."
      },
      {
        "name": "originalPrice",
        "type": "string",
        "description": "Strike-through price for a discount."
      },
      {
        "name": "description",
        "type": "string",
        "description": "One line under the name."
      },
      {
        "name": "features",
        "type": "PricingFeature[]",
        "defaultValue": "[]",
        "description": "Feature rows. A row with included: false renders a muted cross."
      },
      {
        "name": "cta",
        "type": "React.ReactNode",
        "description": "The action, usually a Button."
      },
      {
        "name": "footnote",
        "type": "string",
        "description": "Small line under the CTA."
      },
      {
        "name": "featured",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Ring, badge and a raised shadow."
      },
      {
        "name": "badge",
        "type": "string",
        "defaultValue": "'Popular'",
        "description": "Text of the featured badge."
      },
      {
        "name": "current",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Marks the plan the user is on."
      },
      {
        "name": "radius",
        "type": "'none' | 'md' | 'lg' | 'xl' | number",
        "defaultValue": "'xl'",
        "description": "Corner rounding, bridged through --pc-radius."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLDivElement>",
        "description": "Everything else goes to the root div."
      }
    ],
    "accessibility": [
      "The feature list marks inclusion with a glyph and a muted colour, never colour alone.",
      "The badge is positioned outside the flow, so the card's reading order is unchanged.",
      "'Current plan' is stated in words; its CTA should read 'Manage' or be disabled.",
      "The price sits in its own element, so a screen reader reads it as one value."
    ],
    "notes": [
      "A strike-through price without the discounted one in the same row reads as a mistake.",
      "Keep the feature order identical across cards so they can be compared.",
      "The featured ring is a ring, not a wider border, so the card does not shift by a pixel."
    ],
    "dataShape": "export type PricingFeature = {\n  label: string;\n  included?: boolean; // false renders a muted cross\n  note?: string;      // e.g. 'up to 5 seats'\n}",
    "presets": {
      "standard": {
        "featured": false,
        "current": false,
        "radius": "xl"
      },
      "highlight": {
        "featured": true,
        "current": false,
        "radius": "xl"
      },
      "current-plan": {
        "featured": false,
        "current": true,
        "radius": "xl"
      }
    }
  },
  {
    "slug": "feature-grid",
    "name": "Feature Grid",
    "category": "Marketing",
    "status": "new",
    "since": "0.2.0",
    "summary": "Two to four column grid of icon, title and description blocks with an optional heading.",
    "overview": "The 'why us' section: a heading, an optional subline and a grid of small blocks, each with an icon tile, a title and two lines. Column count, gap, alignment and block layout are props; the blocks are an array, so the same component powers a three-up and a six-up layout. With an empty array it renders a designed empty state instead of a hole.",
    "whenToUse": [
      "Marketing pages that explain three to nine benefits.",
      "A settings or onboarding page listing capabilities.",
      "More than nine blocks — group them into themes; when each item needs a screenshot, use a card grid."
    ],
    "client": false,
    "angularFile": "feature-grid.component.ts",
    "exports": [
      "FeatureGrid"
    ],
    "props": [
      {
        "name": "heading",
        "type": "string",
        "description": "Section title. Rendered as an h2."
      },
      {
        "name": "subheading",
        "type": "string",
        "description": "Line under the heading."
      },
      {
        "name": "features",
        "type": "FeatureBlock[]",
        "defaultValue": "[]",
        "description": "The blocks. An empty array renders an empty state."
      },
      {
        "name": "columns",
        "type": "2 | 3 | 4",
        "defaultValue": "3",
        "description": "Columns on desktop; always one column on mobile."
      },
      {
        "name": "variant",
        "type": "'default' | 'inline' | 'bordered'",
        "defaultValue": "'default'",
        "description": "Block layout: icon above the text, icon left, or each block in a card."
      },
      {
        "name": "gap",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Space between blocks, bridged through --fg-gap."
      },
      {
        "name": "align",
        "type": "'left' | 'center'",
        "defaultValue": "'left'",
        "description": "Text alignment inside a block."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <section>."
      }
    ],
    "accessibility": [
      "The section heading is h2 and each block title is h3, so the outline is navigable.",
      "Icons are aria-hidden; the title carries the meaning.",
      "A linked block is a single anchor, so it is one tab stop, not one per child.",
      "Centred text is meant for short descriptions; longer copy stays left-aligned."
    ],
    "notes": [
      "Descriptions are clamped to two lines so a three-column grid stays even.",
      "Column classes are written out, never built from a template string — Tailwind cannot see those.",
      "An icon tile without a token background disappears in light mode; the tile always uses the primary tint."
    ],
    "dataShape": "export type FeatureBlock = {\n  icon?: React.ReactNode;\n  title: string;\n  description?: string;\n  href?: string;\n}",
    "presets": {
      "three-up": {
        "columns": 3,
        "variant": "default",
        "gap": "md",
        "align": "left"
      },
      "bordered-four": {
        "columns": 4,
        "variant": "bordered",
        "gap": "lg",
        "align": "center"
      },
      "inline-two": {
        "columns": 2,
        "variant": "inline",
        "gap": "sm",
        "align": "left"
      }
    }
  },
  {
    "slug": "testimonial",
    "name": "Testimonial",
    "category": "Marketing",
    "status": "new",
    "since": "0.2.0",
    "summary": "Quote card with author, role, company, avatar and an optional rating and logo.",
    "overview": "Social proof in the smallest honest form: a quote, who said it, where they work and a link if there is one. Card, large-quote and compact variants, a rating slot and a company logo slot. No invented testimonials — the component only renders what you pass.",
    "whenToUse": [
      "Landing pages and pricing pages.",
      "Case study sidebars and logo strips (compact).",
      "Not for quotes longer than about 60 words — use a case study block. An anonymous quote is worth nothing."
    ],
    "client": false,
    "angularFile": "testimonial.component.ts",
    "exports": [
      "Testimonial"
    ],
    "props": [
      {
        "name": "quote",
        "type": "string",
        "description": "The quote text. Required."
      },
      {
        "name": "author",
        "type": "string",
        "description": "Person's name. Required."
      },
      {
        "name": "role",
        "type": "string",
        "description": "Job title."
      },
      {
        "name": "company",
        "type": "string",
        "description": "Company name."
      },
      {
        "name": "avatar",
        "type": "string",
        "description": "Avatar image URL. Initials are shown when it is missing."
      },
      {
        "name": "rating",
        "type": "number",
        "description": "0 to 5; renders a star row with an accessible name."
      },
      {
        "name": "logo",
        "type": "React.ReactNode",
        "description": "Company logo slot, aligned to the end of the author row."
      },
      {
        "name": "href",
        "type": "string",
        "description": "Link to the full case study. The quote becomes the link."
      },
      {
        "name": "variant",
        "type": "'card' | 'quote' | 'compact'",
        "defaultValue": "'card'",
        "description": "Layout."
      },
      {
        "name": "className",
        "type": "string",
        "defaultValue": "''",
        "description": "Appended last so it wins."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes<HTMLElement>",
        "description": "Everything else goes to the root <figure>."
      }
    ],
    "accessibility": [
      "Markup is figure / blockquote / figcaption, so the attribution belongs to the quote.",
      "The star row is role=\"img\" with an aria-label of 'Rated N out of 5'; the stars themselves are aria-hidden.",
      "The avatar is decorative (alt=\"\") because the name is in the figcaption beside it.",
      "A linked quote is a single anchor with a visible focus ring, so it is one tab stop."
    ],
    "notes": [
      "The quote is rendered verbatim; do not add quotation marks around it.",
      "Use the compact variant only for a one-line quote in a logo strip.",
      "`role` is the person's job title (as in the plan's data shape), not an ARIA role: it is destructured out of `...props`, so the root <figure> keeps its default role."
    ],
    "presets": {
      "card": {
        "variant": "card"
      },
      "quote": {
        "variant": "quote"
      },
      "compact": {
        "variant": "compact"
      }
    }
  }
];

export const categories: Category[] = [
  'Foundation',
  'Layout',
  'Forms',
  'Feedback',
  'Navigation',
  'Data',
  'Media',
  'Chat',
  'Marketing',
];

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}

export function getComponentsByCategory() {
  return categories
    .map((category) => ({
      category,
      items: components.filter((component) => component.category === category),
    }))
    .filter((group) => group.items.length > 0);
}

export const stats = {
  components: components.length,
  variants: components.length * 3,
  frameworks: 2,
  dependencies: 0,
};
