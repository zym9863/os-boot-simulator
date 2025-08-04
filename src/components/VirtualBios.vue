<template>
  <div class="virtual-bios">
    <div class="bios-screen">
      <div class="bios-header">
        <div class="bios-title">BIOS Setup Utility</div>
        <div class="bios-version">Version 2.0.1</div>
      </div>

      <div class="bios-content">
        <div class="bios-menu">
          <div class="menu-tabs">
            <div
              v-for="tab in tabs"
              :key="tab.id"
              :class="['menu-tab', { active: currentTab === tab.id }]"
              @click="currentTab = tab.id"
            >
              {{ tab.name }}
            </div>
          </div>

          <div class="menu-content">
            <!-- Main Tab -->
            <div v-if="currentTab === 'main'" class="tab-content">
              <div class="bios-section">
                <h3>System Information</h3>
                <div class="info-row">
                  <span class="label">BIOS Version:</span>
                  <span class="value">{{ biosInfo.version }}</span>
                </div>
                <div class="info-row">
                  <span class="label">CPU:</span>
                  <span class="value">{{ biosInfo.cpu }}</span>
                </div>
                <div class="info-row">
                  <span class="label">Memory:</span>
                  <span class="value">{{ biosInfo.memory }}</span>
                </div>
                <div class="info-row">
                  <span class="label">System Date:</span>
                  <span class="value">{{ currentDate }}</span>
                </div>
              </div>
            </div>

            <!-- Boot Tab -->
            <div v-if="currentTab === 'boot'" class="tab-content">
              <div class="bios-section">
                <h3>Boot Priority Order</h3>
                <div class="boot-order">
                  <div
                    v-for="(device, index) in bootOrder"
                    :key="device.id"
                    :class="['boot-device', { selected: selectedDevice === index }]"
                    @click="selectedDevice = index"
                  >
                    <span class="device-number">{{ index + 1 }}.</span>
                    <span class="device-name">{{ device.name }}</span>
                    <span class="device-status" :class="device.status">
                      {{ device.status === 'enabled' ? '[Enabled]' : '[Disabled]' }}
                    </span>
                  </div>
                </div>

                <div class="boot-controls">
                  <div class="control-hint">
                    <span>Use ↑↓ to select, +/- to move, Enter to enable/disable</span>
                  </div>
                  <div class="control-buttons">
                    <button
                      @click="moveDeviceUp"
                      :disabled="selectedDevice === 0"
                      class="bios-button"
                    >
                      Move Up (+)
                    </button>
                    <button
                      @click="moveDeviceDown"
                      :disabled="selectedDevice === bootOrder.length - 1"
                      class="bios-button"
                    >
                      Move Down (-)
                    </button>
                    <button
                      @click="toggleDevice"
                      class="bios-button"
                    >
                      Toggle (Enter)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Security Tab -->
            <div v-if="currentTab === 'security'" class="tab-content">
              <div class="bios-section">
                <h3>Security Settings</h3>
                <div class="setting-row">
                  <span class="setting-label">Secure Boot:</span>
                  <span
                    class="setting-value clickable"
                    @click="toggleSecureBoot"
                  >
                    {{ securitySettings.secureBoot ? 'Enabled' : 'Disabled' }}
                  </span>
                </div>
                <div class="setting-row">
                  <span class="setting-label">Legacy Boot:</span>
                  <span
                    class="setting-value clickable"
                    @click="toggleLegacyBoot"
                  >
                    {{ securitySettings.legacyBoot ? 'Enabled' : 'Disabled' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Exit Tab -->
            <div v-if="currentTab === 'exit'" class="tab-content">
              <div class="bios-section">
                <h3>Exit Options</h3>
                <div class="exit-options">
                  <button @click="saveAndExit" class="exit-button save">
                    Save Changes and Exit (F10)
                  </button>
                  <button @click="discardAndExit" class="exit-button discard">
                    Discard Changes and Exit
                  </button>
                  <button @click="loadDefaults" class="exit-button defaults">
                    Load Setup Defaults (F9)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bios-footer">
        <div class="footer-help">
          <span>F1: Help</span>
          <span>F9: Load Defaults</span>
          <span>F10: Save & Exit</span>
          <span>ESC: Exit</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';

// Props
interface Props {
  onExit?: (settings: any) => void;
}

const props = withDefaults(defineProps<Props>(), {
  onExit: () => {}
});

// 响应式数据
const currentTab = ref('main');
const selectedDevice = ref(0);

const tabs = [
  { id: 'main', name: 'Main' },
  { id: 'boot', name: 'Boot' },
  { id: 'security', name: 'Security' },
  { id: 'exit', name: 'Exit' }
];

const biosInfo = reactive({
  version: 'BIOS v2.0.1 Build 2024.01.15',
  cpu: 'Intel Core i7-12700K @ 3.60GHz',
  memory: '16384 MB DDR4-3200'
});

const bootOrder = reactive([
  { id: 'hdd', name: 'Hard Disk Drive (SATA 0)', status: 'enabled' },
  { id: 'usb', name: 'USB Storage Device', status: 'enabled' },
  { id: 'cd', name: 'CD/DVD Drive (SATA 1)', status: 'enabled' },
  { id: 'network', name: 'Network Boot (PXE)', status: 'disabled' }
]);

const securitySettings = reactive({
  secureBoot: false,
  legacyBoot: true
});

// 计算属性
const currentDate = computed(() => {
  return new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long'
  });
});

