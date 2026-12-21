import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import OryvenDocsHome from "./OryvenDocsHome.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("OryvenDocsHome", OryvenDocsHome);
  },
} satisfies Theme;
