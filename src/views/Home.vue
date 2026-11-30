<script setup>
import {RouterLink} from 'vue-router';
import examples from '../generated/examples.json';
import {computed} from 'vue';
import {docsVersion,latestVersion,trustBadges} from '../lib/npm-release';
const installVersion=computed(()=>latestVersion.value??docsVersion);
</script>
<template>
<section class="hero page"><div class="hero-text"><div class="eyebrow">DATE UTILITIES / JAVASCRIPT + TYPESCRIPT</div><h1>Dates you can<br>build on.</h1><p class="lead">Precise date utilities, from everyday calculations to business scheduling. Import what you need. Keep your application lean.</p><div class="actions"><RouterLink class="button" to="/documentation">Get started →</RouterLink><RouterLink class="button secondary" to="/playground">Try the playground</RouterLink></div><div class="install"><span>npm install @mfuon2/chrono-utilz</span><small>v{{installVersion}}</small></div><ul class="trust-badges" aria-label="Package health"><li v-for="badge in trustBadges" :key="badge.src"><a :href="badge.href"><img :src="badge.src" :alt="badge.label" height="20" referrerpolicy="no-referrer"></a></li></ul></div><figure class="hero-code"><pre><code v-highlight="examples[0].code+'\n// '+examples[0].output"></code></pre><figcaption>A working-day deadline in two functions. <RouterLink :to="{path:'/playground',query:{example:'business-days'}}">Run this example →</RouterLink></figcaption></figure></section>
<section class="page feature-grid"><article><span>01 / CALENDAR</span><h3>Predictable arithmetic</h3><p>Clamped month ends, ISO weeks, calendar boundaries and recurring dates with explicit rules.</p></article><article><span>02 / BUSINESS</span><h3>Schedules that add up</h3><p>Working days, overnight intervals, fiscal quarters, payroll periods and project milestones.</p></article><article><span>03 / TIMEZONES</span><h3>The right clock time</h3><p>Preserve instants, display IANA timezones and handle ambiguous local times explicitly.</p></article></section>
<section class="page closing"><h2>Understand every result.</h2><p>Typed APIs, executable examples and documented edge cases.</p><RouterLink to="/api-docs">Explore the API reference →</RouterLink></section>
</template>
