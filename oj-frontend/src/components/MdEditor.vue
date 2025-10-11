<template>
  <Editor :value="value" :plugins="plugins" @change="handleChange" />
</template>

<script setup lang="ts">
import gfm from "@bytemd/plugin-gfm";
import highlight from "@bytemd/plugin-highlight";
import { Editor } from "@bytemd/vue-next";
import { defineProps, ref, withDefaults } from "vue";
import "highlight.js/styles/default.css";

/**
 * 定义组件属性类型 Props，包含 value 和 handleChange 两个属性。
 */
interface Props {
  value: string;
  handleChange: (v: string) => void;
}

/**
 * 使用 withDefaults 和 defineProps 定义组件的属性，并设置默认值。
 */
const props = withDefaults(defineProps<Props>(), {
  value: () => "",
  handleChange: (v: string) => {
    console.log(v);
  },
});

const plugins = [
  gfm(),
  highlight(),
  // Add more plugins here
];

const value = ref("");

const handleChange = (v: string) => {
  value.value = v;
};
</script>

<style scoped>
:deep(.bytemd-toolbar-icon.bytemd-tippy.bytemd-tippy-right:last-child) {
  display: none !important;
}
</style>
