# ALMA Design Foundation

Quero iniciar a construção de um aplicativo mobile chamado ALMA — Seu Ritual Diário.

Este é um projeto real e a prioridade absoluta é criar uma base sólida para que todas as próximas telas utilizem exatamente o mesmo Design System.

Nesta etapa NÃO quero construir telas completas.

Quero apenas a fundação do projeto.

## Objetivo

Criar um Design System escalável, elegante e consistente.

A experiência deve transmitir calma, acolhimento, silêncio visual e elegância.

A inspiração é baseada em:

- Warm Minimal Interior

- Scandinavian Morning

- Notion

- Apple Health

- Balance

O conceito visual é:

"Minimalismo Afetivo inspirado em interiores quentes e naturais."

A interface nunca deve parecer clínica, tecnológica ou infantil.

Ela deve parecer uma casa organizada.

---

## Paleta Oficial

Primary

#879BBF

Background

#FAF8F4

Surface

#F4F1EC

Background Secondary

#EDE7DF

Support

#C8D4C0

Highlight

#D8C3A5

Text Primary

#3B3B3B

Text Secondary

#7A746E

Border

#E8E3DD

Success

#88B48A

Warning

#D8B26E

Error

#C98E84

---

## Tipografia

Fonte principal:

Inter

Fonte secundária:

Cormorant Garamond Italic

Usar Inter em praticamente toda a interface.

Cormorant apenas para frases inspiracionais.

---

## Componentes

Criar componentes reutilizáveis para:

Primary Button

Secondary Button

Card

Screen Container

Section Title

Body Text

Input

Bottom Navigation

Top App Bar

Mood Selector

Badge

Chip

Divider

Todos devem utilizar os Design Tokens.

---

## Estilo

Radius:

20 px

Espaçamento base:

24 px

Sombras:

Muito discretas.

Quase invisíveis.

Sem gradientes.

Sem glassmorphism.

Sem efeitos chamativos.

Muito espaço em branco.

A interface deve respirar.

---

## Navegação

Preparar navegação inferior para:

Home

Ritual

Diário

Perfil

As telas podem estar vazias.

Apenas preparar a arquitetura.

---

## Organização do código

Separar:

components/

theme/

tokens/

screens/

navigation/

Criar componentes reutilizáveis.

Evitar duplicação.

Pensar em escalabilidade.

---

## O que NÃO fazer

Não criar onboarding.

Não criar login.

Não criar Home.

Não criar conteúdo.

Não inventar textos.

Não adicionar imagens.

Não utilizar bibliotecas desnecessárias.

Não criar funcionalidades que não foram solicitadas.

---

## Critério de sucesso

Ao finalizar esta etapa, o projeto deve estar preparado para que qualquer nova tela siga automaticamente o mesmo Design System.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2bccf662-943c-49ec-8676-446db2c5906c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
