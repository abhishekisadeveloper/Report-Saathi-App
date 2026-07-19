# ReportSaathi Design System

Design tokens and reusable components for the ReportSaathi application. The design system is split into modular stylesheets under `src/styles/` and integrated with Tailwind CSS v4 in `src/app/globals.css`. Static text and UI configurations are externalized into JSON under `src/data/` to enforce clean architecture.

---

## Directory Structure

```
src/
├── app/
│   ├── layout.js              # Inter font loader and root layout
│   ├── page.js                # Home Page dashboard (sourcing home.json)
│   ├── globals.css            # Tailwind Imports + inline theme registrations
│   └── ui/
│       ├── Typography.jsx     # Props-based typography component
│       ├── Button.jsx         # Custom buttons with variants and icons
│       ├── Badge.jsx          # Medical status pills
│       ├── Card.jsx           # Section layout containers
│       ├── NavBar.jsx         # Header navbar
│       ├── LanguageToggle.jsx # English / Hinglish toggle button
│       ├── UploadZone.jsx     # Dashed drag & drop component
│       ├── InsightCard.jsx    # Metric summaries with custom side-borders
│       ├── QuestionItem.jsx   # Preparation question buttons
│       └── TrustCard.jsx      # Feature trust cards
├── styles/
│   ├── tokens.css             # Primitive typography tokens (sizes, weights)
│   ├── colors.css             # Figma color overrides and legacy gradients
│   ├── spacing.css            # Gutter multipliers and border-radius tokens
│   └── typography.css         # Text class mappings (.typo-*)
├── data/
│   └── home.json              # Externalized static page texts and mock data
├── lib/
│   ├── utils.js               # Dynamic class merger (cn helper)
│   └── typography.js          # Typography variant class mappings
```

---

## Primitive Tokens

### 1. Colors (`src/styles/colors.css`)

All color variables are registered in Tailwind v4 and accessible via standard utility classes (e.g. `bg-canvas-base`, `text-on-surface-variant`, `border-outline-variant`).

| CSS Custom Property | Hex Value | Tailwind Class | Description |
|---|---|---|---|
| `--ds-color-canvas-base` | `#0A0A0A` | `bg-canvas-base` | Dark canvas viewport background |
| `--ds-color-canvas-card` | `#1A1A1A` | `bg-canvas-card` | Card and component surfaces |
| `--ds-color-canvas-overlay` | `#242424` | `bg-canvas-overlay` | Modals, float containers, active buttons |
| `--ds-color-border-subtle` | `#2A2A2A` | `border-border-subtle` | Hairlines and container borders |
| `--ds-color-text-offwhite` | `#EDEDED` | `text-text-offwhite` | Primary text and headings |
| `--ds-color-text-muted-gray` | `#A1A1A1` | `text-text-muted-gray` | Secondary descriptions and meta text |
| `--ds-color-status-success` | `#10B981` | `text-status-success` | Normal lab results |
| `--ds-color-status-warning` | `#F59E0B` | `text-status-warning` | Borderline lab results |
| `--ds-color-status-critical` | `#EF4444` | `text-status-critical` | Deficient / critical results |

---

### 2. Spacing (`src/styles/spacing.css`)

Mapped directly to Tailwind padding, margin, and gap multipliers.

| Token | Value | Tailwind Class | Purpose |
|---|---|---|---|
| `--ds-spacing-xs` | `4px` | `p-xs`, `gap-xs` | Tight inline items |
| `--ds-spacing-sm` | `8px` | `p-sm`, `gap-sm` | Sub-label item gap |
| `--ds-spacing-md` | `16px` | `p-md`, `gap-md` | Card and button padding |
| `--ds-spacing-lg` | `24px` | `p-lg`, `gap-lg` | Inner card padding |
| `--ds-spacing-xl` | `32px` | `p-xl`, `gap-xl` | Main sections layout margins |
| `--ds-spacing-xxl` | `64px` | `p-xxl`, `gap-xxl` | Top & bottom viewport gaps |
| `--ds-spacing-container-max` | `800px` | `max-w-container-max` | Focused reading column cap |

