# Raiz — cozinha artesanal

MVP full-stack para pedidos de delivery. O projeto foi organizado para facilitar a leitura: cada parte tem uma responsabilidade clara e a API pode ser usada separadamente pelo React ou por outro cliente.

## Arquitetura

```text
frontend (React + Vite) ── HTTP/JSON ──> backend (Spring Boot REST)
                                               │
                                          PostgreSQL
                                      Flyway migrations
```

- `backend`: API Java 17, Spring Boot, validação, JPA, transações e OpenAPI.
- `frontend`: catálogo e busca, sacola, cadastro/endereço, finalização e comprovante imprimível.
- `docs/API-HANDOFF.md`: guia para integrar outro front-end.
- `docker-compose.yml`: banco PostgreSQL local.

## Requisitos

- Java 17 ou superior e Maven 3.9+.
- Node.js 20 ou superior e npm.
- Docker Desktop para iniciar o PostgreSQL.

## Executar localmente

1. Na raiz, inicie o banco: `docker compose up -d db`.
2. Inicie a API: `cd backend` e `mvn spring-boot:run`.
3. Em outro terminal, inicie a interface: `cd frontend`, `npm install` e `npm run dev`.
4. Abra `http://localhost:5173`. A documentação interativa fica em `http://localhost:8080/swagger-ui.html`.

O Flyway cria as tabelas e carrega dados fictícios automaticamente na primeira inicialização. Não use os dados de demonstração em produção.

### Configuração

Os valores locais padrão funcionam com o Compose. Para trocar os parâmetros, defina estas variáveis antes de iniciar a API:

| Variável | Padrão | Uso |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/delivery` | Endereço JDBC do banco |
| `DB_USER` | `delivery` | Usuário do banco |
| `DB_PASSWORD` | `delivery` | Senha local do banco |
| `SERVER_PORT` | `8080` | Porta HTTP da API |
| `CORS_ALLOWED_ORIGIN` | `http://localhost:5173` | Origem permitida para o React |
| `VITE_API_URL` | `http://localhost:8080/api` | URL base usada pelo React |

Para apagar os dados locais e recriá-los, execute `docker compose down -v` e depois `docker compose up -d db`. Isso remove o volume local do banco.

## Endpoints principais

- `GET/POST /api/clientes`, `GET/PUT/DELETE /api/clientes/{id}`
- `GET/POST /api/produtos`, `GET/PUT/DELETE /api/produtos/{id}`
- `GET/POST /api/pedidos`, `GET /api/pedidos/{id}`, `PATCH /api/pedidos/{id}/status`

`DELETE` de cliente/produto inativa o registro. Valores e totais são calculados pela API; o cliente envia somente identificadores e quantidades ao criar um pedido.

## Regras importantes

- Pedido e baixa de estoque são gravados na mesma transação. Em caso de falha, o banco desfaz as alterações.
- Os produtos são bloqueados durante a confirmação para impedir que duas compras simultâneas consumam o mesmo saldo.
- O item guarda nome e preço praticados na compra, preservando o comprovante quando o produto mudar.
- Cancelar uma vez estorna o estoque. Uma nova tentativa retorna conflito HTTP `409`.
- O pagamento é combinado fora do sistema. Não há gateway de pagamento.

## Qualidade

Execute `cd backend && mvn test` para os testes do back-end e `cd frontend && npm run build` para gerar a versão web de produção.
