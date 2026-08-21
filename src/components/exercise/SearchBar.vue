<script setup>
defineEmits(['update-query'])

defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
  weatherSelected: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="city_search">
    <h3>도시 검색</h3>
    <input
      type="text"
      :value="currentQuery"
      @input="$emit('update-query', $event.target.value)"
      placeholder="도시를 검색해보세요 !"
    />
    <p>
      검색 중인 도시 : <strong>{{ weatherSelected || currentQuery }}</strong>
    </p>
  </div>
</template>

<style scoped>
.city_search {
  background-color: var(--color-background-soft);
  color: var(--color-text);

  padding: 25px;
  margin-top: 10px;
  margin-bottom: 25px;

  border: 1px solid var(--color-border);
  border-radius: 12px;

  box-sizing: border-box;
}

.city_search input {
  width: 90%;
  height: 42px;
  padding: 0 12px;
  font-size: 17px;
  color: var(--color-text);
  background-color: var(--color-background);
  border: 1px solid var(--color-border-hover);
  box-sizing: border-box;
}
</style>
