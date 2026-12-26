import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import Layout from "./Layout.vue";
import OryvenDocsHome from "./OryvenDocsHome.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("OryvenDocsHome", OryvenDocsHome);
  },
} satisfies Theme;
