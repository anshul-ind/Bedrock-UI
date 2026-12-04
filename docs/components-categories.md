# Component categories

Template designs keep the group already stored on each design: Actions, Controls, Forms, Status, Blocks, Emails, Backgrounds. Backgrounds are a separate route, not a sidebar group on `/components`.

Sutrix media, filed from the still or the video:

| Item | Category | Why |
|---|---|---|
| Glowcap | Controls | A toggle with a glow state. |
| Tuner | Controls | A slider. |
| After dark | Controls | A toggle. |
| Ember tide | Controls | A toggle. |
| Glass tabs | Controls | A tab bar. |
| Filters | Controls | A row of chips. |
| Selvedge | Controls | A picker. |
| Skein | Forms | A prompt field. |
| Swish | Forms | An upload. |
| Taffy | Forms | An upload. |
| Volta | Status | A meter. |
| Receipt | Blocks | A pricing card, larger than a control. |
| Signals | Blocks | A stack of cards. |
| Midwater | Blocks | A page layout. |
| Trail map | Blocks | A map, which none of the control groups cover. |
| Cedro | Blocks | A product tile. |
| Tear ticket | Cards & Tickets | A ticket. No template group matches it. |

Every Sutrix item is `tier: 'free'`. That default is marked CONFIRM in `src/content/catalog.ts`. No public template design has `pro: true`, so the Premium badge has no item to attach to yet. The detail rail still links to `/pricing`.
