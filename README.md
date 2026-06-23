# 🎯 Carrinho de Compras

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![Alura Challenge](https://img.shields.io/badge/Alura-Challenge-%231875E8?style=for-the-badge&logo=storybook&logoColor=white)

---

## 🎓 Nota de Escopo e Créditos

> 💡 **Projeto Didático:** Este repositório foi desenvolvido como um desafio prático proposto pela **Alura** (plataforma de ensino de tecnologia). O principal objetivo desta aplicação é consolidar fundamentos essenciais de lógica de programação para a Web, manipulação dinâmica do DOM (Document Object Model) e estruturação de algoritmos simples utilizando JavaScript Puro (*Vanilla JS*), simulando o fluxo central de um e-commerce.

---

## 🚀 Funcionalidades

A aplicação reproduz com precisão as principais interações de um carrinho de compras digital de forma totalmente reativa no client-side:

*   **Adicionar Produtos Dinamicamente:** Permite ao usuário selecionar um item de uma lista predefinida, estipular a quantidade desejada e inseri-lo no carrinho visual.
*   **Cálculo Automatizado de Subtotal e Total:** Multiplica o preço unitário de cada item pela quantidade informada no momento da adição, acumulando e atualizando instantaneamente o valor total global da compra.
*   **Tratamento de Exceções e Validações:** Bloqueia a inserção de produtos caso o usuário tente adicionar itens sem selecionar uma opção válida ou forneça quantidades inválidas (menores ou iguais a zero, ou vazias), alertando-o dinamicamente.
*   **Limpeza Completa do Carrinho:** Redefine o estado global da aplicação através de uma função de reset, zerando o contador de preços e limpando toda a listagem visual com apenas um clique.

---

## 🧠 Conceitos Praticados e Evolução Técnica

Este desafio serviu para aplicar boas práticas de desenvolvimento front-end e arquitetura de scripts puros:

1.  **Recuperação e Manipulação de Dados do DOM:** Uso avançado de métodos como `document.getElementById` para extrair valores em tempo real de elementos de entrada (`<select>`, `<input>`) e atualizar as propriedades de elementos textuais.
2.  **Tratamento Avançado de Strings (`.split()`):** Manipulação de dados brutos vindos do HTML. O método `.split()` foi utilizado estrategicamente para isolar o nome do produto e seu respectivo valor monetário a partir de strings combinadas (ex: `"Celular - R$1400"`), permitindo a conversão matemática correta.
3.  **Renderização Dinâmica via `innerHTML`:** Injeção limpa de novos elementos estruturais (`<section>`) diretamente no container da listagem de produtos, viabilizando atualizações visuais dinâmicas sem a necessidade de recarregar a página (*page reload*).
4.  **Gerenciamento de Estado Global Simples:** Controle de variáveis de escopo global para rastrear o acúmulo financeiro da sessão (`precoTotal`) correlacionada a funções modulares (`adicionar()` e `limpar()`).

---

## 🛠️ Tecnologias Utilizadas

A stack do projeto foi mantida propositalmente simples, focando na maestria das tecnologias base da web moderna:

*   **HTML5:** Estruturação semântica da página, formulários de seleção e seções dinâmicas.
*   **CSS3:** Estilização moderna utilizando Grid Layout, posicionamento absoluto para grafismos e efeitos visuais como `drop-shadow` para uma interface elegante e imersiva.
*   **JavaScript (ES6+):** Lógica funcional pura, interpolação de strings (*Template Literals*), tratamento de arrays, validações condicionais e controle do ciclo de vida dos elementos na tela.

---

## 💻 Como Executar o Projeto

Por se tratar de uma aplicação puramente estática e executada no lado do cliente (*client-side*), o projeto não necessita de compiladores, servidores ou gerenciadores de pacotes (como npm/yarn). 

Para rodar localmente, siga estes passos simples:

1.  Faça o clone ou o download deste repositório:
    ```bash
    git clone https://github.com/Gold200707/CarrinhoDeCompra.git
    ```
2.  Navegue até a pasta raiz do projeto.
3.  Abra o arquivo `index.html` diretamente em qualquer navegador web de sua preferência (Chrome, Edge, Firefox, Safari).

*Dica: Se estiver utilizando o VS Code, você pode instalar a extensão **Live Server** para rodar o projeto com recarregamento automático a cada alteração do código.*

---
Desenvolvido com foco no domínio de manipulação do DOM e lógica aplicada ao Front-End. 🚀
