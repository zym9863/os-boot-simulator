import { BootStage, BootStageInfo, StageStatus } from '../types/boot';

// 默认引导阶段数据
export const defaultBootStages: BootStageInfo[] = [
  {
    id: BootStage.POWER_ON,
    name: '电源启动',
    description: '按下电源键，计算机开始供电',
    duration: 1000,
    status: StageStatus.PENDING,
    details: [
      '电源单元开始工作',
      '主板接收电源信号',
      '各组件开始初始化',
      '风扇开始转动'
    ]
  },
  {
    id: BootStage.POST,
    name: '开机自检 (POST)',
    description: '硬件自检和初始化过程',
    duration: 3000,
    status: StageStatus.PENDING,
    details: [
      '检测CPU状态',
      '检测内存容量和完整性',
      '检测硬盘和其他存储设备',
      '检测键盘、鼠标等外设',
      '初始化显卡和显示器',
      '检测网络适配器'
    ]
  },
  {
    id: BootStage.BIOS_UEFI_INIT,
    name: 'BIOS/UEFI 初始化',
    description: '基本输入输出系统初始化',
    duration: 2000,
    status: StageStatus.PENDING,
    details: [
      '加载BIOS/UEFI固件',
      '读取CMOS设置',
      '初始化系统时钟',
      '设置硬件中断',
      '配置PCI设备',
      '准备引导设备列表'
    ]
  },
  {
    id: BootStage.BOOTLOADER_LOAD,
    name: '引导加载程序',
    description: '加载并执行引导加载程序',
    duration: 2500,
    status: StageStatus.PENDING,
    details: [
      '读取主引导记录 (MBR) 或 GPT',
      '定位活动分区',
      '加载引导加载程序 (GRUB/Windows Boot Manager)',
      '读取引导配置文件',
      '显示操作系统选择菜单',
      '准备内核加载'
    ]
  },
  {
    id: BootStage.KERNEL_LOAD,
    name: '操作系统内核加载',
    description: '加载操作系统内核到内存',
    duration: 4000,
    status: StageStatus.PENDING,
    details: [
      '从存储设备读取内核文件',
      '解压缩内核镜像',
      '加载内核到内存',
      '初始化内核数据结构',
      '启动内核进程',
      '加载初始RAM磁盘 (initrd/initramfs)'
    ]
  },
  {
    id: BootStage.SYSTEM_SERVICES,
    name: '系统服务启动',
    description: '启动系统核心服务和驱动程序',
    duration: 5000,
    status: StageStatus.PENDING,
    details: [
      '加载设备驱动程序',
      '启动系统守护进程',
      '初始化网络服务',
      '启动文件系统服务',
      '加载安全服务',
      '启动日志服务'
    ]
  },
  {
    id: BootStage.DESKTOP_LOAD,
    name: '桌面环境加载',
    description: '加载图形界面和用户环境',
    duration: 3000,
    status: StageStatus.PENDING,
    details: [
      '启动显示管理器',
      '加载图形驱动',
      '初始化桌面环境',
      '启动用户会话',
      '加载用户配置',
      '显示登录界面'
    ],
    isOptional: true
  },
  {
    id: BootStage.COMPLETE,
    name: '启动完成',
    description: '系统已完全启动并准备就绪',
    duration: 500,
    status: StageStatus.PENDING,
    details: [
      '所有服务已启动',
      '系统准备就绪',
      '用户可以开始使用'
    ]
  }
];

// 获取阶段总数
export const getTotalStages = (): number => defaultBootStages.length;

// 根据ID获取阶段信息
export const getStageById = (id: BootStage): BootStageInfo | undefined => {
  return defaultBootStages.find(stage => stage.id === id);
};

// 获取下一个阶段
export const getNextStage = (currentStage: BootStage): BootStage | null => {
  const currentIndex = defaultBootStages.findIndex(stage => stage.id === currentStage);
  if (currentIndex === -1 || currentIndex === defaultBootStages.length - 1) {
    return null;
  }
  return defaultBootStages[currentIndex + 1].id;
};

// 获取前一个阶段
export const getPreviousStage = (currentStage: BootStage): BootStage | null => {
  const currentIndex = defaultBootStages.findIndex(stage => stage.id === currentStage);
  if (currentIndex <= 0) {
    return null;
  }
  return defaultBootStages[currentIndex - 1].id;
};

// 计算总启动时间
export const getTotalBootTime = (): number => {
  return defaultBootStages.reduce((total, stage) => total + stage.duration, 0);
};