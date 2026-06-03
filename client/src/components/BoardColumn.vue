<template>
  <div style="flex: 1; background: #f4f5f7; padding: 16px; border-radius: 8px;">
    <h3>{{ column.title }}</h3>
    <TaskCard v-for="task in column.tasks" :key="task.id" :task="task" />
  </div>
</template>
<script>
import TaskCard from "./TaskCard.vue";
export default { components: { TaskCard }, props: ["column"] };
</script>
