import {
  BuildSlots,
  CompatibilityIssue,
  CompatibilityReport,
  ComponentCategory,
} from '@/types/marketplace';
import { PRODUCTS_BY_ID } from '@/data/catalog';

const BASE_SYSTEM_WATTS = 85;

export function createEmptyBuildSlots(): BuildSlots {
  return {
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    ssd: null,
    psu: null,
    case: null,
    cooling: null,
  };
}

export function checkBuildCompatibility(slots: BuildSlots): CompatibilityReport {
  const issues: CompatibilityIssue[] = [];

  const cpu = slots.cpu ? PRODUCTS_BY_ID[slots.cpu.productId] : undefined;
  const mb = slots.motherboard ? PRODUCTS_BY_ID[slots.motherboard.productId] : undefined;
  const ram = slots.ram ? PRODUCTS_BY_ID[slots.ram.productId] : undefined;
  const gpu = slots.gpu ? PRODUCTS_BY_ID[slots.gpu.productId] : undefined;
  const ssd = slots.ssd ? PRODUCTS_BY_ID[slots.ssd.productId] : undefined;
  const psu = slots.psu ? PRODUCTS_BY_ID[slots.psu.productId] : undefined;
  const pcCase = slots.case ? PRODUCTS_BY_ID[slots.case.productId] : undefined;
  const cooling = slots.cooling ? PRODUCTS_BY_ID[slots.cooling.productId] : undefined;

  // 1. CPU <-> Motherboard socket
  if (cpu && mb && cpu.specs.socket && mb.specs.socket && cpu.specs.socket !== mb.specs.socket) {
    issues.push({
      id: 'socket-mismatch',
      severity: 'error',
      categories: ['cpu', 'motherboard'],
      title: 'Несовместимый сокет CPU и материнской платы',
      detail: `${cpu.name} требует сокет ${cpu.specs.socket}, а ${mb.name} использует ${mb.specs.socket}.`,
    });
  }

  // 2. Motherboard <-> RAM memoryType
  if (mb && ram && mb.specs.memoryType && ram.specs.memoryType && mb.specs.memoryType !== ram.specs.memoryType) {
    issues.push({
      id: 'ram-mismatch',
      severity: 'error',
      categories: ['motherboard', 'ram'],
      title: 'Несовместимый тип оперативной памяти',
      detail: `${mb.name} поддерживает ${mb.specs.memoryType}, а выбрана память ${ram.specs.memoryType}.`,
    });
  }

  // 3. Motherboard <-> Case form factor
  if (
    mb &&
    pcCase &&
    mb.specs.formFactor &&
    pcCase.specs.supportedFormFactors &&
    !pcCase.specs.supportedFormFactors.includes(mb.specs.formFactor)
  ) {
    issues.push({
      id: 'form-factor-mismatch',
      severity: 'error',
      categories: ['motherboard', 'case'],
      title: 'Материнская плата не поместится в корпус',
      detail: `${mb.name} (${mb.specs.formFactor}) не поддерживается корпусом ${pcCase.name} (${pcCase.specs.supportedFormFactors.join(', ')}).`,
    });
  }

  // 4. GPU length <-> Case clearance
  if (
    gpu &&
    pcCase &&
    gpu.specs.lengthMm &&
    pcCase.specs.maxGpuLengthMm &&
    gpu.specs.lengthMm > pcCase.specs.maxGpuLengthMm
  ) {
    issues.push({
      id: 'gpu-length-mismatch',
      severity: 'error',
      categories: ['gpu', 'case'],
      title: 'Видеокарта длиннее лимита корпуса',
      detail: `Длина ${gpu.name} — ${gpu.specs.lengthMm} мм, корпус ${pcCase.name} вмещает до ${pcCase.specs.maxGpuLengthMm} мм.`,
    });
  }

  // 5. Cooling <-> CPU socket & Case height
  if (
    cooling &&
    cpu &&
    cpu.specs.socket &&
    cooling.specs.supportedSockets &&
    !cooling.specs.supportedSockets.includes(cpu.specs.socket)
  ) {
    issues.push({
      id: 'cooler-socket-mismatch',
      severity: 'error',
      categories: ['cooling', 'cpu'],
      title: 'Кулер не поддерживает сокет процессора',
      detail: `${cooling.name} не заявлен для сокета ${cpu.specs.socket}.`,
    });
  }

  if (
    cooling &&
    pcCase &&
    cooling.specs.coolerHeightMm &&
    pcCase.specs.maxCoolerHeightMm &&
    cooling.specs.coolerHeightMm > pcCase.specs.maxCoolerHeightMm
  ) {
    issues.push({
      id: 'cooler-height-mismatch',
      severity: 'error',
      categories: ['cooling', 'case'],
      title: 'Кулер выше допустимой высоты корпуса',
      detail: `Высота ${cooling.name} — ${cooling.specs.coolerHeightMm} мм, корпус вмещает до ${pcCase.specs.maxCoolerHeightMm} мм.`,
    });
  }

  if (cooling && cpu && cpu.specs.tdpWatts && cooling.specs.tdpWatts) {
    if (cooling.specs.tdpWatts < cpu.specs.tdpWatts * 1.25) {
      issues.push({
        id: 'cooler-tdp-warning',
        severity: 'warning',
        categories: ['cooling', 'cpu'],
        title: 'Охлаждение на грани теплопакета CPU',
        detail: `Рекомендуется кулер с запасом от ${Math.round(cpu.specs.tdpWatts * 1.35)} Вт для тихой работы.`,
      });
    }
  }

  // 6. Power budget & PSU
  const cpuWatts = cpu?.specs.tdpWatts ?? 0;
  const gpuWatts = gpu?.specs.tdpWatts ?? 0;
  const ramWatts = ram?.specs.tdpWatts ?? 0;
  const ssdWatts = ssd?.specs.tdpWatts ?? 0;
  const hasAnyCorePart = Boolean(cpu || gpu || mb);
  const estimatedTdpWatts = hasAnyCorePart
    ? cpuWatts + gpuWatts + ramWatts + ssdWatts + BASE_SYSTEM_WATTS
    : 0;
  const recommendedPsuWatts =
    estimatedTdpWatts > 0 ? Math.ceil((estimatedTdpWatts * 1.35) / 50) * 50 : 0;
  const psuWattage = psu?.specs.wattage ?? null;

  if (psu && estimatedTdpWatts > 0 && psuWattage !== null) {
    if (psuWattage < estimatedTdpWatts) {
      issues.push({
        id: 'psu-insufficient',
        severity: 'error',
        categories: ['psu', 'gpu', 'cpu'],
        title: 'Недостаточная мощность блока питания',
        detail: `Расчётное потребление ${estimatedTdpWatts} Вт превышает мощность БП ${psuWattage} Вт.`,
      });
    } else if (psuWattage < recommendedPsuWatts) {
      issues.push({
        id: 'psu-low-headroom',
        severity: 'warning',
        categories: ['psu'],
        title: 'Небольшой запас мощности БП',
        detail: `Текущий БП ${psuWattage} Вт справится, но для пиков нагрузки рекомендуется от ${recommendedPsuWatts} Вт.`,
      });
    }
  }

  const hasErrors = issues.some((i) => i.severity === 'error');
  return {
    compatible: !hasErrors,
    estimatedTdpWatts,
    recommendedPsuWatts,
    psuWattage,
    issues,
  };
}

export function getSlotCompatibilityIssues(
  slots: BuildSlots,
  category: ComponentCategory
): CompatibilityIssue[] {
  const report = checkBuildCompatibility(slots);
  return report.issues.filter((i) => i.categories.includes(category));
}
