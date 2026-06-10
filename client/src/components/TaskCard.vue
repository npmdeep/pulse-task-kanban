<template>
  <div style="border: 1px solid #e2e8f0; padding: 14px; margin-bottom: 10px; border-radius: 8px; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
    <h4 style="margin: 0 0 6px 0;">{{ task.title }}</h4>
    <span style="font-size: 11px; padding: 2px 6px; border-radius: 4px; background: #edf2f7; color: #4a5568;">{{ task.priority }}</span>
  </div>
</template>
<script>
export default { props: ["task"] };
</script>
