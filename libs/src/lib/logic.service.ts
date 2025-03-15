import { Injectable } from '@angular/core';

type Add = 'add';
type Subtract = 'subtract';
type Multiply = 'multiply';

type Equal = 'equal';

type Operator = Add | Subtract | Multiply;

type Equation = [number, Operator, number, Equal, number];

@Injectable({
  providedIn: 'root',
})
export class LogicService {
  private readonly operators: Operator[] = ['add', 'subtract', 'multiply'];

  // todo: amount: number -> next argument to generate several equasions
  genereateEquations(max: number): Equation {
    let c1 = this.getRandomNumber(1, max);

    let c2 = null;

    do {
      c2 = this.getRandomNumber(1, max);
    } while (c1 === c2);

    const operator = this.getOperator();

    if (this.isSubtract(operator)) {
      const max = Math.max(c1, c2);
      const min = Math.min(c1, c2);

      if (c1 !== max) {
        c1 = max;
        c2 = min;
      }
    }

    const solution = this.calculate(c1, c2, operator);

    return [c1, operator, c2, 'equal', solution];
  }

  private getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private getOperator(): Operator {
    const idx = this.getRandomNumber(0, 2);

    return this.operators[idx];
  }

  private isSubtract(operator: Operator): operator is Subtract {
    return operator === 'subtract';
  }

  private calculate(a: number, b: number, operator: Operator): number {
    switch (operator) {
      case 'add':
        return a + b;
      case 'subtract':
        return a - b;
      case 'multiply':
        return a * b;
      default:
        return a + b;
    }
  }
}