---

### 3. Border Radii (`src/styles/spacing.css`)

| Token | Value | Tailwind Class | Usage |
|---|---|---|---|
| `--ds-radius-sm` | `0.25rem` (4px) | `rounded-sm` | Small flags, badges, toggles |
| `--ds-radius-default` | `0.5rem` (8px) | `rounded` | Buttons, standard cards |
| `--ds-radius-md` | `0.75rem` (12px) | `rounded-md` | Medium components |
| `--ds-radius-lg` | `1rem` (16px) | `rounded-lg` | Upload zone & main wrappers |
| `--ds-radius-xl` | `1.5rem` (24px) | `rounded-md` | Large layouts |

---

## Component API Reference

### 1. Typography Component (`<Typography>`)

Handles semantic tags, responsive sizing, and line height defaults.

```jsx
import { Typography } from "@/app/ui/Typography";

<Typography variant="display-lg" as="h1" className="text-primary">
  Your medical report, explained
</Typography>
```

- **Props**:
  - `variant`: `display-lg`, `headline-lg`, `headline-md`, `body-lg`, `body-md`, `label-md`, `label-sm`
  - `as`: Overrides rendered HTML tag (e.g. `h1`, `p`, `span`)
  - `color`: `primary`, `secondary`, `tertiary`, `error`, `on-surface`, `on-surface-variant`, `text-offwhite`, `text-muted-gray`
  - `weight`: `regular`, `medium`, `semibold`, `bold`
  - `align`: `left`, `center`, `right`
  - `uppercase` / `italic` / `truncate`: Boolean flags

---

### 2. Button Component (`<Button>`)

```jsx
import { Button } from "@/app/ui/Button";

<Button variant="primary" size="lg" icon="analytics" onClick={handleUpload}>
  Upload report
</Button>
```

- **Props**:
  - `variant`: `primary`, `secondary` (ghost outline), `ghost` (text only), `link`
  - `size`: `sm`, `md`, `lg`
  - `icon`: Material Symbol icon name (e.g. `"analytics"`, `"upload_file"`)
  - `iconPosition`: `"left"` | `"right"`
  - Supports standard `<button>` HTML attributes.

---

### 3. Badge Component (`<Badge>`)

```jsx
import { Badge } from "@/app/ui/Badge";

<Badge variant="critical">Deficient</Badge>
```

- **Props**:
  - `variant`: `success` (green), `warning` (amber), `critical` (red), `neutral` (gray)

---

### 4. Layout Card Component (`<Card>`)

```jsx
import { Card, CardHeader, CardContent, CardFooter } from "@/app/ui/Card";

<Card variant="base">
  <CardHeader>
    <span>Header Info</span>
  </CardHeader>
  <CardContent>
    <p>Main content text goes here.</p>
  </CardContent>
</Card>
```

---

### 5. Insight Card Component (`<InsightCard>`)

Displays a clinical parameter, its measured value, status classification, and plain-language explanation.

```jsx
import { InsightCard } from "@/app/ui/InsightCard";

<InsightCard name="Hemoglobin" value="11.2" unit="g/dL" status="attention">
  Your levels are slightly below the normal range, which may indicate fatigue.
</InsightCard>
```

- **Props**:
  - `name`: Parameter title (e.g. `"Vitamin D"`)
  - `value`: Numeric reading (e.g. `"12.5"`)
  - `unit`: Unit string (e.g. `"ng/mL"`)
  - `status`: `"normal"` | `"borderline"` | `"attention"` | `"critical"`

---

## Best Practices

1. **Separation of Content**: Keep UI copy, mock metrics, and labels inside `src/data/home.json`. Import and destructure in components rather than hardcoding string text.
2. **Class Merging**: Always use the `cn(...)` utility helper when combining conditional classes or forwarding parent CSS layout overrides.
3. **No Hardcoded Hex Values**: Rely exclusively on Tailwind styling classes (`bg-canvas-card`, `border-border-subtle`, `text-on-surface-variant`) to maintain theme coherence.
