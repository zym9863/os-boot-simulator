import { ref, computed, reactive, readonly } from 'vue';
import {
  BootStage,
  StageStatus,
  SimulatorState,
  BootStageInfo,
  LogEntry,
  BootError
} from '../types/boot';
import { defaultBootStages, getNextStage, getPreviousStage } from '../data/bootStages';

// 全局状态
const state = reactive<SimulatorState>({
  currentStage: BootStage.POWER_ON,
  stages: [...defaultBootStages],
  isRunning: false,
  isPaused: false,
  hasError: false,
  currentError: undefined,
  progress: 0,
  mode: 'normal',
  logs: []
});

// 当前阶段索引
const currentStageIndex = computed(() => {
  return state.stages.findIndex(stage => stage.id === state.currentStage);
});

// 当前阶段信息
const currentStageInfo = computed(() => {
  return state.stages[currentStageIndex.value];
});

// 是否可以进行下一步
const canGoNext = computed(() => {
  return !state.isRunning && currentStageIndex.value < state.stages.length - 1;
});

// 是否可以进行上一步
const canGoPrevious = computed(() => {
  return !state.isRunning && currentStageIndex.value > 0;
});

// 是否已完成
const isComplete = computed(() => {
  return state.currentStage === BootStage.COMPLETE &&
         currentStageInfo.value?.status === StageStatus.SUCCESS;
});

// 添加日志
const addLog = (level: LogEntry['level'], message: string, details?: any) => {
  const log: LogEntry = {
    id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
    level,
    stage: state.currentStage,
    message,
    details
  };
  state.logs.push(log);
};

// 更新阶段状态
const updateStageStatus = (stageId: BootStage, status: StageStatus, errorMessage?: string) => {
  const stage = state.stages.find(s => s.id === stageId);
  if (stage) {
    stage.status = status;
    if (errorMessage) {
      stage.errorMessage = errorMessage;
    }
  }
};

// 计算进度
const calculateProgress = () => {
  const completedStages = state.stages.filter(stage =>
    stage.status === StageStatus.SUCCESS
  ).length;
  state.progress = Math.round((completedStages / state.stages.length) * 100);
};

// 重置模拟器
const reset = () => {
  state.currentStage = BootStage.POWER_ON;
  state.stages = defaultBootStages.map(stage => ({
    ...stage,
    status: StageStatus.PENDING,
    errorMessage: undefined
  }));
  state.isRunning = false;
  state.isPaused = false;
  state.hasError = false;
  state.currentError = undefined;
  state.progress = 0;
  state.mode = 'normal';
  state.logs = [];

  addLog('info', '模拟器已重置');
};

// 开始自动运行
const startAutoRun = async () => {
  if (state.isRunning) return;

  state.isRunning = true;
  state.isPaused = false;
  addLog('info', '开始自动运行引导流程');

  try {
    while (state.currentStage !== BootStage.COMPLETE && state.isRunning && !state.isPaused) {
      await runCurrentStage();
      if (!state.hasError) {
        await nextStage();
      } else {
        break;
      }
    }
  } catch (error) {
    addLog('error', '自动运行过程中发生错误', error);
    state.hasError = true;
  } finally {
    state.isRunning = false;
  }
};

// 暂停自动运行
const pauseAutoRun = () => {
  state.isPaused = true;
  addLog('info', '自动运行已暂停');
};

// 继续自动运行
const resumeAutoRun = () => {
  if (state.isPaused) {
    state.isPaused = false;
    addLog('info', '自动运行已继续');
    startAutoRun();
  }
};

// 停止自动运行
const stopAutoRun = () => {
  state.isRunning = false;
  state.isPaused = false;
  addLog('info', '自动运行已停止');
};

// 运行当前阶段
const runCurrentStage = async (): Promise<void> => {
  const stage = currentStageInfo.value;
  if (!stage) return;

  updateStageStatus(stage.id, StageStatus.RUNNING);
  addLog('info', `开始执行: ${stage.name}`);

  // 模拟阶段执行时间
  await new Promise(resolve => setTimeout(resolve, stage.duration));

  // 模拟可能的错误（10%概率）
  if (Math.random() < 0.1 && stage.id !== BootStage.COMPLETE) {
    updateStageStatus(stage.id, StageStatus.ERROR, '模拟错误');
    state.hasError = true;
    addLog('error', `${stage.name} 执行失败`);
    return;
  }

  updateStageStatus(stage.id, StageStatus.SUCCESS);
  addLog('info', `${stage.name} 执行成功`);
  calculateProgress();
};

// 手动执行下一阶段
const nextStage = async (): Promise<void> => {
  if (!canGoNext.value) return;

  const nextStageId = getNextStage(state.currentStage);
  if (nextStageId) {
    state.currentStage = nextStageId;
    addLog('info', `进入下一阶段: ${currentStageInfo.value?.name}`);
  }
};

// 手动执行上一阶段
const previousStage = (): void => {
  if (!canGoPrevious.value) return;

  const prevStageId = getPreviousStage(state.currentStage);
  if (prevStageId) {
    state.currentStage = prevStageId;
    // 重置当前阶段状态
    updateStageStatus(state.currentStage, StageStatus.PENDING);
    state.hasError = false;
    state.currentError = undefined;
    addLog('info', `返回上一阶段: ${currentStageInfo.value?.name}`);
  }
};

// 跳转到指定阶段
const goToStage = (stageId: BootStage): void => {
  if (state.isRunning) return;

  state.currentStage = stageId;
  state.hasError = false;
  state.currentError = undefined;
  addLog('info', `跳转到阶段: ${currentStageInfo.value?.name}`);
};

// 设置错误
const setError = (error: BootError): void => {
  state.hasError = true;
  state.currentError = error;
  state.mode = 'troubleshooting';
  updateStageStatus(state.currentStage, StageStatus.ERROR, error.description);
  addLog('error', `发生故障: ${error.title}`);
};

// 清除错误
const clearError = (): void => {
  state.hasError = false;
  state.currentError = undefined;
  state.mode = 'normal';
  updateStageStatus(state.currentStage, StageStatus.PENDING);
  addLog('info', '故障已清除');
};

// 切换模式
const switchMode = (mode: 'normal' | 'troubleshooting'): void => {
  state.mode = mode;
  addLog('info', `切换到${mode === 'normal' ? '正常' : '故障排除'}模式`);
};

// 导出composable
export const useBootSimulator = () => {
  return {
    // 状态
    state: readonly(state),
    currentStageIndex,
    currentStageInfo,
    canGoNext,
    canGoPrevious,
    isComplete,

    // 方法
    reset,
    startAutoRun,
    pauseAutoRun,
    resumeAutoRun,
    stopAutoRun,
    runCurrentStage,
    nextStage,
    previousStage,
    goToStage,
    setError,
    clearError,
    switchMode,
    addLog
  };
};