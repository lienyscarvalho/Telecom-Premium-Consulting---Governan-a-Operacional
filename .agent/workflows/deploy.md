---
description: Como hospedar seu site de consultoria no GitHub e Vercel
---

# Guia de Deploy - Telecom Premium Consulting

Siga estes passos para colocar seu site online.

## 1. Preparar o Repositório GitHub
// turbo
1. Inicialize o Git localmente (se ainda não estiver):
   `git init`
2. Adicione todos os arquivos:
   `git add .`
3. Crie o primeiro commit:
   `git commit -m "Initial commit - Telecom Premium Consulting"`
4. Crie um repositório novo no seu GitHub (https://github.com/new).
5. Conecte o repositório local ao remoto:
   `git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git`
6. Envie para o GitHub:
   `git push -u origin main`

## 2. Deploy na Vercel
1. Acesse https://vercel.com e faça login com sua conta do GitHub.
2. Clique em **"Add New"** > **"Project"**.
3. Importe o repositório que você acabou de criar.
4. Na seção **Build & Development Settings**:
   - **Framework Preset**: Selecione `Vite` (ou ele detectará automaticamente).
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Variáveis de Ambiente (CRÍTICO)**:
   - Adicione a chave `API_KEY` (Sua chave do Gemini) para que o Diagnosticador IA funcione.
6. Clique em **"Deploy"**.

## 3. Configurações Adicionais
- Se você tiver um domínio próprio, pode configurá-lo na aba **Settings > Domains** da Vercel.
- Cada novo `git push` no GitHub atualizará o site automaticamente na Vercel.