// 方法
const moveDeviceUp = () => {
  if (selectedDevice.value > 0) {
    const temp = bootOrder[selectedDevice.value];
    bootOrder[selectedDevice.value] = bootOrder[selectedDevice.value - 1];
    bootOrder[selectedDevice.value - 1] = temp;
    selectedDevice.value--;
  }
};

const moveDeviceDown = () => {
  if (selectedDevice.value < bootOrder.length - 1) {
    const temp = bootOrder[selectedDevice.value];
    bootOrder[selectedDevice.value] = bootOrder[selectedDevice.value + 1];
    bootOrder[selectedDevice.value + 1] = temp;
    selectedDevice.value++;
  }
};

const toggleDevice = () => {
  const device = bootOrder[selectedDevice.value];
  device.status = device.status === 'enabled' ? 'disabled' : 'enabled';
};

const toggleSecureBoot = () => {
  securitySettings.secureBoot = !securitySettings.secureBoot;
};

const toggleLegacyBoot = () => {
  securitySettings.legacyBoot = !securitySettings.legacyBoot;
};

const saveAndExit = () => {
  const settings = {
    bootOrder: [...bootOrder],
    securitySettings: { ...securitySettings }
  };
  props.onExit(settings);
};

const discardAndExit = () => {
  props.onExit(null);
};

const loadDefaults = () => {
  // 重置为默认设置
  bootOrder[0] = { id: 'hdd', name: 'Hard Disk Drive (SATA 0)', status: 'enabled' };
  bootOrder[1] = { id: 'usb', name: 'USB Storage Device', status: 'enabled' };
  bootOrder[2] = { id: 'cd', name: 'CD/DVD Drive (SATA 1)', status: 'enabled' };
  bootOrder[3] = { id: 'network', name: 'Network Boot (PXE)', status: 'disabled' };

  securitySettings.secureBoot = false;
  securitySettings.legacyBoot = true;

  selectedDevice.value = 0;
};

// 键盘事件处理
const handleKeydown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'ArrowUp':
      if (currentTab.value === 'boot' && selectedDevice.value > 0) {
        selectedDevice.value--;
      }
      event.preventDefault();
      break;
    case 'ArrowDown':
      if (currentTab.value === 'boot' && selectedDevice.value < bootOrder.length - 1) {
        selectedDevice.value++;
      }
      event.preventDefault();
      break;
    case '+':
      if (currentTab.value === 'boot') {
        moveDeviceUp();
      }
      event.preventDefault();
      break;
    case '-':
      if (currentTab.value === 'boot') {
        moveDeviceDown();
      }
      event.preventDefault();
      break;
    case 'Enter':
      if (currentTab.value === 'boot') {
        toggleDevice();
      }
      event.preventDefault();
      break;
    case 'F9':
      loadDefaults();
      event.preventDefault();
      break;
    case 'F10':
      saveAndExit();
      event.preventDefault();
      break;
    case 'Escape':
      discardAndExit();
      event.preventDefault();
      break;
  }
};

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

