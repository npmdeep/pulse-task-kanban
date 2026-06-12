<template>
  <div style="flex: 1; background: #f1f5f9; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0;">
    <h3 style="margin: 0 0 16px 0; color: #334155;">{{ column.title }}</h3>
    <TaskCard v-for="task in column.tasks" :key="task.id" :task="task" />
  </div>
</template>
<script>
import TaskCard from "./TaskCard.vue";
export default { components: { TaskCard }, props: ["column"] };
</script>
