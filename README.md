# DeutschMeister Pro

Aplicação de estudo de alemão para falantes de português, do A1 ao C1.

## Requisitos
- Node.js 18.17+ (recomendado Node 20 LTS)
- npm 9+

## Instalação e execução
```bash
npm install
npm run dev
```
Abra http://localhost:3000. Para validar a versão de produção: `npm run build` e depois `npm start`.

## Módulos
1. **Visão geral:** CEFR, XP, ofensiva, meta diária, trilha, backup JSON.
2. **Laboratório de fala:** TTS em de-DE, velocidade configurável, reconhecimento de voz, comparação de transcrição e exercícios fonéticos.
3. **Lições:** 10 unidades, 30 lições, vocabulário e exercícios com feedback.
4. **Alemão real:** gírias, reduções, partículas modais e expressões idiomáticas com contexto.
5. **Flashcards:** 100 cards seed, cards personalizados e agendamento SM-2.
6. **Conversação:** seis diálogos situacionais com opções e apoio de microfone.
7. **Gramática:** casos, tempos, verbos com preposição e ordem das palavras.

## Voz e navegadores
Chrome e Microsoft Edge atualizados oferecem o suporte mais consistente à Web Speech API. O reconhecimento de voz exige HTTPS (ou localhost), permissão do microfone e pode depender de serviços de reconhecimento do navegador. Safari/Firefox podem não oferecer `SpeechRecognition`; nesse caso, o app mantém o conteúdo e o TTS quando disponível e informa a limitação. O TTS usa a voz alemã instalada no sistema, se houver.

## Persistência e backup
O progresso é armazenado em `localStorage` no navegador atual. Use **Exportar progresso** para baixar um JSON e **Importar backup** para restaurar. Limpar dados do navegador pode apagar o progresso; mantenha cópias do backup.

## Precisão da pronúncia
A nota compara palavras transcritas pelo motor STT com a frase-alvo usando distância de Levenshtein e tolerância para pequenas diferenças. Isso não mede formantes, fonemas ou prosódia diretamente e não deve ser interpretado como avaliação fonética certificada.

## Estrutura
- `src/types`: modelos TypeScript.
- `src/data`: lições, flashcards, fala, diálogos, gramática e léxico coloquial.
- `src/lib`: comparador de fala e SM-2.
- `src/hooks`: síntese, reconhecimento e progresso.
- `src/services`: armazenamento e backup.
- `src/app`: interface Next.js App Router.

## Limites conhecidos
- Persistência local por navegador/dispositivo; não há sincronização em nuvem nem autenticação.
- A avaliação de fala depende da qualidade e disponibilidade do reconhecimento do navegador.
- O conteúdo seed é material didático inicial; gírias e variantes regionais mudam com o tempo e devem ser contextualizadas.
