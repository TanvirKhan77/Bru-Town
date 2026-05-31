---
name: Warm Roast & Retro
colors:
  surface: '#fefccf'
  surface-dim: '#dedcb1'
  surface-bright: '#fefccf'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f6c9'
  surface-container: '#f2f0c4'
  surface-container-high: '#eceabe'
  surface-container-highest: '#e6e5b9'
  on-surface: '#1d1d03'
  on-surface-variant: '#554336'
  inverse-surface: '#323214'
  inverse-on-surface: '#f5f3c7'
  outline: '#887364'
  outline-variant: '#dbc2b0'
  surface-tint: '#914d00'
  primary: '#914d00'
  on-primary: '#ffffff'
  primary-container: '#f28c28'
  on-primary-container: '#5d2f00'
  inverse-primary: '#ffb77d'
  secondary: '#725a42'
  on-secondary: '#ffffff'
  secondary-container: '#fedcbe'
  on-secondary-container: '#796048'
  tertiary: '#25686a'
  on-tertiary: '#ffffff'
  tertiary-container: '#71b0b2'
  on-tertiary-container: '#004244'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc3'
  primary-fixed-dim: '#ffb77d'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#6e3900'
  secondary-fixed: '#fedcbe'
  secondary-fixed-dim: '#e1c1a4'
  on-secondary-fixed: '#291806'
  on-secondary-fixed-variant: '#59422c'
  tertiary-fixed: '#aeeef0'
  tertiary-fixed-dim: '#92d2d3'
  on-tertiary-fixed: '#002021'
  on-tertiary-fixed-variant: '#004f51'
  background: '#fefccf'
  on-background: '#1d1d03'
  surface-variant: '#e6e5b9'
typography:
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  menu-item-title:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
  menu-item-description:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  price-tag:
    fontFamily: Bricolage Grotesque
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
  headline-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 64px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is built to evoke the sensory experience of a high-end specialty café: the warmth of steamed milk, the rich aroma of roasted beans, and the inviting glow of a neighborhood sanctuary. The brand personality is "Sophisticatedly Cozy"—a blend of premium service and approachable, Instagram-ready aesthetics.

The design style is a hybrid of **Modern Minimalism** and **Vintage-Retro**. It utilizes a clean, structured layout to ensure legibility in dimly lit environments while incorporating playful, character-filled typography reminiscent of mid-century coffee house signage. The UI avoids clinical coldness by utilizing organic textures, soft edges, and a "tactile" digital feel that mimics high-quality paper stock.

## Colors

The palette is anchored in a culinary-inspired warmth. 

- **Primary (Warm Orange):** Used for call-to-action elements, active states, and highlights to stimulate appetite and energy.
- **Secondary (Coffee Brown):** Used for primary text and structural borders, providing a grounded, premium feel that is softer than pure black.
- **Neutral (Cream):** The primary background color. It reduces eye strain compared to pure white and reinforces the "vintage paper" aesthetic.
- **Tertiary (Muted Teal):** An accent color used sparingly for dietary indicators (e.g., Vegan, Gluten-Free) or secondary buttons to provide a refreshing contrast to the warm tones.
- **Charcoal:** Used for secondary text and descriptions to ensure high readability against the cream background.

## Typography

This design system uses a strategic three-font pairing to balance personality and utility.

1.  **Bricolage Grotesque (Headlines):** A quirky, expressive sans-serif with vintage DNA. Used for category titles and large display areas to mimic hand-painted signage.
2.  **Literata (Menu Items):** A warm, bookish serif that conveys a "premium editorial" feel. It is used for the names of dishes and drinks to make the menu feel curated.
3.  **Plus Jakarta Sans (Descriptions/Labels):** A soft, modern sans-serif optimized for legibility. Used for item descriptions and UI metadata (labels, price secondary info).

All typography should prioritize vertical rhythm. Use "menu-item-title" in the Rich Coffee Brown for maximum appetizing appeal.

## Layout & Spacing

The layout utilizes a **Fixed Grid** system for desktop to maintain the feel of a physical menu, while transitioning to a **Fluid Grid** for mobile.

- **Desktop:** A 12-column grid with a narrow max-width of 1200px. This encourages white space on the peripheries, focusing the eye on the central content.
- **Mobile:** A single-column flow with generous side margins (24px).
- **Rhythm:** Spacing follows an 8px base unit. Use larger gaps (48px+) between menu categories to provide visual "breathing room," allowing the line-art patterns to peek through.
- **Dividers:** Use thin (1px) horizontal lines in Coffee Brown at 20% opacity to separate items without cluttering the layout.

## Elevation & Depth

To maintain the "Modern Retro" aesthetic, depth is created through **Tonal Layering** and **Ambient Shadows** rather than harsh shadows.

- **Surface Levels:** The primary background is the Cream base. Floating cards or "Section Modals" should use the same Cream but be defined by a soft, diffused shadow.
- **Shadow Profile:** Shadows should be warm-tinted (using a low-opacity Coffee Brown instead of Black). 
    - *Example:* `box-shadow: 0 10px 30px -5px rgba(75, 54, 33, 0.12);`
- **Interactive Elements:** Buttons should feel "pressed" rather than "lifted" when active, using a slight inner shadow to simulate a physical click.

## Shapes

The shape language is consistently soft and friendly.

- **Standard Elements:** Use a 0.5rem (8px) radius for buttons and input fields.
- **Section Cards:** Menu categories or featured item cards should use the `rounded-lg` (1rem) or `rounded-xl` (1.5rem) setting to create a "container" feel that mimics a physical card deck.
- **Icons:** Icons should be contained within circular or "squircle" containers to maintain the approachable, organic vibe.

## Components

- **Buttons:** Primary buttons use the Warm Orange background with Coffee Brown text. Secondary buttons are outlined in Coffee Brown with a transparent center.
- **Menu Item Cards:** These consist of the title (Literata), price (Bricolage), and description (Plus Jakarta). Use a thin divider at the bottom of each item except the last in a list.
- **Chips / Tags:** Small, pill-shaped indicators for "New," "Vegan," or "Spicy." Use the Muted Teal background with white text for dietary tags to distinguish them from the brand colors.
- **Input Fields:** Minimalist style. A simple bottom border in Coffee Brown (40% opacity) that becomes solid and thicker (2px) when focused.
- **Hand-drawn Patterns:** Incorporate subtle city or café-inspired line art in the background or at the footer of cards. These should be stroke-based, using the Coffee Brown at 10-15% opacity to ensure they don't interfere with text legibility.
- **Navigation:** A floating bottom bar or a clean top-centered logo with simple text links, emphasizing the content over the interface.