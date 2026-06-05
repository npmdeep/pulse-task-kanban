<template>
  <div style="display: flex; gap: 16px;">
    <BoardColumn v-for="col in store.columns" :key="col.id" :column="col" />
  </div>
</template>
<script>
import { useKanbanStore } from "../stores/kanbanStore";
import BoardColumn from "../components/BoardColumn.vue";
export default {
  components: { BoardColumn },
  setup() { const store = useKanbanStore(); return { store }; }
};
</script>
