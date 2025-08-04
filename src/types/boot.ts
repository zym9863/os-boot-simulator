// OS引导模拟器的类型定义

// 引导阶段枚举
export enum BootStage {
  POWER_ON = 'power_on',
  POST = 'post',
  BIOS_UEFI_INIT = 'bios_uefi_init',
  BOOTLOADER_LOAD = 'bootloader_load',
  KERNEL_LOAD = 'kernel_load',
  SYSTEM_SERVICES = 'system_services',
  DESKTOP_LOAD = 'desktop_load',
  COMPLETE = 'complete'
}

// 引导阶段状态
export enum StageStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  SUCCESS = 'success',
  ERROR = 'error',
  SKIPPED = 'skipped'
}

// 引导阶段信息
export interface BootStageInfo {
  id: BootStage;
  name: string;
  description: string;
  duration: number; // 模拟执行时间（毫秒）
  status: StageStatus;
  details: string[];
  errorMessage?: string;
  canSkip?: boolean;
  isOptional?: boolean;
}

// 引导故障类型
export enum BootErrorType {
  NO_OS_FOUND = 'no_os_found',
  BOOT_CONFIG_MISSING = 'boot_config_missing',
  HARDWARE_FAILURE = 'hardware_failure',
  CORRUPTED_BOOTLOADER = 'corrupted_bootloader',
  MEMORY_ERROR = 'memory_error',
  DISK_ERROR = 'disk_error',
  BIOS_SETTINGS_ERROR = 'bios_settings_error'
}

// 引导故障信息
export interface BootError {
  id: string;
  type: BootErrorType;
  title: string;
  description: string;
  symptoms: string[];
  solutions: BootSolution[];
  difficulty: 'easy' | 'medium' | 'hard';
  stage: BootStage;
}

// 故障解决方案
export interface BootSolution {
  id: string;
  title: string;
  description: string;
  steps: SolutionStep[];
  isCorrect: boolean;
  explanation?: string;
}

// 解决方案步骤
export interface SolutionStep {
  id: string;
  instruction: string;
  type: 'command' | 'bios_setting' | 'selection' | 'input';
  expectedInput?: string;
  options?: string[];
  validation?: (input: string) => boolean;
  feedback?: string;
}

// 模拟器状态
export interface SimulatorState {
  currentStage: BootStage;
  stages: BootStageInfo[];
  isRunning: boolean;
  isPaused: boolean;
  hasError: boolean;
  currentError?: BootError;
  progress: number; // 0-100
  mode: 'normal' | 'troubleshooting';
  logs: LogEntry[];
}

// 日志条目
export interface LogEntry {
  id: string;
  timestamp: number;
  level: 'info' | 'warning' | 'error' | 'debug';
  stage: BootStage;
  message: string;
  details?: any;
}

// BIOS/UEFI 设置
export interface BiosSettings {
  bootOrder: string[];
  secureBootEnabled: boolean;
  legacyBootEnabled: boolean;
  fastBootEnabled: boolean;
  virtualizationEnabled: boolean;
  memoryTest: boolean;
}

// 硬件信息
export interface HardwareInfo {
  cpu: {
    model: string;
    cores: number;
    frequency: string;
  };
  memory: {
    total: string;
    type: string;
  };
  storage: {
    type: string;
    capacity: string;
    interface: string;
  }[];
  motherboard: {
    model: string;
    biosVersion: string;
  };
}

// 故障排除会话
export interface TroubleshootingSession {
  id: string;
  errorId: string;
  startTime: number;
  currentStep: number;
  completedSteps: string[];
  userInputs: Record<string, string>;
  isCompleted: boolean;
  isSuccessful: boolean;
  score: number;
  hints: string[];
  timeSpent: number;
}