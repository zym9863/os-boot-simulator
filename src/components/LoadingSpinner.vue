<template>
  <div class="loading-spinner" :class="{ fullscreen: fullscreen }">
    <div class="spinner-container">
      <div class="spinner" :class="type">
        <div v-if="type === 'dots'" class="dots">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
        <div v-else-if="type === 'circle'" class="circle">
          <div class="circle-inner"></div>
        </div>
        <div v-else-if="type === 'pulse'" class="pulse">
          <div class="pulse-ring"></div>
          <div class="pulse-ring"></div>
          <div class="pulse-ring"></div>
        </div>
        <div v-else class="default-spinner">
          <!-- 直接使用已受限的 props.spinnerName，满足 TS 对联合类型的校验 -->
          <ion-spinner :name="props.spinnerName"></ion-spinner>
        </div>
      </div>

      <div v-if="message" class="loading-message">
        {{ message }}
        <span v-if="showDots" class="loading-dots"></span>
      </div>

      <div v-if="progress !== undefined" class="loading-progress">
        <ion-progress-bar :value="progress / 100" color="primary"></ion-progress-bar>
        <span class="progress-text">{{ Math.round(progress) }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonSpinner, IonProgressBar } from '@ionic/vue';

// 将 ion-spinner 的 name 严格限制为 Ionic 支持的联合类型
type IonSpinnerName =
  | 'crescent'
  | 'dots'
  | 'bubbles'
  | 'circles'
  | 'circular'
  | 'lines'
  | 'lines-small'
  | 'lines-sharp'
  | 'lines-sharp-small';

interface Props {
  type?: 'default' | 'dots' | 'circle' | 'pulse';
  message?: string;
  showDots?: boolean;
  progress?: number;
  fullscreen?: boolean;
  spinnerName?: IonSpinnerName; // 修正：从 string 改为受限联合类型
}

const props = withDefaults(defineProps<Props>(), {
  type: 'default',
  message: '',
  showDots: true,
  progress: undefined,
  fullscreen: false,
  spinnerName: 'crescent' as IonSpinnerName,
});
</script>

<style scoped>
.loading-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.loading-spinner.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.spinner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  background: var(--ion-background-color);
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.spinner {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Dots spinner */
.dots {
  display: flex;
  gap: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  background: var(--ion-color-primary);
  border-radius: 50%;
  animation: dotBounce 1.4s infinite ease-in-out both;
}

.dot:nth-child(1) { animation-delay: -0.32s; }
.dot:nth-child(2) { animation-delay: -0.16s; }

@keyframes dotBounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

/* Circle spinner */
.circle {
  width: 40px;
  height: 40px;
  position: relative;
}

.circle-inner {
  width: 100%;
  height: 100%;
  border: 3px solid var(--ion-color-light);
  border-top: 3px solid var(--ion-color-primary);
  border-radius: 50%;
  animation: circleRotate 1s linear infinite;
}

@keyframes circleRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Pulse spinner */
.pulse {
  width: 40px;
  height: 40px;
  position: relative;
}

.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid var(--ion-color-primary);
  border-radius: 50%;
  animation: pulseRing 1.25s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
}

.pulse-ring:nth-child(2) {
  animation-delay: 0.33s;
}

.pulse-ring:nth-child(3) {
  animation-delay: 0.66s;
}

@keyframes pulseRing {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

.loading-message {
  color: var(--ion-color-medium);
  font-size: 14px;
  text-align: center;
  display: flex;
  align-items: center;
  gap: 4px;
}

.loading-progress {
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-text {
  text-align: center;
  font-size: 12px;
  color: var(--ion-color-medium);
}

@media (max-width: 768px) {
  .spinner-container {
    padding: 16px;
    margin: 16px;
  }

  .loading-progress {
    width: 150px;
  }
}
</style>