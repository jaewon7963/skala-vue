<template>
  <div class="base-dashboard-card">
    <slot></slot>
  </div>
</template>

<style scoped>
.base-dashboard-card {
  background-color: var(--color-background-soft);
  color: var(--color-text);

  padding: 25px;
  margin-bottom: 25px;

  border: 1px solid var(--color-border);
  border-radius: 12px;

  box-sizing: border-box;
}
</style>
