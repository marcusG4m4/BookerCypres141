# API Automation - Restful-Booker com Cypress 🧪

Este projeto contém uma suite de testes automatizados para a API [Restful-Booker](https://restful-booker.herokuapp.com/). O foco é validar o comportamento dos endpoints de reserva (bookings) e o processo de autenticação, garantindo que as regras de negócio da API estão a ser respeitadas.

## 🚀 Tecnologias e Bibliotecas

* [Cypress](https://www.cypress.io/) - Framework principal.
* [Node.js](https://nodejs.org/) - Ambiente de execução.
* (Sugestão) [cypress-plugin-api](https://github.com/filiphric/cypress-plugin-api) - Para uma melhor visualização dos requests no Test Runner.

## 📋 Cenários de Teste Automatizados

A suite cobre os principais métodos da API:
- **Auth:** Geração de token de acesso para rotas protegidas.
- **GetBooking:** Consulta de reservas existentes e filtragem por ID.
- **CreateBooking:** Criação de novas reservas com payload JSON.
- **UpdateBooking:** Atualização (total e parcial) de dados de reserva.
- **DeleteBooking:** Exclusão de reservas (requer autenticação).

## 🔧 Configuração e Instalação

1.  Clona o repositório:
    ```bash
    git clone [https://github.com/marcusG4m4/BookerCypres141.git](https://github.com/marcusG4m4/BookerCypres141.git)
    ```

2.  Instala as dependências:
    ```bash
    npm install
    ```

## 🏃 Como Executar

**Interface Gráfica:**
```bash
npx cypress open
