# GPR Accountants design system

## Direction

Editorial corporate design for an Australian accounting and business advisory firm. Navy and restrained gold accents follow the supplied mark. A white header keeps the transparent logo legible, while deep navy anchors mission content and the footer. Pale blue-white and warm off-white sections give the content room to breathe. Layout alternates between split editorial compositions, ruled lists and open typography rather than repeating card grids.

## Tokens

| Token | Value | Use |
|---|---|---|
| Brand gold | `#C9A13A` | Small accents, selected emphasis |
| Brand navy | `#0B416F` | Buttons, headings and text links |
| Deep navy | `#082D4B` | Mission and footer |
| Primary text | `#111827` | Main text |
| Secondary text | `#64748B` | Supporting copy |
| White | `#FFFFFF` | Main page surface |
| Off-white | `#F6F8FB` | Alternating section surface |
| Soft gold | `#F6F0E2` | Small highlights |
| Border | `#E1E7EE` | Dividers and form edges |

Fonts: Manrope for headings, Inter for body, Georgia for editorial emphasis. Inter and Manrope variable font files are bundled locally from Fontsource packages and loaded using `next/font/local`, with system fallbacks available.

Layout: 1280px content cap, fluid gutters, two-column editorial sections, long ruled service/industry lists. Desktop navigation uses a dark header. Mobile navigation collapses into a keyboard-operable menu. Radius is kept square except the small scroll marker.

Motion: restrained CSS transitions for links and buttons; no scroll-triggered animation. Reduced-motion preference disables smooth scrolling and shortens transitions.

Image: generated editorial business meeting at `public/images/advisory-meeting.png`. It is illustrative and does not represent GPR staff or clients. The supplied logo is used at `public/logos/logo-transparent.png`, with its white background removed. The transparent mark reads “GPR Accountants”; the header uses a white background and the dark footer gives the mark a white logo panel for contrast.
