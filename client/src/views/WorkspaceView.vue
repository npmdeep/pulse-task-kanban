<template>
  <div style="display: flex; gap: 20px; max-width: 1200px; margin: 0 auto;">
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
