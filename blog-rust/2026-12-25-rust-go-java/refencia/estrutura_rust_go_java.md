# Rust vs Go vs Java: entendendo as diferenças além da sintaxe

**Subtítulo:** Uma comparação introdutória sobre memória, concorrência,
tratamento de erros, performance e ecossistema.

## Proposta do artigo

Um artigo técnico introdutório para desenvolvedores que conhecem pelo
menos uma linguagem e querem entender as diferenças entre Rust, Go e
Java.

A abordagem será prática e acessível: exemplos de código, explicações
diretas e comparações honestas, sem tentar declarar uma linguagem
vencedora.

## 1. Introdução --- Três linguagens, três filosofias

-   Por que comparar Rust, Go e Java?
-   Onde essas linguagens se encontram?
-   Por que não existe uma linguagem ideal para tudo?

## 2. Gerenciamento de memória

-   Como Go trabalha com Garbage Collector.
-   Como Java trabalha com JVM e Garbage Collector.
-   Como Rust utiliza ownership e borrowing.
-   Exemplos simples de código nas três linguagens.

## 3. Concorrência e paralelismo

-   Goroutines e channels no Go.
-   Threads virtuais e executores no Java.
-   Threads, async/await e Tokio no Rust.
-   Como cada linguagem lida com compartilhamento de dados.

## 4. Tratamento de erros

-   Erros como valores no Go.
-   Exceptions no Java.
-   Result, Option e operador `?` no Rust.
-   Diferenças na experiência de desenvolvimento.

## 5. Tipagem e modelagem de dados

-   Interfaces no Go.
-   Classes, records e interfaces no Java.
-   Structs, enums e traits no Rust.
-   Como cada linguagem permite modelar problemas.

## 6. Coleções e manipulação de dados

-   Loops e operações explícitas no Go.
-   Streams no Java.
-   Iterators e closures no Rust.
-   Exemplos de filter, map e sum.

## 7. Performance e deploy

-   Compilação e execução.
-   Binários e dependências.
-   JVM, JIT e startup.
-   O que considerar em produção.

## 8. Ecossistema e ferramentas

-   Cargo no Rust.
-   Go Modules e ferramentas nativas.
-   Maven e Gradle no Java.
-   Frameworks, bibliotecas e comunidade.

## 9. Quando escolher cada linguagem?

-   **Go:** APIs, serviços e microsserviços.
-   **Java:** sistemas corporativos e grandes ecossistemas.
-   **Rust:** sistemas, infraestrutura, CLI e aplicações sensíveis a
    performance e segurança de memória.

## 10. Conclusão --- Não existe uma vencedora

-   Cada linguagem resolve problemas de maneira diferente.
-   A escolha depende do contexto.
-   O que importa é entender os trade-offs.

## Ideia prática para conectar as comparações

Em vez de fazer apenas comparações isoladas, escolha um pequeno problema
e resolva nas três linguagens.

**Exemplo:** um serviço que recebe uma lista de pedidos, filtra os
pedidos pagos e calcula o valor total.

  Aspecto        Go           Java               Rust
  -------------- ------------ ------------------ ---------------
  Dados          Struct       Record/Class       Struct
  Filtragem      Loop         Stream             Iterator
  Erros          Error        Exception          Result
  Concorrência   Goroutines   Threads virtuais   Threads/Async

Esse exemplo ajuda o leitor a acompanhar as diferenças em um contexto
concreto.

## Pontos técnicos que merecem cuidado

Algumas afirmações comuns em comparações rápidas precisam de contexto no
artigo:

1.  **Memória:** Rust não significa ausência de gerenciamento de
    memória. Ownership e borrowing formam um modelo de gerenciamento com
    verificações em tempo de compilação.
2.  **Concorrência:** Go e Java também oferecem mecanismos robustos.
    Rust se destaca por expressar garantias de segurança de memória e
    concorrência no sistema de tipos.
3.  **Performance:** dizer que Rust tem performance de C ou que Java
    sempre tem startup lento simplifica demais. JIT, AOT, GraalVM e
    características da aplicação podem alterar o cenário.
4.  **Ecossistema:** a maturidade das bibliotecas Rust varia conforme o
    domínio; não é correto tratar todo o ecossistema como jovem.
5.  **Generics:** as três linguagens têm modelos diferentes de abstração
    e tipagem, e essa diferença merece explicação própria.

## Direção editorial

-   Explique os conceitos de maneira acessível.
-   Apresente pequenos exemplos de código.
-   Mostre o mesmo problema resolvido nas três linguagens.
-   Explique o que muda de uma implementação para outra.
-   Aponte vantagens e limitações sem declarar vencedores.
-   Mantenha o escopo introdutório, sem tentar esgotar todos os
    detalhes.

## Possíveis artigos derivados

O artigo geral pode ser o primeiro de uma série. Cada seção pode render
um aprofundamento próprio, por exemplo:

-   Como Rust gerencia memória sem Garbage Collector?
-   Goroutines vs. Threads Virtuais vs. Tokio.
-   Como Go, Java e Rust tratam erros?
-   Cargo, Go Modules, Maven e Gradle: comparando ferramentas.

## Resumo da proposta

-   **Título:** Rust vs Go vs Java: entendendo as diferenças além da
    sintaxe.
-   **Subtítulo:** Uma comparação introdutória sobre memória,
    concorrência, tratamento de erros, performance e ecossistema.
-   **Formato:** artigo técnico introdutório.
-   **Público:** desenvolvedores que conhecem pelo menos uma linguagem e
    querem entender as outras.
-   **Abordagem:** exemplos práticos, explicações diretas e comparações
    honestas.




Este artigo é o pontapé de uma série. Os próximos podem se aprofundar em temas como:

    Como Rust gerencia memória sem Garbage Collector?
    Goroutines vs. threads virtuais vs. Tokio.
    Como Go, Java e Rust tratam erros?
    Cargo, Go Modules, Maven e Gradle: comparando ferramentas.

E aí, qual é a sua linguagem hoje? Comenta aí embaixo.