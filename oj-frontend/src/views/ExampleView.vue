<template>
  <div id="exampleView">
    <MdEditor :value="mdValue" :handle-change="onMdChange" />
    <CodeEditor :value="codeValue" :handle-change="onCodeChange" />
  </div>
</template>

<script setup lang="ts">
import MdEditor from "@/components/MdEditor.vue";
import { ref } from "vue";
import CodeEditor from "@/components/CodeEditor.vue";

const mdValue = ref("");
const onMdChange = (val: string) => {
  mdValue.value = val;
};

const codeValue = ref("");
const onCodeChange = (val: string) => {
  // 2. 这里的 mdValue.value 应该改为 codeValue.value
  codeValue.value = val;
};
</script>
