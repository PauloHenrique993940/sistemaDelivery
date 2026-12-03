# Raiz — Delivery artesanal

Aplicação full-stack de delivery fácil de ler, executar e evoluir: API REST em Java 25/Spring Boot, PostgreSQL com Flyway e interface Next.js responsiva.

## O que está pronto

- Catálogo com busca, categorias, imagens, estoque e estado vazio.
- Carrinho com quantidade, subtotal, checkout e validação visual de estoque.
- Cadastro de cliente, criação de pedido e comprovante imprimível.
- Histórico de pedidos com status e cancelamento.
- Gestão de produtos: criar, editar e inativar; consulta de clientes.
- Swagger/OpenAPI, migrações Flyway, dados demonstrativos e testes unitários.
- Estoque transacional, preço histórico e estorno único no cancelamento.

## Estrutura

```text
backend/  Java + Spring Boot + JPA + PostgreSQL + Flyway
  controller/  endpoints HTTP
  service/     regras de negócio e transações
  entity/      modelo persistido
  repository/  acesso ao banco
  dto/         contratos de entrada e saída
frontend/ Next.js + React + CSS
  src/app/       App Router
  src/components/ interface de delivery e gestão
  src/services/ cliente HTTP
```

## Requisitos

- Java 25 LTS e Maven 3.9+.
- Node.js 20+ e npm.
- Docker Desktop com Compose.

## Executar localmente

### Banco

```bash
docker compose up -d db
docker compose ps
```

Aguarde o serviço `delivery-db` ficar `healthy`.

### API

PowerShell:

```powershell
$env:JAVA_HOME = "C:\caminho\para\jdk-25"
cd backend
mvn spring-boot:run
```

Linux/macOS:

```bash
export JAVA_HOME=/caminho/para/jdk-25
cd backend
mvn spring-boot:run
```

A API fica em `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:3000`. O Next encaminha `/api/*` para `http://localhost:8080`, evitando CORS no navegador. No PowerShell, use `npm.cmd` se `npm.ps1` estiver bloqueado.

## Configuração

| Variável | Padrão | Uso |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/delivery` | conexão JDBC |
| `DB_USER` | `delivery` | usuário local |
| `DB_PASSWORD` | `delivery` | senha local |
| `SERVER_PORT` | `8080` | porta da API |
| `CORS_ALLOWED_ORIGIN` | `http://localhost:3000` | origem do Next |
| `NEXT_PUBLIC_API_URL` | `/api` | base HTTP do navegador |
| `BACKEND_URL` | `http://localhost:8080` | destino do proxy Next |

## Validação

```bash
cd backend
mvn clean test-compile
mvn clean test
mvn clean verify

cd ../frontend
npm run build
npm run start
```

## API

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Contrato: [docs/API-HANDOFF.md](docs/API-HANDOFF.md)

| Recurso | Endpoints |
|---|---|
| Clientes | `GET/POST /api/clientes`, `GET/PUT/DELETE /api/clientes/{id}` |
| Produtos | `GET/POST /api/produtos`, `GET/PUT/DELETE /api/produtos/{id}` |
| Pedidos | `GET/POST /api/pedidos`, `GET /api/pedidos/{id}`, `PATCH /api/pedidos/{id}/status` |

O `DELETE` realiza inativação lógica. O frontend envia apenas cliente, produto e quantidade; o servidor calcula preço e total.

## Regras importantes

- Pedido e baixa de estoque acontecem na mesma transação.
- Produtos são bloqueados durante a criação para evitar estoque negativo em concorrência.
- Nome e preço são copiados para o item do pedido, preservando o histórico.
- Produtos e clientes inativos não entram em novos pedidos.
- Cancelamento devolve estoque uma única vez.
- Campos obrigatórios, e-mail, preço, quantidade e estoque são validados na API.

## Recriar dados locais

```bash
docker compose down -v
docker compose up -d db
```

O primeiro comando apaga somente o volume local do PostgreSQL. Em produção, use secrets, TLS, CORS restrito e autenticação/autorização para a área de gestão.
