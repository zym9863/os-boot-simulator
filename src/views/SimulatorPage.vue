<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>引导流程模拟器</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="simulator-container">
        <!-- 控制面板 -->
        <div class="control-panel animate-fade-in">
          <ion-card class="hover-lift transition-all">
            <ion-card-header>
              <ion-card-title>控制面板</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <div class="control-buttons">
                <ion-button
                  @click="startAutoRun"
                  :disabled="state.isRunning"
                  color="success"
                  fill="solid"
                >
                  <ion-icon :icon="playOutline" slot="start"></ion-icon>
                  自动运行
                </ion-button>

                <ion-button
                  @click="state.isPaused ? resumeAutoRun() : pauseAutoRun()"
                  :disabled="!state.isRunning"
                  color="warning"
                  fill="solid"
                >
                  <ion-icon :icon="state.isPaused ? playOutline : pauseOutline" slot="start"></ion-icon>
                  {{ state.isPaused ? '继续' : '暂停' }}
                </ion-button>

                <ion-button
                  @click="stopAutoRun"
                  :disabled="!state.isRunning"
                  color="danger"
                  fill="solid"
                >
                  <ion-icon :icon="stopOutline" slot="start"></ion-icon>
                  停止
                </ion-button>

                <ion-button
                  @click="reset"
                  :disabled="state.isRunning"
                  color="medium"
                  fill="outline"
                >
                  <ion-icon :icon="refreshOutline" slot="start"></ion-icon>
                  重置
                </ion-button>
              </div>

              <div class="manual-controls">
                <ion-button
                  @click="previousStage"
                  :disabled="!canGoPrevious || state.isRunning"
                  size="small"
                  fill="outline"
                >
                  <ion-icon :icon="chevronBackOutline" slot="start"></ion-icon>
                  上一步
                </ion-button>

                <ion-button
                  @click="runCurrentStage().then(() => nextStage())"
                  :disabled="!canGoNext || state.isRunning"
                  size="small"
                  fill="outline"
                >
                  下一步
                  <ion-icon :icon="chevronForwardOutline" slot="end"></ion-icon>
                </ion-button>
              </div>
            </ion-card-content>
          </ion-card>
        </div>

        <!-- 进度显示 -->
        <div class="progress-section animate-fade-in animate-delay-200">
          <ion-card class="hover-lift transition-all">
            <ion-card-header>
              <ion-card-title>启动进度</ion-card-title>
              <ion-card-subtitle>{{ state.progress }}% 完成</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <ion-progress-bar
                :value="state.progress / 100"
                color="primary"
                class="animated-progress"
              ></ion-progress-bar>
              <div class="progress-info">
                <span>当前阶段: {{ currentStageInfo?.name }}</span>
                <span>{{ currentStageIndex + 1 }} / {{ state.stages.length }}</span>
              </div>
            </ion-card-content>
          </ion-card>
        </div>

        <!-- 阶段列表 -->
        <div class="stages-section animate-fade-in animate-delay-300">
          <ion-card class="hover-lift transition-all">
            <ion-card-header>
              <ion-card-title>引导阶段</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <ion-list>
                <ion-item
                  v-for="(stage, index) in state.stages"
                  :key="stage.id"
                  :class="{
                    'current-stage': stage.id === state.currentStage,
                    'animate-pulse': stage.status === 'running'
                  }"
                  @click="goToStage(stage.id)"
                  button
                  :disabled="state.isRunning"
                  class="transition-all"
                >
                  <ion-icon
                    :icon="getStageIcon(stage.status)"
                    :color="getStageColor(stage.status)"
                    slot="start"
                  ></ion-icon>
                  <ion-label>
                    <h3>{{ stage.name }}</h3>
                    <p>{{ stage.description }}</p>
                    <p v-if="stage.errorMessage" class="error-message">
                      {{ stage.errorMessage }}
                    </p>
                  </ion-label>
                  <ion-badge
                    :color="getStageColor(stage.status)"
                    slot="end"
                  >
                    {{ getStatusText(stage.status) }}
                  </ion-badge>
                </ion-item>
              </ion-list>
            </ion-card-content>
          </ion-card>
        </div>

        <!-- 当前阶段详情 -->
        <div class="stage-details animate-fade-in animate-delay-500" v-if="currentStageInfo">
          <ion-card class="hover-lift transition-all">
            <ion-card-header>
              <ion-card-title>{{ currentStageInfo.name }}</ion-card-title>
              <ion-card-subtitle>{{ currentStageInfo.description }}</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <div class="stage-info">
                <div class="info-item">
                  <strong>预计时间:</strong> {{ currentStageInfo.duration }}ms
                </div>
                <div class="info-item">
                  <strong>状态:</strong>
                  <ion-badge :color="getStageColor(currentStageInfo.status)">
                    {{ getStatusText(currentStageInfo.status) }}
                  </ion-badge>
                </div>
              </div>

              <div class="stage-details-list">
                <h4>详细步骤:</h4>
                <ion-list>
                  <ion-item v-for="detail in currentStageInfo.details" :key="detail">
                    <ion-icon :icon="checkmarkCircleOutline" slot="start" color="success"></ion-icon>
                    <ion-label>{{ detail }}</ion-label>
                  </ion-item>
                </ion-list>
              </div>
            </ion-card-content>
          </ion-card>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonProgressBar,
  IonList,
  IonItem,
  IonLabel,
  IonBadge
} from '@ionic/vue';
import {
  playOutline,
  pauseOutline,
  stopOutline,
  refreshOutline,
  chevronBackOutline,
  chevronForwardOutline,
  checkmarkCircleOutline,
  timeOutline,
  alertCircleOutline,
  closeCircleOutline,
  ellipseOutline
} from 'ionicons/icons';
import { useBootSimulator } from '../composables/useBootSimulator';
import { StageStatus } from '../types/boot';

