import { defineStore } from "pinia";
export const useKanbanStore = defineStore("kanban", {
  state: () => ({
    columns: [
      { id: "todo", title: "To Do", tasks: [{ id: "t1", title: "Setup WebSocket server", priority: "high" }] },
      { id: "in-progress", title: "In Progress", tasks: [{ id: "t2", title: "Design Pinia state store", priority: "medium" }] },
      { id: "done", title: "Done", tasks: [] }
    ]
  }),
  actions: {
    addTask(columnId, title, priority = "medium") {
      const col = this.columns.find(c => c.id === columnId);
      if (col) col.tasks.push({ id: "t_" + Date.now(), title, priority });
    },
    moveTask(taskId, targetColumnId) {
      let taskToMove = null;
      this.columns.forEach(col => {
        const idx = col.tasks.findIndex(t => t.id === taskId);
        if (idx !== -1) { taskToMove = col.tasks.splice(idx, 1)[0]; }
      });
      if (taskToMove) {
        const targetCol = this.columns.find(c => c.id === targetColumnId);
        if (targetCol) targetCol.tasks.push(taskToMove);
      }
    }
  }
});
