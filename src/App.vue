<script setup>
import {computed,onMounted} from 'vue';
import {RouterLink,RouterView} from 'vue-router';
import {docsVersion,latestVersion,loadLatestVersion,npmUrl} from './lib/npm-release';
onMounted(loadLatestVersion);
const shownVersion=computed(()=>latestVersion.value??docsVersion);
const outdated=computed(()=>latestVersion.value!==null&&latestVersion.value!==docsVersion);
const versionTitle=computed(()=>latestVersion.value===null?`This site documents v${docsVersion}`:outdated.value?`Latest on npm: v${latestVersion.value}. This site documents v${docsVersion}.`:`Latest on npm: v${latestVersion.value}`);
</script>
<template>
  <header class="site-header"><RouterLink to="/" class="wordmark"><span class="brand-mark">C</span>ChronoUtilz</RouterLink><nav aria-label="Main navigation"><RouterLink to="/documentation">Documentation</RouterLink><RouterLink to="/api-docs">API reference</RouterLink><RouterLink to="/playground">Playground</RouterLink><a href="https://github.com/Mfuon2/chrono-utilz">GitHub ↗</a></nav><a class="version" :href="npmUrl" :title="versionTitle" :aria-label="versionTitle">v{{shownVersion}}<span v-if="outdated"> · docs v{{docsVersion}}</span></a></header>
  <main><RouterView /></main>
  <footer><span>ChronoUtilz · MIT license</span><span>Zero runtime dependencies. Explicit date behavior.</span></footer>
</template>
