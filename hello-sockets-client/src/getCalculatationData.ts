export const formularioCalculadora = document.getElementById("calc-form") as HTMLFormElement | null;

export const num1Input = document.getElementById("num1") as HTMLInputElement | null;

export const operationInput = document.getElementById("operation") as HTMLInputElement | null;

export const num2Input = document.getElementById("num2") as HTMLInputElement | null;

export function getCalculationData(): string {
  if (!num1Input || !operationInput || !num2Input) {
    
    document.getElementById("resultado")!.textContent =
      "Erro: Elemento(s) não encontrado(s)";
    return "";
  }

  const num1 = parseFloat(num1Input.value);
  const operation = operationInput.value;
  const num2 = parseFloat(num2Input.value);

  const msg: string = `NUMBER1: ${num1}\nOPERATION: ${operation}\nNUMBER2: ${num2}`;

  return msg;
}
