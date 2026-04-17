# 🚀 Job Application Tracker

Um sistema full-stack de gerenciamento de candidaturas de emprego com interface **Kanban**, desenvolvido para organizar sua busca por vagas de forma eficiente e visual. Este projeto utiliza o que há de mais moderno no ecossistema Next.js.

<img src="./public/hero-images/hero6.jpg" alt="" width="1200">
          



## 🛠️ Tech Stack

* **Framework:** Next.js 15+ (App Router)
* **Linguagem:** TypeScript
* **Estilização:** Tailwind CSS 4
* **Banco de Dados:** MongoDB com Mongoose
* **Autenticação:** Better Auth (com hooks de banco de dados)
* **Drag & Drop:** `@dnd-kit`
* **Componentes:** Radix UI & Lucide React

## 🌟 Principais Funcionalidades

* **Quadro Kanban Interativo:** Arraste e solte suas candidaturas entre colunas (Wish List, Aplicado, Entrevista, etc.).
* **Autenticação Completa:** Fluxo de login/cadastro seguro.
* **Gerenciamento de Vagas:** CRUD completo de candidaturas com detalhes como salário, empresa, tags e localização.
* **Atualizações em Tempo Real:** Uso de **Server Actions** e `revalidatePath` para uma UI sempre sincronizada.
* **Design Responsivo:** Interface otimizada para diferentes tamanhos de tela.

## 🏗️ Arquitetura e Lógica do Sistema

O projeto foi construído seguindo os padrões modernos de **Server-First** do Next.js:

### 1. Modelagem de Dados
Utilizamos uma estrutura hierárquica no MongoDB para garantir performance:
* **Board (1) → Columns (N) → Job Applications (N)**.
* Ao se cadastrar, o sistema utiliza um **Database Hook** do Better Auth para gerar automaticamente um quadro padrão para o novo usuário.

### 2. Fluxo de Dados e Revalidação
* **Server Actions:** Toda a mutação de dados (criar, mover ou deletar vagas) ocorre no lado do servidor, garantindo segurança e tipagem rigorosa.
* **Optimistic Updates:** No front-end, utilizamos hooks customizados para refletir a mudança de posição da vaga instantaneamente antes mesmo da resposta do servidor.

### 3. Drag & Drop Inteligente
Implementado com `@dnd-kit`, o sistema utiliza uma **estratégia de espaçamento (gap strategy)** para ordenação. Ao mover um card, o sistema calcula a nova posição e atualiza apenas o necessário no banco de dados, evitando re-indexações pesadas.



## 🚀 Como Executar

1.  **Clone o repositório:**
    ```bash
    git clone <seu-url-do-repo>
    ```
2.  **Instale as dependências:**
    ```bash
    npm install
    ```
3.  **Configure o `.env.local`:**
    ```env
    MONGODB_URI=sua_string_de_conexao
    BETTER_AUTH_SECRET=seu_secret
    ```
4.  **Inicie o servidor:**
    ```bash
    npm run dev
    ```


🎓 Créditos
Este projeto foi desenvolvido como parte de um estudo prático seguindo o tutorial do canal Pedro Tech no YouTube. Através dele, pude aprofundar conhecimentos em Next.js 15, autenticação moderna e manipulação avançada de estados no servidor.