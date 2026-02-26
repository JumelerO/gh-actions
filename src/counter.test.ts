import { setupCounter } from './counter';

describe('setupCounter', () => {
  let button: HTMLButtonElement;

  beforeEach(() => {
    button = document.createElement('button');
  });

  test('inicializa el contador en 0', () => {
    setupCounter(button);
    expect(button.innerHTML).toBe('count is 0');
  });

  test('incrementa el contador al hacer clic', () => {
    setupCounter(button);
    
    // Primer clic
    button.click();
    expect(button.innerHTML).toBe('count is 1');
    
    // Segundo clic
    button.click();
    expect(button.innerHTML).toBe('count is 2');
    
    // Tercer clic
    button.click();
    expect(button.innerHTML).toBe('count is 3');
  });

  test('cada botón tiene su propio contador independiente', () => {
    const button2 = document.createElement('button');
    
    setupCounter(button);
    setupCounter(button2);
    
    button.click();
    button.click();
    
    expect(button.innerHTML).toBe('count is 2');
    expect(button2.innerHTML).toBe('count is 0');
    
    button2.click();
    expect(button2.innerHTML).toBe('count is 1');
    expect(button.innerHTML).toBe('count is 2');
  });
});
