<p align="center">
  <img width=120px height=120px src="public/favicon.ico"/>
</p>

<h1 align="center"> Olá Mundo (Hello User) </h1>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0-purple" />
  <img src="https://img.shields.io/badge/license-MIT-green" />
  <img src="https://img.shields.io/badge/made%20with-TypeScript-blue" />
  <img src="https://img.shields.io/badge/framework-React%20Router%207-red" />
  <img src="https://img.shields.io/badge/build-Vite-yellow" />
</p>

Uma aplicação web interativa que identifica a localização do usuário e o cumprimenta em sua língua nativa, permitindo explorar saudações ao redor do globo através de um mapa interativo.

O projeto foca em experiência do usuário (UX) com uma interface vibrante e feedback em tempo real.

## Sobre o projeto
[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://hello.eduardolucas.dev.br)


O **Olá Mundo** foi desenvolvido como projeto de estudo e com o objetivo de explorar as capacidades do **React Router 7** (antigo Remix) em conjunto com o novo **Tailwind CSS 4**.

A lógica principal envolve:
1. Detectar o IP e a localização aproximada do usuário.
2. Buscar a saudação correta para o código do país identificado via API externa.
3. Renderizar um mapa interativo onde o usuário pode clicar em qualquer lugar do mundo para descobrir como se diz "Olá" naquela região.

## Funcionalidades

- **Geolocalização Automática**: Identifica cidade, país, IP e fuso horário logo ao entrar.
- **Saudações Multilingues**: Tradução dinâmica da saudação baseada no país selecionado.
- **Mapa Interativo**: Integração com **Leaflet** para seleção manual de locais.
- **Interface Responsiva**: Design moderno utilizando a nova engine do Tailwind CSS 4.
- **SSR & SPA**: Renderização no lado do servidor para performance e SEO.
- **Docker Ready**: Configuração completa para deploy via containers.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| :--- | :--- |
| **React Router 7** | Framework para renderização híbrida e gerenciamento de rotas. |
| **TypeScript** | Garantia de robustez e melhor experiência de desenvolvimento. |
| **Tailwind CSS 4** | Design responsivo e moderno com foco em performance. |
| **Leaflet** | Implementação do mapa interativo e marcações geográficas. |
| **Vite** | Ambiente de desenvolvimento rápido e otimização de build. |
| **Docker** | Facilitação do deploy e isolamento de ambiente. |

## Preview

<p align="center">
  <img src="public/preview-home.png" width="280" />
  <img src="public/preview-map.jpeg" width="280" />
  <img src="public/preview-erro.png" width="280" />
</p>

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento (HMR ativo)
npm run dev
```

> A aplicação estará disponível em ```http://localhost:5173```

## Deploy com Docker

Você pode subir o projeto rapidamente usando Docker:

```bash
# Build da imagem
docker build -t hello-user .

# Rodar o container
docker run -p 3000:3000 hello-user
```

> O app estará acessível em ```http://localhost:3000```

## Estrutura de Arquivos Interessante

* ```/app/services/geo.service.ts```: Gerenciamento de chamadas para APIs de IP e Geocoding.
* ```/app/services/hello.service.ts```: Integração com a API de saudações (HelloSalut).
* ```/app/components/Map.tsx```: Componente isolado para o mapa utilizando Leaflet.

## Licença

Este projeto está sob a licença MIT.

---

Desenvolvido com 💜 por Eduardo Lucas