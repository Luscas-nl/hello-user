import type { HelloType } from "~/types/hello.type";
import { decodeHtml } from "~/utils/decodeHtml.util";

export async function getHello(ip: string): Promise<HelloType> {
  try {
    const response = await fetch(
      `https://hellosalut.stefanbohacek.com/?ip=${ip}`,
    );
    const data: HelloType = await response.json();
    data.hello = decodeHtml(data.hello)
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar Hello: " + error.message);
    } else {
      throw new Error("Erro não identificado ao buscar Localização: " + error);
    }
  }
}
