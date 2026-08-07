# 🧠 Knowledge Base

Uma aplicação web minimalista, leve e segura desenvolvida para gerenciamento pessoal de notas, tarefas e estrutura de conhecimentos. 

> **Nota:** Este é um projeto de uso estritamente pessoal e autoral. O código está público para fins de portfólio, aprendizado e consulta.

---

## 🚀 Tecnologias Utilizadas

- **Front-end:** [Next.js](https://nextjs.org/) (Static Export / App Router)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações:** [Framer Motion](https://www.framer.com/motion/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Banco de Dados & Autenticação:** [Supabase](https://supabase.com/) com Row Level Security (RLS)

---

## ⚡ Funcionalidades

- 📁 **Organização em Pastas:** Criação e navegação em árvore de pastas e subpastas.
- 📝 **Notas de Texto:** Editor com visualização em linhas estilo caderno.
- ✅ **Listas de Tarefas:** Criação e acompanhamento de tarefas (checklists).
- 🔒 **Acesso Restrito:** Autenticação protegida e dados isolados via RLS no PostgreSQL.
- 📱 **Interface Responsiva:** Design minimalista e adaptável para desktop e mobile.

---

## 🛠️ Como executar localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/knowledge-base.git](https://github.com/seu-usuario/knowledge-base.git)
   cd knowledge-base

2. **Instale as dependências:**
   ```bash
   npm install

3. **Configure as variáveis de ambiente:**
   Crie um arquivo .env.local na raiz do projeto com suas chaves do Supabase:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=[https://seu-projeto.supabase.co](https://seu-projeto.supabase.co)
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   
Acesse http://localhost:3000 no seu navegador.

📄 Licença
Este projeto está sob a licença MIT.
