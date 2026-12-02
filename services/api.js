import Constants from "expo-constants";
import { Platform } from "react-native";

function resolverApiUrl() {
  const urlEnv = process.env.EXPO_PUBLIC_API_URL;
  if (urlEnv && urlEnv.trim() !== "") {
    return urlEnv.trim().replace(/\/$/, "");
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost;

  if (hostUri && Platform.OS !== "web") {
    const ipLocal = hostUri.split(":")[0];
    if (ipLocal && ipLocal !== "localhost" && ipLocal !== "127.0.0.1") {
      return `http://${ipLocal}:3000`;
    }
  }

  // 10.0.2.2 aponta para o host no emulador Android
  if (Platform.OS === "android") {
    return "http://10.0.2.2:3000";
  }

  return "http://localhost:3000";
}

export const API_BASE_URL = resolverApiUrl();

export async function apiRequest(caminho, opcoes = {}) {
  const url = `${API_BASE_URL}${caminho}`;

  const configuracao = {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...(opcoes.headers || {}),
    },
  };

  let resposta;
  try {
    resposta = await fetch(url, configuracao);
  } catch (erroRede) {
    throw new Error(
      `Não foi possível conectar à API (${url}). Verifique se o backend Next.js está rodando e se EXPO_PUBLIC_API_URL está correto. Detalhe: ${erroRede.message}`
    );
  }

  const dados = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    const mensagemErro =
      dados?.erro || `Erro na requisição HTTP (status ${resposta.status}).`;
    const erro = new Error(mensagemErro);
    erro.status = resposta.status;
    erro.dados = dados;
    throw erro;
  }

  return dados;
}
