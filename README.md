# TripTogether — primeiro passo

Projeto de aprendizado: uma API REST simples para praticar Java e Spring Boot.

## O que a API faz agora

O endpoint `GET /api/viagens` retorna duas viagens de exemplo em JSON. Os dados ficam em memória; ainda não usamos banco de dados.

## Abrir no IntelliJ IDEA Community

1. No IntelliJ, escolha **Open** e selecione a pasta clonada `TripTogether`.
2. Aguarde o IntelliJ reconhecer o Maven e baixar as dependências. A primeira importação precisa de internet.
3. Em **File > Project Structure > Project**, selecione o JDK instalado no computador como **Project SDK** (este projeto usa Java 25).
4. Abra `src/main/java/com/triptogether/api/TripTogetherApplication.java` e clique no triângulo verde ao lado de `main`.
5. Acesse `http://localhost:8080/api/viagens` no navegador.

## Como as pastas estão organizadas

- `src/main/java`: código Java da aplicação.
- `src/main/resources`: configurações e recursos da aplicação.
- `pom.xml`: dependências e configuração do Maven.
- Mais adiante, criaremos `src/test/java` para aprender testes.

## Primeiro exercício

Acrescente uma terceira viagem na lista do método `listarViagens()` em `ViagemController.java`. Salve, aguarde a aplicação reiniciar e atualize a página.

Depois, vamos praticar uma rota que busca uma viagem pelo identificador. Por enquanto, os exemplos ficam escritos no código; ao reiniciar a aplicação, eles voltam ao estado original.
