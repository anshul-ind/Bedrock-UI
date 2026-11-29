import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://designs.here',
  // Astro's own dev toolbar sits bottom-centre, exactly where the site's notch is.
  devToolbar: { enabled: false },
});
