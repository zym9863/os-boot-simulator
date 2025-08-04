<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>故障排除演练</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="troubleshooting-container">
        <!-- 故障选择 -->
        <div v-if="!selectedError" class="error-selection">
          <ion-card>
            <ion-card-header>
              <ion-card-title>选择故障场景</ion-card-title>
              <ion-card-subtitle>选择一个常见的引导故障进行演练</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <ion-list>
                <ion-item
                  v-for="error in commonBootErrors"
                  :key="error.id"
                  @click="selectError(error)"
                  button
                >
                  <ion-icon
                    :icon="alertCircleOutline"
                    :color="getDifficultyColor(error.difficulty)"
                    slot="start"
                  ></ion-icon>
                  <ion-label>
                    <h3>{{ error.title }}</h3>
                    <p>{{ error.description }}</p>
                  </ion-label>
                  <ion-badge
                    :color="getDifficultyColor(error.difficulty)"
                    slot="end"
                  >
                    {{ getDifficultyText(error.difficulty) }}
                  </ion-badge>
                </ion-item>
              </ion-list>
            </ion-card-content>
          </ion-card>
        </div>

        <!-- 故障演练界面 -->
        <div v-else class="error-simulation">
          <!-- 故障信息 -->
          <ion-card>
            <ion-card-header>
              <ion-card-title>{{ selectedError.title }}</ion-card-title>
              <ion-card-subtitle>{{ selectedError.description }}</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <div class="error-info">
                <div class="info-section">
                  <h4>故障症状:</h4>
                  <ion-list>
                    <ion-item v-for="symptom in selectedError.symptoms" :key="symptom">
                      <ion-icon :icon="warningOutline" color="warning" slot="start"></ion-icon>
                      <ion-label>{{ symptom }}</ion-label>
                    </ion-item>
                  </ion-list>
                </div>
              </div>
            </ion-card-content>
          </ion-card>

          <!-- 模拟屏幕 -->
          <ion-card class="simulation-screen">
            <ion-card-header>
              <ion-card-title>模拟屏幕</ion-card-title>
              <ion-card-subtitle>
                <ion-button
                  v-if="selectedError.type === 'bios_settings_error'"
                  @click="showBios = true"
                  size="small"
                  fill="outline"
                >
                  进入BIOS设置
                </ion-button>
                <ion-button
                  v-if="selectedError.type === 'boot_config_missing'"
                  @click="showTerminal = true"
                  size="small"
                  fill="outline"
                >
                  打开命令提示符
                </ion-button>
              </ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <div class="screen-container">
                <div class="screen">
                  <div class="screen-content">
                    <div v-if="selectedError.type === 'no_os_found'" class="error-screen">
                      <div class="error-text">
                        <h2>Operating System not found</h2>
                        <p>Press any key to restart</p>
                      </div>
                    </div>
                    <div v-else-if="selectedError.type === 'boot_config_missing'" class="error-screen">
                      <div class="error-text">
                        <h2>Windows Boot Manager</h2>
                        <p>Boot Configuration Data is missing</p>
                        <p>Error code: 0xc000000f</p>
                        <p>Press F8 for startup options</p>
                      </div>
                    </div>
                    <div v-else-if="selectedError.type === 'hardware_failure'" class="error-screen">
                      <div class="error-text">
                        <h2>Memory Error</h2>
                        <p>BEEP BEEP BEEP...</p>
                        <p>No display output</p>
                      </div>
                    </div>
                    <div v-else-if="selectedError.type === 'bios_settings_error'" class="error-screen">
                      <div class="error-text">
                        <h2>No bootable device found</h2>
                        <p>Press F2 to enter BIOS setup</p>
                        <p>Press F12 for boot menu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ion-card-content>
          </ion-card>

          <!-- 解决方案选择 -->
          <ion-card>
            <ion-card-header>
              <ion-card-title>选择解决方案</ion-card-title>
              <ion-card-subtitle>选择你认为正确的解决方案</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <ion-radio-group v-model="selectedSolution">
                <ion-item v-for="solution in selectedError.solutions" :key="solution.id">
                  <ion-radio :value="solution.id" slot="start"></ion-radio>
                  <ion-label>
                    <h3>{{ solution.title }}</h3>
                    <p>{{ solution.description }}</p>
                  </ion-label>
                </ion-item>
              </ion-radio-group>

              <div class="solution-actions">
                <ion-button
                  @click="checkSolution"
                  :disabled="!selectedSolution"
                  color="primary"
                  expand="block"
                >
                  检查答案
                </ion-button>
              </div>
            </ion-card-content>
          </ion-card>

          <!-- 结果显示 -->
          <ion-card v-if="showResult">
            <ion-card-header>
              <ion-card-title>
                <ion-icon
                  :icon="isCorrect ? checkmarkCircleOutline : closeCircleOutline"
                  :color="isCorrect ? 'success' : 'danger'"
                ></ion-icon>
                {{ isCorrect ? '正确!' : '错误!' }}
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <p>{{ currentSolutionExplanation }}</p>

              <div class="result-actions">
                <ion-button @click="resetExercise" color="medium" fill="outline">
                  重新开始
                </ion-button>
                <ion-button @click="backToSelection" color="primary" fill="outline">
                  选择其他故障
                </ion-button>
              </div>
            </ion-card-content>
          </ion-card>
        </div>
      </div>
    </ion-content>

    <!-- BIOS 模态框 -->
    <ion-modal :is-open="showBios" @did-dismiss="showBios = false">
      <ion-header>
        <ion-toolbar>
          <ion-title>BIOS Setup</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="showBios = false">
              <ion-icon :icon="closeOutline"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <VirtualBios @exit="handleBiosExit" />
      </ion-content>
    </ion-modal>

    <!-- 终端模态框 -->
    <ion-modal :is-open="showTerminal" @did-dismiss="showTerminal = false">
      <ion-header>
        <ion-toolbar>
          <ion-title>Windows Recovery Environment</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="showTerminal = false">
              <ion-icon :icon="closeOutline"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <VirtualTerminal
          title="Command Prompt"
          prompt="X:\Windows\system32>"
          :expected-commands="getExpectedCommands()"
          @command="handleTerminalCommand"
          @complete="handleTerminalComplete"
          @close="showTerminal = false"
        />
      </ion-content>
    </ion-modal>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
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
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonBadge,
  IonRadioGroup,
  IonRadio,
  IonButton,
  IonModal
} from '@ionic/vue';
import {
  alertCircleOutline,
  warningOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  closeOutline
} from 'ionicons/icons';
import VirtualBios from '../components/VirtualBios.vue';
import VirtualTerminal from '../components/VirtualTerminal.vue';
import { commonBootErrors } from '../data/bootErrors';
import { BootError } from '../types/boot';

