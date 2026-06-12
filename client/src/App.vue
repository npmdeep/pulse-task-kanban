<template>
  <div style="padding: 32px; font-family: system-ui, sans-serif; background: #f8fafc; min-height: 100vh;">
    <header style="margin-bottom: 24px;">
      <h2 style="margin: 0; color: #0f172a;">Pulse Task Kanban Workspace</h2>
      <p style="color: #64748b; margin-top: 4px;">Real-time team collaboration board</p>
    </header>
    <WorkspaceView />
  </div>
</template>
<script>
import WorkspaceView from "./views/WorkspaceView.vue";
export default { components: { WorkspaceView } };
</script>
