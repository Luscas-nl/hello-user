import type { HelloType } from "~/types/hello.type";
import { decodeHtml } from "~/utils/decodeHtml.util";

export async function getHello(cc: string): Promise<HelloType> {
  try {
    const response = await fetch(
      `https://hellosalut.stefanbohacek.com/?cc=${cc}`,
    );
    const data: HelloType = await response.json();

    const hello = data.hello.trim() === '' ? '??' : decodeHtml(data.hello)

    return {
      ...data,
      hello
    }
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar Hello: " + error.message);
    } else {
      throw new Error("Erro não identificado ao buscar Localização: " + error);
    }
  }
}
