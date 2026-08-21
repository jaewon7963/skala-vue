<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-icon">❌</div>

      <h2>페이지를 찾을 수 없어요</h2>
      <p>요청하신 주소가 존재하지 않거나<br />개발 단계입니다.</p>
      <button class="home-button" @click="goHome">메인 화면으로 이동</button>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 420px;
  padding: 24px;
}

.not-found-content {
  width: 100%;
  max-width: 520px;
  padding: 44px 32px;
  text-align: center;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(44, 62, 80, 0.1);
}

.error-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 76px;
  height: 76px;
  margin: 0 auto 22px;
  background-color: rgba(220, 70, 70, 0.1);
  border-radius: 50%;
  font-size: 38px;
}

.not-found-content h2 {
  margin-bottom: 12px;
  color: var(--color-heading);
  font-size: 25px;
  font-weight: 700;
}

.not-found-content p {
  margin-bottom: 28px;
  color: var(--color-text);
  font-size: 16px;
  line-height: 1.8;
}

.home-button {
  padding: 11px 24px;
  color: white;
  background-color: #22a879;
  border: 0;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}

.home-button:hover {
  background-color: #16865f;
  box-shadow: 0 5px 14px rgba(22, 134, 95, 0.25);
  transform: translateY(-2px);
}

.home-button:focus-visible {
  outline: 3px solid rgba(34, 168, 121, 0.3);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .not-found-container {
    min-height: 360px;
    padding: 12px;
  }

  .not-found-content {
    padding: 34px 20px;
  }

  .not-found-content h2 {
    font-size: 22px;
  }
}
</style>
