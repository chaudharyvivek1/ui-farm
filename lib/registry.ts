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
