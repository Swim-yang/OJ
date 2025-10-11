<template>
  <div id="code-editor" ref="editorEditorRef" style="min-height: 400px" />
</template>

<script setup lang="ts">
import * as monaco from "monaco-editor";
import { defineProps, onMounted, ref, toRaw, withDefaults } from "vue";

/**
 * 定义组件属性类型
 */
interface Props {
  value: string;
  handleChange: (value: string) => void;
}

const props = withDefaults(defineProps<Props>(), {
  value: () => "",
  handleChange: (v: string) => {
    console.log(v);
  },
});

const codeEditorRef = ref();
const codeEditor = ref();

const value = ref("");
const fillValue = () => {
  if (!codeEditor.value) {
    return;
  }
};
onMounted(() => {
  if (!codeEditorRef.value) {
    return;
  }
  codeEditorRef.value = monaco.editor.create(codeEditorRef.value, {
    value: props.value,
    language: "java",
    theme: "vs-dark",
    automaticLayout: true,
    minimap: {
      enabled: false,
    },
    readOnly: false,
  });

  //编辑 监听内容变化
  codeEditorRef.value.onDidChangeModelContent(() => {
    console.log("目前内容为：", toRaw(codeEditorRef.value).getValue());
    props.handleChange(toRaw(codeEditorRef.value).getValue());
  });
});
</script>

<style scoped></style>
