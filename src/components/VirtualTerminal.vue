<template>
  <div class="virtual-terminal">
    <div class="terminal-header">
      <div class="terminal-title">{{ title }}</div>
      <div class="terminal-controls">
        <button @click="clearTerminal" class="control-btn">清除</button>
        <button @click="$emit('close')" class="control-btn close">×</button>
      </div>
    </div>

    <div class="terminal-body" ref="terminalBody">
      <div class="terminal-content">
        <!-- 历史输出 -->
        <div
          v-for="(line, index) in outputLines"
          :key="index"
          :class="['output-line', line.type]"
        >
          <span v-if="line.type === 'command'" class="prompt">{{ prompt }}</span>
          <span class="line-content">{{ line.content }}</span>
        </div>

        <!-- 当前输入行 -->
        <div class="input-line" v-if="!isCompleted">
          <span class="prompt">{{ prompt }}</span>
          <input
            ref="commandInput"
            v-model="currentCommand"
            @keydown="handleKeydown"
            @keyup="handleKeyup"
            class="command-input"
            :placeholder="placeholder"
            autocomplete="off"
            spellcheck="false"
          />
          <span class="cursor" :class="{ blink: showCursor }">_</span>
        </div>

        <!-- 完成状态 -->
        <div v-if="isCompleted" class="completion-message">
          <span class="success">{{ completionMessage }}</span>
        </div>
      </div>
    </div>

    <div class="terminal-footer" v-if="showHelp">
      <div class="help-text">
        <span>提示: {{ currentHint }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick, onMounted, onUnmounted } from 'vue';

// Props
interface Props {
  title?: string;
  prompt?: string;
  placeholder?: string;
  expectedCommands?: string[];
  showHelp?: boolean;
  autoComplete?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Command Prompt',
  prompt: 'C:\\>',
  placeholder: '输入命令...',
  expectedCommands: () => [],
  showHelp: true,
  autoComplete: true
});

// Emits
const emit = defineEmits<{
  command: [command: string];
  complete: [success: boolean];
  close: [];
}>();

// 响应式数据
const terminalBody = ref<HTMLElement>();
const commandInput = ref<HTMLInputElement>();
const currentCommand = ref('');
const outputLines = reactive<Array<{type: string, content: string}>>([]);
const commandHistory = reactive<string[]>([]);
const historyIndex = ref(-1);
const showCursor = ref(true);
const isCompleted = ref(false);
const completionMessage = ref('');
const currentStep = ref(0);

// 计算属性
const currentHint = computed(() => {
  if (props.expectedCommands.length > currentStep.value) {
    return `尝试输入: ${props.expectedCommands[currentStep.value]}`;
  }
  return '输入命令并按回车执行';
});

// 方法
const addOutputLine = (content: string, type: string = 'output') => {
  outputLines.push({ type, content });
  nextTick(() => {
    scrollToBottom();
  });
};

const scrollToBottom = () => {
  if (terminalBody.value) {
    terminalBody.value.scrollTop = terminalBody.value.scrollHeight;
  }
};

const clearTerminal = () => {
  outputLines.splice(0);
  currentCommand.value = '';
  historyIndex.value = -1;
  currentStep.value = 0;
  isCompleted.value = false;
  completionMessage.value = '';
  focusInput();
};

const focusInput = () => {
  nextTick(() => {
    commandInput.value?.focus();
  });
};

const executeCommand = () => {
  const command = currentCommand.value.trim();
  if (!command) return;

  // 添加命令到输出
  addOutputLine(command, 'command');

  // 添加到历史记录
  commandHistory.push(command);
  historyIndex.value = -1;

  // 检查命令是否正确
  const isCorrect = checkCommand(command);

  // 模拟命令执行结果
  simulateCommandResult(command, isCorrect);

  // 清空当前输入
  currentCommand.value = '';

  // 发送事件
  emit('command', command);

  // 检查是否完成所有步骤
  if (isCorrect) {
    currentStep.value++;
    if (currentStep.value >= props.expectedCommands.length) {
      completeExercise(true);
    }
  }
};

const checkCommand = (command: string): boolean => {
  if (props.expectedCommands.length === 0) return true;

  const expectedCommand = props.expectedCommands[currentStep.value];
  return command.toLowerCase() === expectedCommand.toLowerCase();
};

const simulateCommandResult = (command: string, isCorrect: boolean) => {
  if (isCorrect) {
    addOutputLine('命令执行成功', 'success');
    if (command.toLowerCase().includes('bootrec')) {
      addOutputLine('Boot record operation completed successfully.', 'output');
    } else if (command.toLowerCase().includes('chkdsk')) {
      addOutputLine('The file system has been verified and no errors were found.', 'output');
    } else {
      addOutputLine('Operation completed successfully.', 'output');
    }
  } else {
    addOutputLine(`'${command}' 不是内部或外部命令，也不是可运行的程序或批处理文件。`, 'error');
  }
  addOutputLine('', 'output'); // 空行
};