// 清理事件监听器
import { onUnmounted } from 'vue';
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.virtual-bios {
  width: 100%;
  height: 100%;
  background: #000;
  color: #c0c0c0;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  overflow: hidden;
}

.bios-screen {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #001122 0%, #000033 100%);
  border: 2px solid #333;
}

.bios-header {
  background: #000066;
  color: #ffffff;
  padding: 8px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #333;
}

.bios-title {
  font-weight: bold;
  font-size: 16px;
}

.bios-version {
  font-size: 12px;
  opacity: 0.8;
}

.bios-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.bios-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.menu-tabs {
  display: flex;
  background: #001133;
  border-bottom: 1px solid #333;
}

.menu-tab {
  padding: 8px 16px;
  cursor: pointer;
  border-right: 1px solid #333;
  transition: background-color 0.2s;
}

.menu-tab:hover {
  background: #002244;
}

.menu-tab.active {
  background: #003366;
  color: #ffffff;
}

.menu-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.tab-content {
  height: 100%;
}

.bios-section {
  margin-bottom: 20px;
}

.bios-section h3 {
  color: #66ccff;
  margin: 0 0 12px 0;
  font-size: 16px;
  border-bottom: 1px solid #333;
  padding-bottom: 4px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px dotted #333;
}

.label {
  color: #cccccc;
}

.value {
  color: #ffffff;
  font-weight: bold;
}

.boot-order {
  margin-bottom: 16px;
}

.boot-device {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  margin: 2px 0;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s;
}

.boot-device:hover {
  background: #002244;
}

.boot-device.selected {
  background: #003366;
  border-color: #66ccff;
  color: #ffffff;
}

.device-number {
  width: 20px;
  color: #66ccff;
}

.device-name {
  flex: 1;
  margin-left: 8px;
}

.device-status {
  margin-left: 8px;
  font-size: 12px;
}

.device-status.enabled {
  color: #00ff00;
}

.device-status.disabled {
  color: #ff6666;
}

.boot-controls {
  margin-top: 16px;
}

.control-hint {
  color: #999;
  font-size: 12px;
  margin-bottom: 8px;
}

.control-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.bios-button {
  background: #003366;
  color: #ffffff;
  border: 1px solid #66ccff;
  padding: 4px 8px;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  transition: all 0.2s;
}

.bios-button:hover:not(:disabled) {
  background: #004488;
}

.bios-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.setting-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px dotted #333;
}

.setting-label {
  color: #cccccc;
}

.setting-value {
  color: #ffffff;
  font-weight: bold;
}

.setting-value.clickable {
  cursor: pointer;
  color: #66ccff;
}

.setting-value.clickable:hover {
  color: #88ddff;
}

.exit-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exit-button {
  background: #003366;
  color: #ffffff;
  border: 1px solid #66ccff;
  padding: 8px 16px;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  transition: all 0.2s;
  text-align: left;
}

.exit-button:hover {
  background: #004488;
}

.exit-button.save {
  border-color: #00ff00;
  color: #00ff00;
}

.exit-button.discard {
  border-color: #ff6666;
  color: #ff6666;
}

.exit-button.defaults {
  border-color: #ffaa00;
  color: #ffaa00;
}

.bios-footer {
  background: #000066;
  padding: 8px 16px;
  border-top: 1px solid #333;
}

.footer-help {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #cccccc;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .virtual-bios {
    font-size: 12px;
  }

  .menu-tabs {
    flex-wrap: wrap;
  }

  .menu-tab {
    flex: 1;
    text-align: center;
    min-width: 80px;
  }

  .control-buttons {
    flex-direction: column;
  }

  .footer-help {
    flex-direction: column;
    gap: 4px;
  }
}
</style>