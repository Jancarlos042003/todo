import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const isLocal = process.env.AWS_SAM_LOCAL;
const region = process.env.AWS_REGION;

const client = new DynamoDBClient({
  region: region,
  endpoint: isLocal ? "http://host.docker.internal:8000" : undefined,
});

export const docClient = DynamoDBDocumentClient.from(client);
export const TABLE_NAME = process.env.TODOS_TABLE_NAME;
