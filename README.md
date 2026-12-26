# 💱 Conversor de Moedas

Conversor que transforma valores em Real (BRL) para Dólar, Euro, Libra e Bitcoin usando **cotações em tempo real** de uma API pública.

🔗 **Veja funcionando:** https://hcav3-smartcom.github.io/currency-converter/

## Funcionalidades

- Conversão de Real para Dólar (USD), Euro (EUR), Libra (GBP) e Bitcoin (BTC)
- Cotações atuais buscadas na [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas) a cada conversão, com a data e a hora da cotação
- Aviso de "carregando" enquanto a API responde e mensagem de erro se a busca falhar
- Validação do valor digitado e conversão também pela tecla Enter
- Valores formatados no padrão de cada moeda com `Intl.NumberFormat`
- Layout responsivo para celular

## Tecnologias

- HTML5
- CSS3
- JavaScript (consumo de API REST com `fetch` e `async/await`, tratamento de erros com `try/catch` e manipulação do DOM)

## Como rodar

1. Clone o repositório: `git clone https://github.com/hcav3-smartcom/currency-converter.git`
2. Abra o arquivo `index.html` no navegador (é preciso estar conectado à internet para buscar as cotações)

## O que aprendi

- Consumir uma API REST com `fetch` e tratar a resposta em JSON
- Lidar com código assíncrono usando `async/await`
- Tratar falhas de rede e informar o usuário com `try/catch/finally`
- Organizar os dados de cada moeda em um objeto, eliminando repetição de `if`

---
Desenvolvido por [Henrique Cavalcante](https://www.linkedin.com/in/h-cavalcante3)
