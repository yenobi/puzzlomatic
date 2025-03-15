import { TestBed } from '@angular/core/testing';

import { LogicService } from './logic.service';

describe('LogicService', () => {
  let service: LogicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LogicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate correct equation', () => {
    const equation = service.genereateEquations(10);

    console.log(equation);

    expect(utils.calculate(equation[0], equation[2], equation[1])).toEqual(
      equation[4]
    );
  });

  const utils = {
    calculate: (a: number, b: number, operator: string) => {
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
    },
  };
});