const completeExercise = (success: boolean) => {
  isCompleted.value = true;
  completionMessage.value = success ? '恭喜！所有命令都执行正确！' : '练习未完成，请重试。';
  emit('complete', success);
};

const handleKeydown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Enter':
      executeCommand();
      break;
    case 'ArrowUp':
      navigateHistory(-1);
      event.preventDefault();
      break;
    case 'ArrowDown':
      navigateHistory(1);
      event.preventDefault();
      break;
    case 'Tab':
      if (props.autoComplete) {
        autoCompleteCommand();
        event.preventDefault();
      }
      break;
  }
};

const handleKeyup = (event: KeyboardEvent) => {
  // 处理其他按键事件
};

const navigateHistory = (direction: number) => {
  if (commandHistory.length === 0) return;

  const newIndex = historyIndex.value + direction;
  if (newIndex >= -1 && newIndex < commandHistory.length) {
    historyIndex.value = newIndex;
    if (newIndex === -1) {
      currentCommand.value = '';
    } else {
      currentCommand.value = commandHistory[commandHistory.length - 1 - newIndex];
    }
  }
};

const autoCompleteCommand = () => {
  if (props.expectedCommands.length > currentStep.value) {
    const expectedCommand = props.expectedCommands[currentStep.value];
    const currentInput = currentCommand.value.toLowerCase();

    if (expectedCommand.toLowerCase().startsWith(currentInput)) {
      currentCommand.value = expectedCommand;
    }
  }
};

// 光标闪烁
let cursorInterval: ReturnType<typeof setInterval>;

onMounted(() => {
  focusInput();
  cursorInterval = setInterval(() => {
    showCursor.value = !showCursor.value;
  }, 500);

  // 添加欢迎信息
  addOutputLine('Microsoft Windows [Version 10.0.19041.1]', 'output');
  addOutputLine('(c) Microsoft Corporation. All rights reserved.', 'output');
  addOutputLine('', 'output');
});

onUnmounted(() => {
  if (cursorInterval) {
    clearInterval(cursorInterval);
  }
});
</script>

<style scoped>
.virtual-terminal {
  width: 100%;
  height: 100%;
  background: #000;
  color: #c0c0c0;
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  border: 1px solid #333;
}

.terminal-header {
  background: #1e1e1e;
  padding: 8px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #333;
}

.terminal-title {
  color: #ffffff;
  font-weight: bold;
  font-size: 12px;
}

.terminal-controls {
  display: flex;
  gap: 8px;
}

.control-btn {
  background: #333;
  color: #c0c0c0;
  border: none;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 11px;
  border-radius: 2px;
  transition: background-color 0.2s;
}

.control-btn:hover {
  background: #555;
}

.control-btn.close {
  background: #d32f2f;
  color: #fff;
}

.control-btn.close:hover {
  background: #f44336;
}

.terminal-body {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  background: #000;
}

.terminal-content {
  min-height: 100%;
}

.output-line {
  margin: 2px 0;
  line-height: 1.4;
  word-wrap: break-word;
}

.output-line.command {
  color: #ffffff;
}

.output-line.success {
  color: #00ff00;
}

.output-line.error {
  color: #ff6b6b;
}

.output-line.output {
  color: #c0c0c0;
}

.prompt {
  color: #00ff00;
  margin-right: 4px;
}

.line-content {
  white-space: pre-wrap;
}

.input-line {
  display: flex;
  align-items: center;
  margin: 2px 0;
}

.command-input {
  background: transparent;
  border: none;
  color: #ffffff;
  font-family: inherit;
  font-size: inherit;
  outline: none;
  flex: 1;
  margin-left: 4px;
}

.command-input::placeholder {
  color: #666;
}

.cursor {
  color: #ffffff;
  margin-left: 2px;
}

.cursor.blink {
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.completion-message {
  margin: 12px 0;
  padding: 8px;
  background: #1a4a1a;
  border: 1px solid #00ff00;
  border-radius: 4px;
}

.completion-message .success {
  color: #00ff00;
  font-weight: bold;
}

.terminal-footer {
  background: #1e1e1e;
  padding: 8px 12px;
  border-top: 1px solid #333;
}

.help-text {
  font-size: 12px;
  color: #888;
}

/* 滚动条样式 */
.terminal-body::-webkit-scrollbar {
  width: 8px;
}

.terminal-body::-webkit-scrollbar-track {
  background: #1e1e1e;
}

.terminal-body::-webkit-scrollbar-thumb {
  background: #555;
  border-radius: 4px;
}

.terminal-body::-webkit-scrollbar-thumb:hover {
  background: #777;
}

@media (max-width: 768px) {
  .virtual-terminal {
    font-size: 12px;
  }

  .terminal-header {
    padding: 6px 8px;
  }

  .terminal-body {
    padding: 8px;
  }

  .terminal-controls {
    gap: 4px;
  }

  .control-btn {
    padding: 2px 6px;
    font-size: 10px;
  }
}

/* 选中文本样式 */
::selection {
  background: #264f78;
  color: #ffffff;
}

::-moz-selection {
  background: #264f78;
  color: #ffffff;
}
</style>