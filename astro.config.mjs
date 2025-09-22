import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  integrations: [
    starlight({
      title: "Sourdough",
      customCss: ["./src/styles.css"],
      sidebar: [
        {
          label: "Bread Recipes",
          items: [
            { label: "Baguette", link: "/baguette/" },
            { label: "White 100%", link: "/white-100/" },
            {
              label: "Whole 50% - White 50% ",
              link: "/half-half/",
            },
            {
              label: "Whole Wheat 100%",
              link: "/whole-100/",
            },

            { label: "Focaccia", link: "/focaccia/" },
            { label: "Pizza", link: "/pizza/" },
            { label: "Oat Porridge Bread", link: "/oat-porridge-bread/" },
          ],
        },
        {
          label: "Techniques & Bases",
          items: [
            { label: "Starter Handling", link: "/starter/" },
            {
              label: "Autolyse & Bulk Fermentation",
              link: "/autolyse-and-fermentation/",
            },
            {
              label: "How to Make Poolish",
              link: "/poolish/",
            },
            {
              label: "How to Make Porridge",
              link: "/porridge/",
            },
          ],
        },
        {
          label: "Extras",
          items: [
            { label: "Coffee Recipe", link: "/coffee-recipe/" },
            { label: "Sauerkrout Recipe", link: "/sauerkrout/" },
          ],
        },

        {
          label: "Notes & Weights",
          items: [
            { label: "Useful Baking Data", link: "/useful-baking-data/" },
            {
              label: "Weight Calculations for 850g Loaves",
              link: "/weights-and-yields/",
            },
          ],
        },
      ],
    }),
    tailwind(),
  ],
});
