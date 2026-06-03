<template>
  <div style="border: 1px solid #ddd; padding: 12px; margin-bottom: 8px; border-radius: 6px; background: white;">
    <h4>{{ task.title }}</h4>
    <span style="font-size: 12px; color: #666;">Priority: {{ task.priority }}</span>
  </div>
</template>
<script>
export default { props: ["task"] };
</script>
