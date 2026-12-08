# Dithered sign-in email

## 1. Goal and visual summary
The sign-in email this site sends: a dithered blue header, one button and a short note. Category: Emails (full-width block).

## 2. Stack and pinned versions
- React: 19.x or plain HTML/CSS
- Styling: Vanilla CSS with scoped `--dh-*` / `--c-*` CSS variables (no Tailwind or UI kit required)
- Email React package: `@react-email/components`

## 3. Design tokens (verbatim)
```css
--c-surface: #ffffff; /* dark stage: white component; light stage: #101114 */
--c-ink: #0b0c10;     /* dark stage: dark ink; light stage: #ffffff */
--c-line: rgba(11, 12, 16, 0.14);
--dh-accent: #7dffb2;
```

## 4. Typography
- UI font: `Inter Tight`, system-ui, sans-serif (weights 400, 500, 600, 700)
- Sizing: `em`-based scaling relative to container `font-size`

## 5. Structure
```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
        <tr>
          <td height="96" valign="top" bgcolor="#1647d6" background="/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(/emails/dither-header.png) center top / 100% 96px no-repeat;">
            <img src="/emails/logo-white.png" width="114" height="20" alt="Sutrix" style="display:block;border:0;" />
          </td>
        </tr>
        <tr>
          <td style="padding:12px 24px 24px;">
            <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Sign in to Sutrix</h1>
            <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Use the button below to sign in. It works once and expires in 15 minutes.</p>
            <a href="https://example.com/sign-in?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Sign in to Sutrix</a>
            <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">If you did not ask for this, you can ignore this email.</p>
          </td>
        </tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Sutrix · 100 Example Street, Springfield</p>
    </td>
  </tr>
</table>
```

## 6. Styles and motion
```css

```

## 7. SVGs and icons (verbatim)
None.

## 8. Assets
- `/emails/dither-header.png`
- `/emails/logo-white.png`

## 9. Light and dark variables
- `[data-stage-theme="dark"]`: `--stage-bg: #0b0c10; --c-surface: #ffffff; --c-ink: #0b0c10;`
- `[data-stage-theme="light"]`: `--stage-bg: #f4f3ee; --c-surface: #101114; --c-ink: #ffffff;`

## 10. Responsive rules
Container-query / fluid layout targeting 480px desktop down to 390px mobile.

## 11. Accessibility and reduced motion
- Preserve semantic landmarks, `aria-*` attributes, and visible `:focus-visible` outlines.
- Honor `@media (prefers-reduced-motion: reduce)` by disabling continuous motion.

## 12. Acceptance checklist
- This is an email template. Use it as the body of the email this project sends; keep the tables and inline styles exactly as they are, because mail apps need them.
- The React version needs the @react-email/components package. The HTML version needs nothing.
- It uses images that are not part of the code. Download each one into this project and update the path: https://sutrix.dev/emails/dither-header.png, https://sutrix.dev/emails/logo-white.png
- The wording, names, figures and the Logoipsum logo are placeholders. Replace them with this project's real content; ask me for anything you do not know rather than inventing it.
- When it is in, show me where you put the files.
- Contrast >= 4.5:1 in both dark and light stage modes.

## 13. Do not
- Do not add extra UI libraries or CSS frameworks.
- Do not alter class names or invent unverified asset URLs.
