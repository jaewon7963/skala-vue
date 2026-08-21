<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="about-page">
    <div class="describe-section">
      <h3>서비스 소개</h3>
      <div>
        <p>
          본 앱은 <strong>Vue 3</strong> 및 <strong>Vue Router 4</strong> 기반 제작된 실습용 기상
          관측 대시보드 시스템입니다.
        </p>
        <ul>
          <li><code>components/exercise/</code> 폴더 내부의 독립 부품 연동</li>
          <li>클라이언트 사이드 라우팅을 통한 새로고침 없는 화면 전환</li>
          <li>URL 쿼리 스트링 매핑을 활용한 실시간 검색 상태 동기화</li>
        </ul>
      </div>
    </div>

    <button @click="handleGoHome" class="home-btn">대시보드 홈으로 이동</button>
  </div>
</template>

<style scoped>
.about-page {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}

.describe-section {
  overflow: hidden;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(44, 62, 80, 0.08);
}

.describe-section h3 {
  margin: 0;
  padding: 20px 24px;
  color: white;
  background: linear-gradient(135deg, #22a879, #16865f);
  font-size: 22px;
  font-weight: 700;
}

.describe-section > div {
  padding: 26px 28px 30px;
}

.describe-section p {
  margin-bottom: 22px;
  color: var(--color-text);
  font-size: 16px;
  line-height: 1.8;
}

.describe-section strong {
  color: #16865f;
  font-weight: 700;
}

.describe-section ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.describe-section li {
  position: relative;
  padding: 12px 14px 12px 38px;
  border-bottom: 1px solid var(--color-border);
  line-height: 1.6;
}

.describe-section li::before {
  position: absolute;
  top: 13px;
  left: 12px;
  color: #22a879;
  font-weight: 700;
  content: '✓';
}

.describe-section li:last-child {
  border-bottom: 0;
}

.describe-section code {
  padding: 2px 6px;
  color: #16865f;
  background-color: rgba(34, 168, 121, 0.1);
  border-radius: 4px;
}

.home-btn {
  display: block;
  margin: 24px auto 0;
  padding: 11px 22px;
  color: white;
  background-color: #22a879;
  border: 0;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s;
}

.home-btn:hover {
  background-color: #16865f;
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .describe-section h3 {
    padding: 17px 20px;
    font-size: 20px;
  }

  .describe-section > div {
    padding: 20px;
  }
}
</style>
