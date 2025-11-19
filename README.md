# TODO Endpoint - AWS SAM

API serverless para gestionar tareas (TODOs) construida con AWS Lambda, API Gateway y DynamoDB.

## Estructura del Proyecto

```
.
├── template.yaml              # Plantilla SAM (CloudFormation)
├── src/
│   ├── index.ts              # Punto de entrada Lambda
│   ├── handlers/
│   │   └── todoHandler.ts    # Lógica de manejo de requests
│   ├── services/
│   │   └── todoService.ts    # Lógica de negocio
│   ├── models/
│   │   └── todo.ts           # Modelos y validaciones Zod
│   ├── config/
│   │   └── dynamo.ts         # Configuración DynamoDB
│   └── utils/
│       ├── errors.ts         # Manejo de errores
│       └── response.ts       # Helpers de respuesta HTTP
└── README.md
```

## Prerrequisitos

- AWS CLI configurado con credenciales válidas
- AWS SAM CLI instalado ([Guía de instalación](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html))
- Node.js 22.x
- Docker (opcional para pruebas locales)

## Despliegue

### 1. Construir la aplicación

```bash
sam build
```

Este comando compilará TypeScript a JavaScript usando esbuild.

### 2. Desplegar por primera vez (modo guiado)

```bash
sam deploy --guided
```

Configuración de ejemplo:

- **Stack Name**: `todo-endpoint` (o el nombre que prefieras)
- **AWS Region**: `us-east-1` (o tu región preferida)
- **Confirm changes before deploy**: `Y`
- **Allow SAM CLI IAM role creation**: `Y`
- **TodoFunction may not have authorization defined**: `Y`
- **Save arguments to configuration file**: `Y`
- **SAM configuration file**: `samconfig.toml`
- **SAM configuration environment**: `default`

Esto creará:

- Lambda Function `TodoFunction`
- Tabla DynamoDB `todos`
- API Gateway (`CreateTodoApi` y `GetTodosApi`)
- Roles IAM necesarios

### 3. Despliegues subsecuentes

```bash
sam deploy
```

Los parámetros se guardan en `samconfig.toml`.

## Endpoints

Después del despliegue, obtener la URL del API desde la consola de AWS API Gateway → Stage Prod

Ejemplo usando curl:

### Crear un TODO

```bash
curl -X POST https://xxxxxxxxxx.execute-api.region.amazonaws.com/Prod/create-todo \
  -H "Content-Type: application/json" \
  -d '{"title": "Mi primera tarea"}'
```

### Listar TODOs

```bash
curl https://yyyyyyyyyy.execute-api.region.amazonaws.com/Prod/todos
```

## Recursos Adicionales

- [Documentación AWS SAM](https://docs.aws.amazon.com/serverless-application-model/)
- [DynamoDB Best Practices](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html)
- [Lambda Node.js](https://docs.aws.amazon.com/lambda/latest/dg/lambda-nodejs.html)
