<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useRoute } from "vitepress";
import DefaultTheme from "vitepress/theme";
import TranslateMenu from "./TranslateMenu.vue";
import { initTranslateOnMount, reapplyTranslateOnRouteChange } from "./translate";

const { Layout } = DefaultTheme;
const route = useRoute();

onMounted(() => {
  initTranslateOnMount();
});

watch(
  () => route.path,
  () => {
    reapplyTranslateOnRouteChange();
  },
);
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <TranslateMenu mode="nav" />
    </template>
    <template #nav-screen-content-after>
      <TranslateMenu mode="screen" />
    </template>
  </Layout>
</template>
