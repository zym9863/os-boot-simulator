<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>OS引导模拟器</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">OS引导模拟器</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <div class="welcome-section animate-fade-in">
          <ion-icon :icon="desktopOutline" size="large" class="main-icon animate-pulse"></ion-icon>
          <h1 class="animate-slide-in-left animate-delay-200">欢迎使用OS引导模拟器</h1>
          <p class="description animate-slide-in-right animate-delay-300">
            学习和理解操作系统启动过程的交互式教育工具
          </p>
        </div>

        <div class="features-section">
          <ion-card class="feature-card hover-lift transition-all animate-fade-in animate-delay-500" @click="goToSimulator">
            <ion-card-header>
              <ion-card-title>
                <ion-icon :icon="playCircleOutline" class="feature-icon"></ion-icon>
                交互式引导流程
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
              以图形化、分步骤的方式动态展示从按下电源键到进入操作系统的完整流程
            </ion-card-content>
          </ion-card>

          <ion-card class="feature-card hover-lift transition-all animate-fade-in animate-delay-500" @click="goToTroubleshooting">
            <ion-card-header>
              <ion-card-title>
                <ion-icon :icon="constructOutline" class="feature-icon"></ion-icon>
                故障排除演练
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
              模拟常见的操作系统启动失败场景，通过交互式操作学习故障排除方法
            </ion-card-content>
          </ion-card>
        </div>

        <div class="info-section animate-fade-in animate-delay-500">
          <ion-chip color="primary" class="hover-scale transition-fast">
            <ion-icon :icon="informationCircleOutline"></ion-icon>
            <ion-label>教育工具</ion-label>
          </ion-chip>
          <ion-chip color="secondary" class="hover-scale transition-fast">
            <ion-icon :icon="schoolOutline"></ion-icon>
            <ion-label>互动学习</ion-label>
          </ion-chip>
          <ion-chip color="tertiary" class="hover-scale transition-fast">
            <ion-icon :icon="codeSlashOutline"></ion-icon>
            <ion-label>技术演示</ion-label>
          </ion-chip>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonChip,
  IonLabel
} from '@ionic/vue';
import {
  desktopOutline,
  playCircleOutline,
  constructOutline,
  informationCircleOutline,
  schoolOutline,
  codeSlashOutline
} from 'ionicons/icons';
import { useRouter } from 'vue-router';

const router = useRouter();

const goToSimulator = () => {
  router.push('/simulator');
};

const goToTroubleshooting = () => {
  router.push('/troubleshooting');
};
</script>

<style scoped>
#container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.welcome-section {
  text-align: center;
  margin-bottom: 40px;
}

.main-icon {
  color: var(--ion-color-primary);
  margin-bottom: 16px;
}

.welcome-section h1 {
  font-size: 28px;
  font-weight: bold;
  margin: 16px 0;
  color: var(--ion-color-primary);
}

.description {
  font-size: 16px;
  color: var(--ion-color-medium);
  line-height: 1.5;
  margin: 0 auto;
  max-width: 400px;
}

.features-section {
  margin-bottom: 40px;
}

.feature-card {
  margin-bottom: 16px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  margin-right: 8px;
  color: var(--ion-color-primary);
}

.info-section {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  #container {
    padding: 16px;
  }

  .welcome-section h1 {
    font-size: 24px;
  }

  .description {
    font-size: 14px;
  }
}
</style>
