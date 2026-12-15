import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      defaultDirectives: (url) => {
        if (/\.(png|jpe?g)$/i.test(url.pathname)) {
          // Preserve native pixel dimensions for articulated Hakim robot rig parts
          // (Robot.js uses exact 1190x1158 / 1346x1158 pixel coordinates for pivots, shoulder & muzzle)
          if (/\/hakim\/.+\.(png|jpe?g)$/i.test(url.pathname)) {
            return new URLSearchParams({
              format: "webp",
              quality: "82",
            });
          }
          const isBg = /BG\.png$/i.test(url.pathname);
          const isSprite = /robot2?\.png$/i.test(url.pathname);
          return new URLSearchParams({
            format: "webp",
            quality: "82",
            w: isBg ? "1600" : isSprite ? "512" : "1280",
            withoutEnlargement: "true",
          });
        }
        return new URLSearchParams();
      },
    }),
  ],
  server: {
    port: 5174,
    watch: {
      ignored: ["**/Downloads/**", "**/*.apk"],
    },
  },
});
