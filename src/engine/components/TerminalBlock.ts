import { HIGH_24V, SimComponent, ZERO_VOLT } from '../SimComponent';
import {
  ComponentCategory,
  ComponentFaultType,
  ElectricalSignal,
  PortDefinition,
  SimulationContext,
} from '../types';

export type TerminalPotentialType = '24v' | '0v';

export class TerminalBlockComponent extends SimComponent {
  public readonly type = 'terminal_block';
  public readonly category: ComponentCategory = 'electric';
  public readonly width = 210;
  public readonly height = 180;

  constructor(id: string, label = 'X1 Klemmblock', x = 0, y = 0) {
    super(id, label, x, y);
    this.params = {
      outputCount: 10, // 5, 10, 15, 20
      potentialType: '24v' as TerminalPotentialType,
    };
    this.runtimeState = {
      inputEnergized: false,
      voltage: 0,
    };
  }

  public getPotentialType(): TerminalPotentialType {
    return this.params.potentialType === '0v' ? '0v' : '24v';
  }

  public getOutputCount(): number {
    const val = Number(this.params.outputCount ?? 10);
    return [5, 10, 15, 20].includes(val) ? val : 10;
  }

  public getPorts(): PortDefinition[] {
    const count = this.getOutputCount();
    const is0V = this.getPotentialType() === '0v';
    const role = is0V ? '0v' : '24v';
    const ports: PortDefinition[] = [
      {
        id: 'in_24v',
        label: is0V ? '0V IN' : '+24V IN',
        description: is0V
          ? 'Eingang von 0V-Bezugspotential (blau-weiß)'
          : 'Eingang von Spannungsversorgung (+24V DC)',
        domain: 'electrical',
        direction: 'input',
        side: 'left',
        electricalRole: role,
        offsetX: 0,
        offsetY: Math.round(this.height / 2),
      },
    ];

    // Verteile die Ausgänge um den Klemmblock herum (Igel-Layout: oben, rechts, unten)
    const perSide = Math.ceil(count / 3);
    let added = 0;

    // Oben
    for (let i = 0; i < perSide && added < count; i++) {
      const xRatio = (i + 1) / (perSide + 1);
      ports.push({
        id: `out_${added + 1}`,
        label: `${added + 1}`,
        description: `${is0V ? '0V' : '24V'} Ausgangsklemme ${added + 1}`,
        domain: 'electrical',
        direction: 'output',
        side: 'top',
        electricalRole: role,
        offsetX: Math.round(this.width * xRatio),
        offsetY: 0,
      });
      added++;
    }

    // Rechts
    for (let i = 0; i < perSide && added < count; i++) {
      const yRatio = (i + 1) / (perSide + 1);
      ports.push({
        id: `out_${added + 1}`,
        label: `${added + 1}`,
        description: `${is0V ? '0V' : '24V'} Ausgangsklemme ${added + 1}`,
        domain: 'electrical',
        direction: 'output',
        side: 'right',
        electricalRole: role,
        offsetX: this.width,
        offsetY: Math.round(this.height * yRatio),
      });
      added++;
    }

    // Unten
    for (let i = 0; i < perSide && added < count; i++) {
      const xRatio = (i + 1) / (perSide + 1);
      ports.push({
        id: `out_${added + 1}`,
        label: `${added + 1}`,
        description: `${is0V ? '0V' : '24V'} Ausgangsklemme ${added + 1}`,
        domain: 'electrical',
        direction: 'output',
        side: 'bottom',
        electricalRole: role,
        offsetX: Math.round(this.width * xRatio),
        offsetY: this.height,
      });
      added++;
    }

    return ports;
  }

  public getSupportedFaults(): ComponentFaultType[] {
    return ['short_circuit'];
  }

  public getElectricalLoadAmps(): number {
    return this.fault === 'short_circuit' ? 25.0 : 0;
  }

  public evaluateElectrical(
    inputs: Map<string, ElectricalSignal>,
    _context: SimulationContext
  ): Map<string, ElectricalSignal> {
    if (this.getPotentialType() === '0v') {
      const outputs = new Map<string, ElectricalSignal>();
      const count = this.getOutputCount();
      for (let i = 1; i <= count; i++) {
        outputs.set(`out_${i}`, ZERO_VOLT);
      }
      return outputs;
    }

    const inSig = inputs.get('in_24v') ?? ZERO_VOLT;
    const energized = inSig.energized && this.fault !== 'short_circuit';

    this.runtimeState.inputEnergized = energized;
    this.runtimeState.voltage = energized ? inSig.voltage : 0;

    const outputs = new Map<string, ElectricalSignal>();
    const count = this.getOutputCount();
    const sig: ElectricalSignal = energized
      ? { domain: 'electrical', voltage: inSig.voltage, energized: true }
      : ZERO_VOLT;

    for (let i = 1; i <= count; i++) {
      outputs.set(`out_${i}`, sig);
    }
    return outputs;
  }

  public reset(): void {
    super.reset();
    this.runtimeState = {
      inputEnergized: false,
      voltage: 0,
    };
  }
}
