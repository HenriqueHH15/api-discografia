// Converte o texto do parâmetro em um id válido (inteiro positivo)
export function lerId(texto: string): number | undefined {
    const id = Number(texto);
    return Number.isInteger(id) && id > 0 ? id : undefined;
}

// Aceita apenas texto simples e não vazios (ignora listas e ausência)
export function lerTexto(valor: unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined;
}

// undefined de ausente; NaN se presente mas não numérico
export function lerNumero(valor: unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

// valor padrão se ausente; undefined de não for inteiro positivo
export function lerInteiro(valor: unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}