<script setup>
  const data = ref({
    username: null
  })
</script>

<template>
 <div>
   <n-form ref="formRef" :label-width="80">
     <n-form-item label="用户账号" path="username">
       <n-input
           v-model:value="data.username"
           placeholder="输入用户账号"
           clearable
       />
     </n-form-item>
   </n-form>
 </div>
</template>