import { describe, it, expect, beforeEach } from 'vitest';
import { BootStage, StageStatus } from '../../src/types/boot';
import { defaultBootStages, getNextStage, getPreviousStage, getTotalBootTime } from '../../src/data/bootStages';

describe('Boot Simulator Core Functions', () => {
  describe('Boot Stages Data', () => {
    it('should have correct number of boot stages', () => {
      expect(defaultBootStages).toHaveLength(8);
    });

    it('should have all stages with required properties', () => {
      defaultBootStages.forEach(stage => {
        expect(stage).toHaveProperty('id');
        expect(stage).toHaveProperty('name');
        expect(stage).toHaveProperty('description');
        expect(stage).toHaveProperty('duration');
        expect(stage).toHaveProperty('status');
        expect(stage).toHaveProperty('details');
        expect(Array.isArray(stage.details)).toBe(true);
      });
    });

    it('should start with POWER_ON stage', () => {
      expect(defaultBootStages[0].id).toBe(BootStage.POWER_ON);
    });

    it('should end with COMPLETE stage', () => {
      expect(defaultBootStages[defaultBootStages.length - 1].id).toBe(BootStage.COMPLETE);
    });

    it('should have all stages in PENDING status initially', () => {
      defaultBootStages.forEach(stage => {
        expect(stage.status).toBe(StageStatus.PENDING);
      });
    });
  });

  describe('Stage Navigation Functions', () => {
    it('should get next stage correctly', () => {
      expect(getNextStage(BootStage.POWER_ON)).toBe(BootStage.POST);
      expect(getNextStage(BootStage.POST)).toBe(BootStage.BIOS_UEFI_INIT);
      expect(getNextStage(BootStage.COMPLETE)).toBeNull();
    });

    it('should get previous stage correctly', () => {
      expect(getPreviousStage(BootStage.POST)).toBe(BootStage.POWER_ON);
      expect(getPreviousStage(BootStage.BIOS_UEFI_INIT)).toBe(BootStage.POST);
      expect(getPreviousStage(BootStage.POWER_ON)).toBeNull();
    });

    it('should calculate total boot time', () => {
      const totalTime = getTotalBootTime();
      expect(totalTime).toBeGreaterThan(0);
      expect(typeof totalTime).toBe('number');
    });
  });

  describe('Boot Stage Validation', () => {
    it('should have valid duration for all stages', () => {
      defaultBootStages.forEach(stage => {
        expect(stage.duration).toBeGreaterThan(0);
        expect(typeof stage.duration).toBe('number');
      });
    });

    it('should have non-empty details for all stages', () => {
      defaultBootStages.forEach(stage => {
        expect(stage.details.length).toBeGreaterThan(0);
        stage.details.forEach(detail => {
          expect(typeof detail).toBe('string');
          expect(detail.length).toBeGreaterThan(0);
        });
      });
    });

    it('should have unique stage IDs', () => {
      const stageIds = defaultBootStages.map(stage => stage.id);
      const uniqueIds = new Set(stageIds);
      expect(uniqueIds.size).toBe(stageIds.length);
    });
  });
});