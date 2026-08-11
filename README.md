# Semeador 📖

O **Semeador** é um aplicativo premium de leitura e estudos bíblicos focado no aprimoramento do conhecimento prático e teológico de pessoas que queiram compreender melhor a Bíblia Sagrada.

Esta versão local foi reconstruída como uma **Aplicação de Página Única (SPA)** autônoma e de alto desempenho, eliminando bloqueios do plano pago do Base44 e trazendo recursos profissionais integrados.

---

## 🚀 Como Executar o Aplicativo

Como o aplicativo é autossuficiente e não possui dependências complexas de banco de dados ou Node.js, você pode executá-lo imediatamente de forma local:

1. Acesse a pasta do projeto.
2. Dê **dois cliques** no arquivo [index.html](file:///c:/Users/User/Semeador/index.html) para abri-lo diretamente em qualquer navegador moderno (Chrome, Edge, Firefox, Safari).
3. O aplicativo funcionará de forma nativa e responsiva (adequado para celular e desktop).

---

## 🎨 Principais Recursos

- **Painel Inicial (Dashboard)**: Acesso rápido ao Capítulo Recomendado, Versículo do Dia e rastreador de progresso de hábito semanal.
- **Leitor Bíblico Dinâmico**: Leitura fluida puxando dados em tempo real da API pública `bible-api.com`.
- **Modo Ilustrado**: Exibição de belíssimas artes clássicas do domínio público integradas no cabeçalho das passagens bíblicas.
- **Destaques & Favoritos**: Clique nos versículos para destacá-los com cores ou salvá-los nos seus favoritos.
- **Aba de Reflexões**: Contexto histórico detalhado, resumos teológicos simples e aplicações práticas personalizadas por capítulo.
- **Diário Espiritual**: Bloco de notas integrado com salvamento automático para registrar suas meditações.
- **Professor Teológico (IA)**: Bate-papo ativo com um "Professor" teológico.

---

## 🛡️ Integração da API do Gemini & Segurança

Para obter o máximo desempenho do **Professor Teológico IA**, você pode conectar o aplicativo diretamente ao modelo **Gemini 1.5 Flash** do Google:

### Como configurar sua API Key:
1. Obtenha uma chave gratuita ou paga no [Google AI Studio](https://aistudio.google.com/).
2. No aplicativo **Semeador**, clique no botão **API Key** (no canto do chat ou no menu de engrenagem).
3. Cole sua chave `AI_zaSy...` no campo de configurações e clique em **Salvar**.

### Detalhes de Segurança e Privacidade:
- **Zero Intermediários**: Suas chaves de API não passam por servidores de terceiros. As requisições HTTPS são feitas **diretamente** do seu navegador para a API oficial do Google Gemini.
- **Armazenamento Seguro Local**: A chave e todas as suas notas espirituais, favoritos e destaques são gravados de forma segura e exclusiva no `localStorage` do seu navegador.
- **Content Security Policy (CSP)**: O arquivo contém cabeçalhos estritos de segurança contra ataques de injeção (XSS) e permite conexões apenas para servidores bíblicos oficiais e servidores de IA do Google.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** & **Javascript** nativos para renderização rápida e livre de lints de compiladores.
- **Vanilla CSS** moderno com CSS Variables, animações leves e responsividade mobile-first.
- **SVG vetoriais nativos** para garantir o funcionamento visual correto de ícones mesmo em modo offline.