const {
  state,
  currentStageIndex,
  currentStageInfo,
  canGoNext,
  canGoPrevious,
  reset,
  startAutoRun,
  pauseAutoRun,
  resumeAutoRun,
  stopAutoRun,
  runCurrentStage,
  nextStage,
  previousStage,
  goToStage
} = useBootSimulator();

// 获取阶段图标
const getStageIcon = (status: StageStatus) => {
  switch (status) {
    case StageStatus.SUCCESS:
      return checkmarkCircleOutline;
    case StageStatus.RUNNING:
      return timeOutline;
    case StageStatus.ERROR:
      return closeCircleOutline;
    case StageStatus.SKIPPED:
      return alertCircleOutline;
    default:
      return ellipseOutline;
  }
};

// 获取阶段颜色
const getStageColor = (status: StageStatus) => {
  switch (status) {
    case StageStatus.SUCCESS:
      return 'success';
    case StageStatus.RUNNING:
      return 'primary';
    case StageStatus.ERROR:
      return 'danger';
    case StageStatus.SKIPPED:
      return 'warning';
    default:
      return 'medium';
  }
};

// 获取状态文本
const getStatusText = (status: StageStatus) => {
  switch (status) {
    case StageStatus.PENDING:
      return '等待中';
    case StageStatus.RUNNING:
      return '运行中';
    case StageStatus.SUCCESS:
      return '成功';
    case StageStatus.ERROR:
      return '错误';
    case StageStatus.SKIPPED:
      return '跳过';
    default:
      return '未知';
  }
};
</script>

<style scoped>
.simulator-container {
  padding: 16px;
  max-width: 1200px;
  margin: 0 auto;
}

.control-panel {
  margin-bottom: 20px;
}

.control-buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.manual-controls {
  display: flex;
  gap: 8px;
  justify-content: center;
  padding-top: 16px;
  border-top: 1px solid var(--ion-color-light);
}

.progress-section {
  margin-bottom: 20px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 14px;
  color: var(--ion-color-medium);
}

.stages-section {
  margin-bottom: 20px;
}

.current-stage {
  --background: var(--ion-color-primary-tint);
  --color: var(--ion-color-primary-contrast);
  border-left: 4px solid var(--ion-color-primary);
}

.animated-progress {
  transition: all 0.5s ease;
}

.animated-progress::part(track) {
  transition: all 0.5s ease;
}

.animated-progress::part(progress) {
  transition: all 0.5s ease;
}

.error-message {
  color: var(--ion-color-danger) !important;
  font-style: italic;
}

.stage-details {
  margin-bottom: 20px;
}

.stage-info {
  margin-bottom: 16px;
}

.info-item {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stage-details-list h4 {
  margin: 16px 0 8px 0;
  color: var(--ion-color-primary);
}

@media (max-width: 768px) {
  .simulator-container {
    padding: 12px;
  }

  .control-buttons {
    flex-direction: column;
  }

  .control-buttons ion-button {
    width: 100%;
  }

  .manual-controls {
    flex-direction: column;
  }

  .progress-info {
    flex-direction: column;
    gap: 4px;
  }
}

@media (min-width: 992px) {
  .simulator-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .control-panel,
  .progress-section {
    grid-column: 1 / -1;
  }
}
</style>