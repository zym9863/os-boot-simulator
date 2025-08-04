import { BootError, BootErrorType, BootStage } from '../types/boot';

// 常见引导故障数据
export const commonBootErrors: BootError[] = [
  {
    id: 'no_os_found_001',
    type: BootErrorType.NO_OS_FOUND,
    title: '找不到操作系统',
    description: '系统无法找到可引导的操作系统',
    stage: BootStage.BOOTLOADER_LOAD,
    difficulty: 'easy',
    symptoms: [
      '屏幕显示 "Operating System not found"',
      '系统无法进入操作系统',
      '引导过程在加载引导程序后停止',
      '可能听到连续的蜂鸣声'
    ],
    solutions: [
      {
        id: 'solution_001_correct',
        title: '检查引导顺序',
        description: '在BIOS中调整引导设备顺序',
        isCorrect: true,
        explanation: '正确的引导顺序确保系统从正确的设备启动',
        steps: [
          {
            id: 'step_001',
            instruction: '重启计算机并进入BIOS设置',
            type: 'bios_setting'
          },
          {
            id: 'step_002',
            instruction: '找到 "Boot" 或 "启动" 选项',
            type: 'selection',
            options: ['Boot', 'Advanced', 'Security', 'Exit']
          },
          {
            id: 'step_003',
            instruction: '将硬盘设置为第一启动设备',
            type: 'bios_setting'
          },
          {
            id: 'step_004',
            instruction: '保存设置并退出BIOS',
            type: 'bios_setting'
          }
        ]
      },
      {
        id: 'solution_001_wrong1',
        title: '重新安装操作系统',
        description: '格式化硬盘并重新安装系统',
        isCorrect: false,
        explanation: '这是过度的解决方案，通常只需要调整引导顺序',
        steps: []
      },
      {
        id: 'solution_001_wrong2',
        title: '更换硬盘',
        description: '购买新硬盘替换当前硬盘',
        isCorrect: false,
        explanation: '硬盘可能没有问题，只是引导配置错误',
        steps: []
      }
    ]
  },
  {
    id: 'boot_config_missing_001',
    type: BootErrorType.BOOT_CONFIG_MISSING,
    title: '引导配置数据丢失',
    description: 'Windows引导配置数据(BCD)损坏或丢失',
    stage: BootStage.BOOTLOADER_LOAD,
    difficulty: 'medium',
    symptoms: [
      '显示 "Windows Boot Manager" 错误',
      '提示 "Boot Configuration Data is missing"',
      '系统无法找到引导配置',
      '可能显示错误代码 0xc000000f'
    ],
    solutions: [
      {
        id: 'solution_002_correct',
        title: '使用Windows恢复环境修复BCD',
        description: '通过Windows PE或安装盘修复引导配置',
        isCorrect: true,
        explanation: 'BCD修复是解决引导配置问题的标准方法',
        steps: [
          {
            id: 'step_005',
            instruction: '从Windows安装盘或恢复盘启动',
            type: 'selection'
          },
          {
            id: 'step_006',
            instruction: '选择 "修复计算机"',
            type: 'selection',
            options: ['现在安装', '修复计算机', '退出']
          },
          {
            id: 'step_007',
            instruction: '打开命令提示符',
            type: 'selection'
          },
          {
            id: 'step_008',
            instruction: '输入命令: bootrec /fixmbr',
            type: 'command',
            expectedInput: 'bootrec /fixmbr'
          },
          {
            id: 'step_009',
            instruction: '输入命令: bootrec /fixboot',
            type: 'command',
            expectedInput: 'bootrec /fixboot'
          },
          {
            id: 'step_010',
            instruction: '输入命令: bootrec /rebuildbcd',
            type: 'command',
            expectedInput: 'bootrec /rebuildbcd'
          }
        ]
      }
    ]
  },
  {
    id: 'hardware_failure_001',
    type: BootErrorType.HARDWARE_FAILURE,
    title: '内存故障',
    description: '系统内存出现故障导致无法正常启动',
    stage: BootStage.POST,
    difficulty: 'medium',
    symptoms: [
      '开机时听到连续的蜂鸣声',
      '屏幕无显示或显示异常',
      '系统在POST阶段停止',
      '可能显示内存错误信息'
    ],
    solutions: [
      {
        id: 'solution_003_correct',
        title: '重新插拔内存条',
        description: '检查内存条是否松动，重新插拔内存条',
        isCorrect: true,
        explanation: '内存条接触不良是常见的硬件故障原因',
        steps: [
          {
            id: 'step_011',
            instruction: '关闭电源并断开电源线',
            type: 'bios_setting'
          },
          {
            id: 'step_012',
            instruction: '打开机箱侧板',
            type: 'bios_setting'
          },
          {
            id: 'step_013',
            instruction: '找到内存插槽',
            type: 'selection'
          },
          {
            id: 'step_014',
            instruction: '小心取出内存条',
            type: 'bios_setting'
          },
          {
            id: 'step_015',
            instruction: '清洁内存条金手指',
            type: 'bios_setting'
          },
          {
            id: 'step_016',
            instruction: '重新插入内存条',
            type: 'bios_setting'
          }
        ]
      },
      {
        id: 'solution_003_wrong1',
        title: '更换主板',
        description: '直接更换主板',
        isCorrect: false,
        explanation: '主板通常不是问题所在，应该先检查内存',
        steps: []
      }
    ]
  },
  {
    id: 'bios_settings_error_001',
    type: BootErrorType.BIOS_SETTINGS_ERROR,
    title: 'BIOS设置错误',
    description: 'BIOS引导顺序设置错误导致无法找到操作系统',
    stage: BootStage.BIOS_UEFI_INIT,
    difficulty: 'easy',
    symptoms: [
      '系统尝试从错误的设备启动',
      '显示 "No bootable device found"',
      '系统跳过硬盘直接尝试网络启动',
      'BIOS设置中引导顺序不正确'
    ],
    solutions: [
      {
        id: 'solution_004_correct',
        title: '调整BIOS引导顺序',
        description: '进入BIOS设置，调整引导设备顺序',
        isCorrect: true,
        explanation: '正确的引导顺序确保系统从正确的设备启动',
        steps: [
          {
            id: 'step_017',
            instruction: '开机时按 F2 或 Delete 键进入BIOS',
            type: 'bios_setting'
          },
          {
            id: 'step_018',
            instruction: '找到 Boot 或 启动 选项',
            type: 'selection',
            options: ['Main', 'Boot', 'Security', 'Exit']
          },
          {
            id: 'step_019',
            instruction: '将硬盘设置为第一启动项',
            type: 'bios_setting'
          },
          {
            id: 'step_020',
            instruction: '保存设置并退出 (F10)',
            type: 'bios_setting'
          }
        ]
      }
    ]
  }
];