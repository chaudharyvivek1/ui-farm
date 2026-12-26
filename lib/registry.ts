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
    "summary": "Small status label with seven tones and an optional dot.",
    "overview": "Use a badge for state that belongs to an item — plan, status, category, count. It is not a button and should never be the only way to see important information.",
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
        "name": "dot",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a leading status dot in the current colour."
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
        "dot": true
      },
      "outline": {
        "variant": "outline",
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
    "summary": "Image with an initials fallback and an optional status dot.",
    "overview": "Falls back to initials when no image is set or the image fails to load, so a broken URL never leaves a hole in the layout. Sizes are fixed so rows of avatars stay aligned.",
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
        "name": "name",
        "type": "string",
        "description": "Full name; the first two words become the initials."
      },
      {
        "name": "alt",
        "type": "string",
        "description": "Alt text. Defaults to the name."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "32px, 40px or 56px."
      },
      {
        "name": "tone",
        "type": "'primary' | 'accent' | 'muted'",
        "defaultValue": "'primary'",
        "description": "Background tone of the initials fallback."
      },
      {
        "name": "status",
        "type": "'online' | 'away' | 'offline'",
        "description": "Adds a status dot with a surface ring."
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
    "summary": "Horizontal or vertical rule, optionally with a centred label.",
    "overview": "A hairline in the border colour. The labelled form is for splitting two groups of actions or two sign-in options (\"or\").",
    "whenToUse": [
      "Between groups of fields in a long form.",
      "Between \"continue with email\" and OAuth buttons."
    ],
    "angularFile": "separator.component.ts",
    "exports": [
      "Separator"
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
        "description": "Centred label; only used for horizontal separators."
      }
    ],
    "accessibility": [
      "Renders role=\"separator\" with the matching aria-orientation."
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
        "name": "rows",
        "type": "number",
        "defaultValue": "4",
        "description": "Initial visible height."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error border and ring."
      },
      {
        "name": "...props",
        "type": "TextareaHTMLAttributes",
        "description": "Passed to the textarea."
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
    "summary": "Styled native select — mobile pickers and keyboard support included.",
    "overview": "Deliberately a native <select>. It submits with forms, opens the OS picker on mobile and needs no focus trap. For filtering with search, use a command palette pattern instead.",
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
        "description": "label / value / disabled objects."
      },
      {
        "name": "placeholder",
        "type": "string",
        "description": "Rendered as an empty first option."
      },
      {
        "name": "invalid",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Error border and ring."
      },
      {
        "name": "...props",
        "type": "SelectHTMLAttributes",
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
    "summary": "On/off toggle that applies immediately, with label and description.",
    "overview": "Use a switch for settings that take effect as soon as they are flipped. If the change needs a Save button, use a checkbox instead — the control should match the behaviour.",
    "whenToUse": [
      "Preferences: notifications, dark mode, auto-renew.",
      "Admin toggles where the change is applied instantly."
    ],
    "client": true,
    "angularFile": "switch.component.ts",
    "exports": [
      "Switch"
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
        "description": "Visible label next to the control."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Muted second line."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'md'",
        "description": "Track and knob size."
      }
    ],
    "accessibility": [
      "role=\"switch\" with aria-checked, so screen readers announce on/off rather than pressed.",
      "Reachable and operable with Space and Enter; the focus ring is visible.",
      "The label is rendered outside the button — pass aria-label if you use the control without a visible label."
    ]
  },
  {
    "slug": "checkbox",
    "name": "Checkbox",
    "category": "Forms",
    "status": "existing",
    "summary": "Custom-painted checkbox with label, description and indeterminate state.",
    "overview": "A real <input type=\"checkbox\"> with `appearance-none` and a painted tick, so forms, labels and keyboard behaviour keep working while the look matches the theme. `indeterminate` is for \"select all\" headers.",
    "whenToUse": [
      "Multi-select lists and filters.",
      "Consent and \"remember me\" rows where nothing happens until submit."
    ],
    "client": true,
    "angularFile": "checkbox.component.ts",
    "exports": [
      "Checkbox"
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
        "description": "Shows a dash instead of a tick."
      },
      {
        "name": "...props",
        "type": "InputHTMLAttributes",
        "description": "checked, defaultChecked, onChange, name, value."
      }
    ],
    "accessibility": [
      "Native checkbox semantics are preserved — no ARIA to get wrong.",
      "The label is tied to the input with htmlFor/id generated by useId.",
      "The tick SVG is aria-hidden; state is exposed by the input itself."
    ]
  },
  {
    "slug": "label",
    "name": "Label",
    "category": "Forms",
    "status": "existing",
    "summary": "Form label with a required marker and an optional right-side hint.",
    "overview": "A small component that keeps every field label consistent: same size, same weight, required asterisk in the danger colour, and a muted hint aligned to the right.",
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
        "description": "Appends a red asterisk."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Muted text aligned to the right."
      },
      {
        "name": "htmlFor",
        "type": "string",
        "description": "Id of the field it labels."
      }
    ],
    "accessibility": [
      "Always point htmlFor at the field id.",
      "The asterisk is aria-hidden — also set `required` on the input so assistive tech knows."
    ],
    "childrenLabel": "Work email",
    "presets": {
      "required": {
        "required": true
      }
    }
  },
  {
    "slug": "text-input",
    "name": "Text Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Text field with character filtering, casing transforms, a counter and a clear button.",
    "overview": "The field you reach for most often. `allowed` drops characters that should never reach your state (letters only for a name, digits only for a PIN), and `transform` fixes casing as the user types — so \"vivek chaudhary\" becomes \"Vivek Chaudhary\" without a separate cleanup pass. Everything else is the same visual language as Input, with label, hint and error built in.",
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
        "name": "label / hint / error",
        "type": "string",
        "description": "Built-in field chrome. Error also switches the control to its invalid style."
      },
      {
        "name": "allowed",
        "type": "'any' | 'alpha' | 'alphanumeric' | 'digits'",
        "defaultValue": "'any'",
        "description": "Characters kept while typing."
      },
      {
        "name": "transform",
        "type": "'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim'",
        "defaultValue": "'none'",
        "description": "Casing applied on every keystroke."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "string / string / (value: string) => void",
        "description": "Controlled or uncontrolled. The callback always receives the cleaned value."
      },
      {
        "name": "maxLength / showCount",
        "type": "number / boolean",
        "description": "Hard limit, and an optional \"12 / 60\" counter."
      },
      {
        "name": "clearable",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Adds a clear button once there is a value."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "defaultValue": "'md'",
        "description": "Control height and text size."
      }
    ],
    "accessibility": [
      "The label is tied to the input with a generated id; the error line is announced with role=\"alert\".",
      "aria-invalid is set from `error` or `invalid` — no need to remember it separately.",
      "Filtering happens on input, so the value never briefly contains characters you would have to reject later."
    ]
  },
  {
    "slug": "number-input",
    "name": "Number Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Integer or float field with min/max clamping, decimals, steppers and grouped thousands.",
    "overview": "Keeps the raw string while you type — so \"12.\", \"-\" and \"0.5\" are all typeable — then normalises on blur: clamps to min/max, rounds to the number of decimals you asked for, and re-groups thousands. `decimals={0}` is an integer field, `decimals={2}` a float field. Arrow keys and the optional stepper buttons move by `step`.",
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
        "name": "decimals",
        "type": "number",
        "defaultValue": "0",
        "description": "Digits after the point. 0 makes it an integer field."
      },
      {
        "name": "min / max",
        "type": "number",
        "description": "Bounds applied on blur and to the stepper."
      },
      {
        "name": "step",
        "type": "number",
        "defaultValue": "1",
        "description": "Amount added by the stepper buttons and arrow keys."
      },
      {
        "name": "allowNegative",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Allows a leading minus."
      },
      {
        "name": "thousandSeparator / indianGrouping",
        "type": "boolean / boolean",
        "defaultValue": "false / true",
        "description": "Groups digits while the field is not focused."
      },
      {
        "name": "stepper",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows − and + buttons."
      },
      {
        "name": "prefix / suffix",
        "type": "string",
        "description": "Unit shown inside the field, e.g. \"kg\" or \"%\"."
      },
      {
        "name": "onValueChange",
        "type": "(value: number | null) => void",
        "description": "Receives a number, or null when the field is empty."
      }
    ],
    "accessibility": [
      "inputMode=\"numeric\" or \"decimal\" opens the right keypad on mobile.",
      "Arrow Up and Arrow Down step the value, matching native number inputs.",
      "Stepper buttons are tabindex=\"-1\" so they do not add two stops to the tab order."
    ],
    "notes": [
      "The value is only clamped on blur, so typing \"150\" into a max-100 field is not fought keystroke by keystroke."
    ]
  },
  {
    "slug": "currency-input",
    "name": "Currency Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Money field — two decimals, grouped thousands and a currency symbol.",
    "overview": "A NumberInput with the settings that are almost always right for money: two decimals, Indian grouping, no negatives, and the symbol rendered inside the field. Pass `symbol` for a different currency and `allowNegative` for refunds or adjustments.",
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
        "defaultValue": "'₹'",
        "description": "Currency symbol shown inside the field."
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
        "description": "Allows a minus for refunds and adjustments."
      },
      {
        "name": "label / hint / error",
        "type": "string",
        "description": "Inherited from NumberInput."
      },
      {
        "name": "onValueChange",
        "type": "(value: number | null) => void",
        "description": "Receives the parsed amount."
      }
    ],
    "accessibility": [
      "The symbol is decorative; the accessible name comes from the label.",
      "Grouped thousands are only shown while the field is blurred, so the caret never jumps mid-typing."
    ]
  },
  {
    "slug": "phone-input",
    "name": "Phone Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Ten-digit mobile field with a country code and live grouping.",
    "overview": "Digits only, capped at ten, shown as 98765 43210 while typing, with the country code as a fixed prefix. The value handed back is the raw ten digits — what a backend usually stores — while the display stays readable.",
    "whenToUse": [
      "Sign-up, OTP and enquiry forms for Indian numbers.",
      "Anywhere a phone number is captured and later used for SMS."
    ],
    "client": true,
    "angularFile": "phone-input.component.ts",
    "exports": [
      "PhoneInput"
    ],
    "props": [
      {
        "name": "countryCode",
        "type": "string",
        "defaultValue": "'+91'",
        "description": "Prefix shown on the left."
      },
      {
        "name": "length",
        "type": "number",
        "defaultValue": "10",
        "description": "Digits accepted after the prefix."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "string / string / (digits: string) => void",
        "description": "The callback receives ten raw digits."
      },
      {
        "name": "label / hint / error",
        "type": "string",
        "description": "Built-in field chrome."
      }
    ],
    "accessibility": [
      "type=\"tel\" and inputMode=\"numeric\" give the phone keypad and the right autofill.",
      "The country code is plain text next to the field, so screen readers read it once."
    ]
  },
  {
    "slug": "password-input",
    "name": "Password Input",
    "category": "Forms",
    "status": "existing",
    "summary": "Password field with a show/hide toggle and an optional strength meter.",
    "overview": "A password field that lets people check what they typed, which is the single biggest cause of failed sign-ups. The strength meter is a hint computed from length and character variety — it is not a policy, and the real rules belong on the server.",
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
        "name": "showStrength",
        "type": "boolean",
        "defaultValue": "false",
        "description": "Shows a five-step strength meter under the field."
      },
      {
        "name": "autoComplete",
        "type": "string",
        "defaultValue": "'current-password'",
        "description": "Use \"new-password\" on sign-up so managers offer a generated password."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "string / string / (value: string) => void",
        "description": "Controlled or uncontrolled."
      },
      {
        "name": "label / hint / error",
        "type": "string",
        "description": "Built-in field chrome."
      }
    ],
    "accessibility": [
      "The toggle is a button with aria-pressed and a label that changes between Show and Hide.",
      "The strength meter is decorative; the text label carries the meaning."
    ],
    "notes": [
      "The meter is a heuristic. Enforce length, breach checks and reuse rules on the server."
    ]
  },
  {
    "slug": "alert",
    "name": "Alert",
    "category": "Feedback",
    "status": "existing",
    "summary": "Inline message with info, success, warning and danger tones.",
    "overview": "For messages that belong in the flow of the page: form-level errors, billing warnings, empty-state explanations. For anything that interrupts, use Dialog instead.",
    "whenToUse": [
      "Validation summary at the top of a form.",
      "A short, persistent note next to the thing it is about."
    ],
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
        "description": "Tone and icon."
      },
      {
        "name": "icon",
        "type": "boolean",
        "defaultValue": "true",
        "description": "Set to false to hide the leading icon."
      }
    ],
    "accessibility": [
      "Danger alerts get role=\"alert\" and are announced immediately; the other tones use role=\"status\" (polite).",
      "The icon is aria-hidden — the title text must say what happened."
    ]
  },
  {
    "slug": "dialog",
    "name": "Dialog",
    "category": "Feedback",
    "status": "existing",
    "summary": "Modal with backdrop, Escape to close and scroll lock.",
    "overview": "A focused interruption: confirmations, short forms, destructive actions. It locks body scroll while open, closes on Escape or backdrop click, and moves focus into the panel. For side panels use a Sheet pattern instead.",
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
        "name": "open / defaultOpen / onOpenChange",
        "type": "boolean / boolean / (open: boolean) => void",
        "description": "Controlled or uncontrolled visibility."
      },
      {
        "name": "dismissOnBackdrop",
        "type": "boolean",
        "defaultValue": "true",
        "description": "DialogContent: close when the backdrop is clicked."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Width and padding of the panel."
      }
    ],
    "notes": [
      "This implementation focuses the panel but does not trap Tab inside it. If your dialog has many focusable elements, add a focus trap (or use <dialog> with showModal) before shipping."
    ],
    "accessibility": [
      "role=\"dialog\" and aria-modal=\"true\", labelled by DialogTitle through a generated id.",
      "Escape closes it; the close button has an aria-label.",
      "Body scroll is restored on unmount."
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
        "description": "Tooltip text. Keep it to one line."
      },
      {
        "name": "side",
        "type": "'top' | 'bottom' | 'left' | 'right'",
        "defaultValue": "'top'",
        "description": "Placement relative to the child."
      },
      {
        "name": "children",
        "type": "ReactElement",
        "description": "A single focusable element."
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
    "summary": "Determinate bar with five tones and an optional value label.",
    "overview": "Shows how far along a known-length task is: uploads, onboarding, quota usage. For unknown duration, use Skeleton or a spinner instead.",
    "whenToUse": [
      "File uploads and multi-step wizards.",
      "Quota and usage meters."
    ],
    "angularFile": "progress.component.ts",
    "exports": [
      "Progress"
    ],
    "props": [
      {
        "name": "value",
        "type": "number",
        "description": "Current value, clamped to 0…max."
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
        "description": "Shows the percentage on the right."
      },
      {
        "name": "label",
        "type": "string",
        "description": "Visible label and accessible name."
      },
      {
        "name": "size",
        "type": "'sm' | 'md'",
        "defaultValue": "'md'",
        "description": "Bar height."
      }
    ],
    "accessibility": [
      "role=\"progressbar\" with aria-valuenow / valuemin / valuemax.",
      "Give it a label — a bare bar tells a screen reader user nothing."
    ]
  },
  {
    "slug": "skeleton",
    "name": "Skeleton",
    "category": "Feedback",
    "status": "existing",
    "summary": "Loading placeholder with block, text, circle and card shapes.",
    "overview": "Match the skeleton to the shape of the content that is coming, so the layout does not jump when data arrives. Prefer a skeleton over a spinner when the final layout is known.",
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
        "description": "Preset shape."
      },
      {
        "name": "lines",
        "type": "number",
        "description": "SkeletonText: number of text lines."
      },
      {
        "name": "className",
        "type": "string",
        "description": "Override width and height."
      }
    ],
    "accessibility": [
      "aria-hidden on every placeholder, so screen readers skip the noise.",
      "Announce loading state in text once per region, e.g. aria-live=\"polite\" \"Loading invoices…\"."
    ]
  },
  {
    "slug": "accordion",
    "name": "Accordion",
    "category": "Navigation",
    "status": "existing",
    "summary": "Collapsible panels, single or multiple open, with proper ARIA wiring.",
    "overview": "Each trigger is a real button with aria-expanded and aria-controls pointing at the panel. Panels use the `hidden` attribute rather than max-height animation, so collapsed content is genuinely removed from the accessibility tree and from find-in-page.",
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
        "description": "Whether several panels can stay open."
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "description": "Panel value(s) open on first render."
      },
      {
        "name": "value / onValueChange",
        "type": "string | string[] / (value: string[]) => void",
        "description": "Controlled mode."
      },
      {
        "name": "title",
        "type": "ReactNode",
        "description": "AccordionItem: trigger text."
      },
      {
        "name": "subtitle",
        "type": "string",
        "description": "AccordionItem: muted second line in the trigger."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "defaultValue": "false",
        "description": "AccordionItem: blocks the trigger."
      }
    ],
    "accessibility": [
      "Trigger is a <button> with aria-expanded; panel has role=\"region\" and a generated id.",
      "Collapsed panels are hidden, so they are skipped by screen readers and page search.",
      "The chevron rotates but is decorative — state is conveyed by aria-expanded."
    ]
  },
  {
    "slug": "tabs",
    "name": "Tabs",
    "category": "Navigation",
    "status": "existing",
    "summary": "Segmented control that swaps one panel of content for another.",
    "overview": "Built on the tablist / tab / tabpanel pattern with roving tabindex: only the active tab is in the tab order, and inactive panels are not rendered at all.",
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
        "name": "value / onValueChange",
        "type": "string / (value: string) => void",
        "description": "Controlled mode."
      },
      {
        "name": "value",
        "type": "string",
        "description": "TabsTrigger / TabsContent: the tab this element belongs to."
      }
    ],
    "accessibility": [
      "role=\"tablist\" / \"tab\" / \"tabpanel\" with aria-selected and aria-controls.",
      "Roving tabindex keeps Tab moving between groups, not between tabs.",
      "Add arrow-key handling if your tabs are the main navigation of a page."
    ]
  },
  {
    "slug": "dropdown-menu",
    "name": "Dropdown Menu",
    "category": "Navigation",
    "status": "existing",
    "summary": "Action menu with sections, shortcuts, destructive items and keyboard support.",
    "overview": "A small menu anchored to a trigger: row actions in a table, an account menu, a \"more\" button. Items can be plain actions, links or destructive actions, and can be grouped under headings with dividers. Escape closes it, arrow keys move between items, and a click outside dismisses it.",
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
        "type": "ReactElement",
        "description": "The element that opens the menu. Receives the click handler and ARIA attributes."
      },
      {
        "name": "items",
        "type": "DropdownItem[]",
        "description": "Flat list: label, onClick, href, icon, danger, disabled, separatorBefore, shortcut."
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
        "description": "Tailwind width class for the panel."
      }
    ],
    "accessibility": [
      "role=\"menu\" / role=\"menuitem\" with aria-haspopup and aria-expanded on the trigger.",
      "Escape closes the menu; Arrow Up and Arrow Down cycle through the enabled items.",
      "Disabled items stay in the DOM with aria-disabled so the menu does not reflow."
    ]
  },
  {
    "slug": "table",
    "name": "Table",
    "category": "Data",
    "status": "existing",
    "summary": "Semantic table with sticky-looking header, row hover and horizontal scroll.",
    "overview": "Thin wrappers over the real table elements so headers, captions and row semantics survive. The outer div scrolls horizontally on small screens instead of squashing the columns.",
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
      "TableCaption"
    ],
    "props": [
      {
        "name": "className",
        "type": "string",
        "description": "Merged onto the element for column widths and alignment."
      },
      {
        "name": "...props",
        "type": "HTMLAttributes",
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
    "summary": "Table driven by columns and rows, with sorting, paging, loading rows and a row-action menu.",
    "overview": "Pass `columns` and `data` and you get a table: headers, alignment, currency and date formatting, badges, click-to-sort, client-side paging, skeleton rows while loading and an empty state. Add `actions` and the last column is built for you — inline buttons for one or two actions, a dropdown menu for more. When you need markup the props cannot express, `render` per column or the plain Table primitives are still there.",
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
        "type": "DataTableColumn[]",
        "description": "key, header, align, width, sortable, type (text | number | currency | date | badge), render, badgeTones, hideBelow."
      },
      {
        "name": "data",
        "type": "T[]",
        "description": "Row objects. Keys in `columns` are read from these."
      },
      {
        "name": "rowKey",
        "type": "string | (row: T) => string | number",
        "description": "Stable key per row; falls back to the index."
      },
      {
        "name": "actions",
        "type": "DataTableAction[]",
        "description": "label, onClick(row), icon, danger, disabled(row), hidden(row)."
      },
      {
        "name": "actionsVariant",
        "type": "'auto' | 'inline' | 'menu'",
        "defaultValue": "'auto'",
        "description": "Buttons for 1–2 actions, a menu beyond that."
      },
      {
        "name": "renderActions",
        "type": "(row: T) => ReactNode",
        "description": "Replaces the whole actions cell."
      },
      {
        "name": "sortable / defaultSort",
        "type": "boolean / { key, direction }",
        "description": "Enables click-to-sort on columns marked sortable."
      },
      {
        "name": "pageSize",
        "type": "number",
        "description": "Client-side paging with a \"showing x–y of n\" footer."
      },
      {
        "name": "loading / loadingRows / empty",
        "type": "boolean / number / ReactNode",
        "description": "Skeleton rows, and what to show when there are no records."
      },
      {
        "name": "striped / dense / hoverable / stickyHeader",
        "type": "boolean",
        "description": "Density and emphasis options."
      },
      {
        "name": "onRowClick",
        "type": "(row: T) => void",
        "description": "Makes the whole row clickable."
      },
      {
        "name": "caption / footer",
        "type": "string / ReactNode",
        "description": "Table caption and a line under the table."
      }
    ],
    "accessibility": [
      "Real table semantics: <th scope=\"col\">, aria-sort on the sorted column, and a caption.",
      "Sorting is a real button inside the header cell, so it is keyboard operable.",
      "Loading rows are skeletons marked aria-hidden, so a screen reader is not read a table of empty cells."
    ],
    "notes": [
      "Paging and sorting are client-side — correct for a few thousand rows. For larger datasets, sort and page on the server and pass the page of rows in."
    ]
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
      "Use the compact variant only for a one-line quote in a logo strip."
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
