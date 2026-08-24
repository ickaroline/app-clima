# 🌤️ ClimaNow

Aplicação web responsiva para consulta de clima em tempo real e previsão para os próximos dias. O usuário informa uma cidade e recebe temperatura, sensação térmica, umidade, velocidade do vento e previsão de 5 dias.

> Projeto desenvolvido com HTML, CSS e JavaScript puro, consumindo as APIs públicas do [Open-Meteo](https://open-meteo.com/).

## ✨ Funcionalidades

- 🔎 Busca de cidades por nome
- 🌡️ Temperatura atual e sensação térmica
- 💧 Umidade relativa do ar
- 💨 Velocidade do vento
- 🌦️ Descrição e ícone da condição climática
- 📅 Previsão para 5 dias
- 🌙 Tema claro e escuro com persistência no navegador
- ⏳ Estado de carregamento durante as consultas
- ⚠️ Tratamento de cidade não encontrada e falhas de API
- 📱 Layout responsivo para desktop, tablet e celular
- ♿ Recursos básicos de acessibilidade, como labels, foco visível e regiões com `aria-live`

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica
- **CSS3** — layout responsivo, variáveis CSS e tema escuro
- **JavaScript (ES6+)** — consumo de APIs, manipulação do DOM e `localStorage`
- **Open-Meteo Geocoding API** — localização da cidade
- **Open-Meteo Weather API** — dados meteorológicos

## 📂 Estrutura

```text
climanow/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── index.html
├── script.js
├── style.css
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Como executar

Não é necessário instalar dependências.

### Opção 1 — abrir diretamente

Abra o arquivo `index.html` no navegador.

### Opção 2 — servidor local

Para uma experiência mais próxima de produção, rode um servidor HTTP:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## 🌐 Deploy

O projeto foi preparado para hospedagem estática e inclui um workflow do GitHub Actions para publicação no **GitHub Pages**.

Após enviar o projeto para um repositório:

1. Abra **Settings → Pages** no GitHub.
2. Em **Build and deployment**, selecione **GitHub Actions**.
3. Faça um push na branch `main`.
4. O workflow fará o deploy automaticamente.

## 🔌 APIs

O projeto utiliza serviços públicos do Open-Meteo:

- Geocoding: busca latitude/longitude a partir do nome da cidade.
- Forecast: consulta condições atuais e previsão diária.

Não há chave de API nem segredo armazenado no frontend.

## 🎯 Objetivo do projeto

O ClimaNow foi estruturado como um projeto de portfólio para demonstrar:

- consumo de APIs REST;
- programação assíncrona com `async/await`;
- tratamento de estados de interface;
- manipulação dinâmica do DOM;
- responsividade;
- persistência de preferências com `localStorage`;
- organização de um projeto frontend pronto para publicação.

## 📌 Possíveis evoluções

- previsão por hora;
- localização automática pelo navegador;
- seleção entre cidades com o mesmo nome;
- unidades Celsius/Fahrenheit;
- favoritos;
- gráfico de temperatura;
- testes automatizados;
- PWA para instalação no celular.

## 📄 Licença

Este projeto está disponível sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).

---

**ClimaNow** — simples, responsivo e pronto para portfólio.
