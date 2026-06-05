<template>
  <div style="padding: 24px; font-family: sans-serif;">
    <h2>Pulse Task Kanban Workspace</h2>
    <WorkspaceView />
  </div>
</template>
<script>
import WorkspaceView from "./views/WorkspaceView.vue";
export default { components: { WorkspaceView } };
</script>
