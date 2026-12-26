<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  TRANSLATE_LANGUAGES,
  currentLang,
  isTranslating,
  setTranslateLanguage,
} from "./translate";

const props = withDefaults(
  defineProps<{
    mode?: "nav" | "screen";
  }>(),
  { mode: "nav" },
);

const open = ref(false);
const rootEl = ref<HTMLElement | null>(null);

const activeLanguage = computed(
  () => TRANSLATE_LANGUAGES.find((l) => l.code === currentLang.value) ?? TRANSLATE_LANGUAGES[0],
);

function toggle() {
  open.value = !open.value;
}

function selectLang(code: string) {
  open.value = false;
  void setTranslateLanguage(code);
}

function onClickOutside(event: MouseEvent) {
  if (!open.value) return;
  if (rootEl.value && !rootEl.value.contains(event.target as Node)) {
    open.value = false;
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    open.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", onClickOutside);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onClickOutside);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div
    v-if="props.mode === 'nav'"
    ref="rootEl"
    class="oryven-translate-menu notranslate"
    translate="no"
  >
    <button
      type="button"
      class="translate-trigger"
      :class="{ active: currentLang !== 'en' }"
      :aria-expanded="open"
      aria-haspopup="listbox"
      aria-label="Translate documentation"
      title="Translate documentation"
      @click.stop="toggle"
    >
      <svg class="icon-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19" />
      </svg>
      <span class="lang-code">{{ isTranslating ? "…" : activeLanguage.short }}</span>
      <svg class="icon-chevron" :class="{ rotated: open }" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd" />
      </svg>
    </button>

    <div v-if="open" class="translate-dropdown" role="listbox" aria-label="Select language">
      <button
        v-for="lang in TRANSLATE_LANGUAGES"
        :key="lang.code"
        type="button"
        role="option"
        :aria-selected="lang.code === currentLang"
        class="translate-option"
        :class="{ selected: lang.code === currentLang }"
        @click="selectLang(lang.code)"
      >
        <span class="option-label">{{ lang.label }}</span>
        <span class="option-short">{{ lang.short }}</span>
      </button>
      <div class="translate-footnote">
        Powered by Google Translate · Code stays in EN
      </div>
    </div>
  </div>

  <div v-else class="oryven-translate-screen notranslate" translate="no">
    <div class="screen-header">
      <span class="screen-title">Translate</span>
      <span class="screen-note">Powered by Google Translate · Code in EN</span>
    </div>
    <div class="screen-grid">
      <button
        v-for="lang in TRANSLATE_LANGUAGES"
        :key="lang.code"
        type="button"
        class="screen-chip"
        :class="{ selected: lang.code === currentLang }"
        @click="selectLang(lang.code)"
      >
        {{ lang.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.oryven-translate-menu {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-left: 10px;
}

.translate-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms ease, border-color 150ms ease, background-color 150ms ease;
}

.translate-trigger:hover,
.translate-trigger.active {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.translate-trigger.active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.icon-globe {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.lang-code {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.03em;
}

.icon-chevron {
  width: 13px;
  height: 13px;
  opacity: 0.7;
  transition: transform 150ms ease;
}

.icon-chevron.rotated {
  transform: rotate(180deg);
}

.translate-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 215px;
  max-height: 360px;
  overflow-y: auto;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
}

.translate-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 7px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.translate-option:hover {
  background: var(--vp-c-bg-soft);
}

.translate-option.selected {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.option-short {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.translate-option.selected .option-short {
  color: var(--vp-c-brand-1);
}

.translate-footnote {
  margin-top: 6px;
  padding: 6px 10px 3px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 11px;
  color: var(--vp-c-text-3);
}

/* Mobile nav screen layout */
.oryven-translate-screen {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
}

.screen-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}

.screen-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.screen-note {
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.screen-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.screen-chip {
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
}

.screen-chip.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