// 响应式数据
const selectedError = ref<BootError | null>(null);
const selectedSolution = ref<string>('');
const showResult = ref(false);
const isCorrect = ref(false);
const showBios = ref(false);
const showTerminal = ref(false);
const biosFixed = ref(false);
const terminalFixed = ref(false);

// 计算属性
const currentSolutionExplanation = computed(() => {
  if (!selectedError.value || !selectedSolution.value) return '';

  const solution = selectedError.value.solutions.find(s => s.id === selectedSolution.value);
  return solution?.explanation || '';
});

// 方法
const selectError = (error: BootError) => {
  selectedError.value = error;
  resetExercise();
};

const checkSolution = () => {
  if (!selectedError.value || !selectedSolution.value) return;

  const solution = selectedError.value.solutions.find(s => s.id === selectedSolution.value);
  isCorrect.value = solution?.isCorrect || false;
  showResult.value = true;
};

const resetExercise = () => {
  selectedSolution.value = '';
  showResult.value = false;
  isCorrect.value = false;
};

const backToSelection = () => {
  selectedError.value = null;
  resetExercise();
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return 'success';
    case 'medium':
      return 'warning';
    case 'hard':
      return 'danger';
    default:
      return 'medium';
  }
};

const getDifficultyText = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return '简单';
    case 'medium':
      return '中等';
    case 'hard':
      return '困难';
    default:
      return '未知';
  }
};

const getExpectedCommands = (): string[] => {
  if (!selectedError.value) return [];

  if (selectedError.value.type === 'boot_config_missing') {
    return ['bootrec /fixmbr', 'bootrec /fixboot', 'bootrec /rebuildbcd'];
  }

  return [];
};

const handleBiosExit = (settings: any) => {
  showBios.value = false;
  if (settings) {
    // 检查BIOS设置是否正确
    const bootOrder = settings.bootOrder;
    if (bootOrder && bootOrder[0]?.id === 'hdd' && bootOrder[0]?.status === 'enabled') {
      biosFixed.value = true;
      // 自动选择正确答案
      if (selectedError.value) {
        const correctSolution = selectedError.value.solutions.find(s => s.isCorrect);
        if (correctSolution) {
          selectedSolution.value = correctSolution.id;
        }
      }
    }
  }
};

const handleTerminalCommand = (command: string) => {
  console.log('Terminal command:', command);
};

const handleTerminalComplete = (success: boolean) => {
  showTerminal.value = false;
  if (success) {
    terminalFixed.value = true;
    // 自动选择正确答案
    if (selectedError.value) {
      const correctSolution = selectedError.value.solutions.find(s => s.isCorrect);
      if (correctSolution) {
        selectedSolution.value = correctSolution.id;
      }
    }
  }
};
</script>

<style scoped>
.troubleshooting-container {
  padding: 16px;
  max-width: 1000px;
  margin: 0 auto;
}

.error-selection {
  margin-bottom: 20px;
}

.error-simulation {
  margin-bottom: 20px;
}

.error-info {
  margin-bottom: 16px;
}

.info-section h4 {
  margin: 0 0 12px 0;
  color: var(--ion-color-primary);
}

.simulation-screen {
  margin-bottom: 20px;
}

.screen-container {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.screen {
  width: 100%;
  max-width: 600px;
  height: 300px;
  background: #000;
  border: 8px solid #333;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.screen-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-screen {
  color: #fff;
  text-align: center;
  font-family: 'Courier New', monospace;
}

.error-text h2 {
  color: #ff6b6b;
  margin-bottom: 20px;
  font-size: 18px;
}

.error-text p {
  color: #fff;
  margin: 8px 0;
  font-size: 14px;
}

.solution-actions {
  margin-top: 20px;
}

.result-actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .troubleshooting-container {
    padding: 12px;
  }

  .screen {
    height: 200px;
  }

  .error-text h2 {
    font-size: 16px;
  }

  .error-text p {
    font-size: 12px;
  }

  .result-actions {
    flex-direction: column;
  }

  .result-actions ion-button {
    width: 100%;
  }
}

.screen::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    transparent 50%,
    rgba(0, 255, 0, 0.03) 50%
  );
  background-size: 100% 4px;
  pointer-events: none;
}

.screen::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 0%,
    rgba(0, 0, 0, 0.3) 100%
  );
  pointer-events: none;
}
</style>