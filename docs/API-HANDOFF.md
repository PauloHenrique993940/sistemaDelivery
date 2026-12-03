# Guia de integração da API

Este documento permite integrar um front-end independente sem depender do React deste repositório.

## Endereço e documentação

- Base local: `http://localhost:8080/api`
- OpenAPI/Swagger: `http://localhost:8080/swagger-ui.html`
- JSON e nomes de propriedades em português. Datas são ISO 8601 em UTC; valores monetários são números decimais em reais.
- CORS permite por padrão `http://localhost:5173`. Configure `CORS_ALLOWED_ORIGIN` com a origem exata do front-end.

## Fluxo sugerido

1. Consulte `GET /produtos` e mostre somente produtos com `ativo: true`.
2. Colete dados do cliente e envie `POST /clientes`.
3. Envie `POST /pedidos` com o ID do cliente e lista de IDs/quantidades.
4. Exiba a resposta do pedido como comprovante. O preço, subtotal, total e saldo vêm da API.

## Exemplos

### Criar cliente — `POST /clientes`

```json
{
  "nome": "Marina Oliveira",
  "telefone": "(54) 99911-2233",
  "email": "marina@example.com",
  "logradouro": "Rua das Flores",
  "numero": "120",
  "complemento": "Apto 202",
  "bairro": "Centro",
  "cidade": "Caxias do Sul",
  "cep": "95020-100"
}
```

### Criar pedido — `POST /pedidos`

```json
{
  "clienteId": 1,
  "itens": [
    { "produtoId": 1, "quantidade": 2 },
    { "produtoId": 3, "quantidade": 1 }
  ]
}
```

O servidor responde `201 Created` com pedido, itens, `precoUnitario`, `subtotal`, `total`, `codigo`, cliente, status e instante de criação. Campos de preço enviados pelo navegador não fazem parte do contrato.

### Cancelar pedido — `PATCH /pedidos/{id}/status`

```json
{ "status": "CANCELADO" }
```

O estoque é devolvido uma única vez. Uma segunda tentativa retorna `409 Conflict`.

## Status HTTP e erros

- `200`: consulta ou atualização concluída.
- `201`: cliente, produto ou pedido criado.
- `204`: cliente/produto inativado.
- `400`: campos inválidos, quantidade sem saldo ou mudança de status inválida.
- `404`: cliente, produto ou pedido não encontrado.
- `409`: e-mail já cadastrado ou tentativa de cancelar pedido já cancelado.
- `500`: falha inesperada; a resposta não revela detalhes internos.

Exemplo de erro de validação:

```json
{
  "timestamp": "2026-12-03T12:00:00Z",
  "status": 400,
  "erro": "Bad Request",
  "mensagem": "Confira os campos informados.",
  "campos": { "email": "deve ser um endereço de e-mail válido" }
}
```

## Modelos e regras

- Produto: `id`, `nome`, `descricao`, `categoria`, `preco`, `estoque`, `imagemUrl`, `ativo`.
- Cliente: `id`, nome, contato, endereço e `ativo`.
- Pedido: `id`, `codigo`, cliente, itens, `total`, `status`, `criadoEm`.
- Item: `produtoId`, `nome`, `quantidade`, `precoUnitario`, `subtotal`.
- `DELETE` de cliente/produto é inativação, preservando histórico.
- O status inicial é `CONFIRMADO`; a única transição disponível no MVP é `CONFIRMADO → CANCELADO`.
- Para rodar a API isolada, inicie PostgreSQL e execute `cd backend && mvn spring-boot:run`. Migrações e carga de demonstração rodam ao iniciar.
