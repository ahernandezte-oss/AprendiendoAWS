import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
  try {
    // 1. Convertimos el texto que llega en un objeto JSON
    const body = JSON.parse(event.body);
    
    // 2. Preparamos el paquete para guardar, INCLUYENDO LOS NUEVOS DATOS
    const command = new PutCommand({
      TableName: "LibrosPreferencias", // Asegúrate que este sea el nombre real de tu tabla
      Item: {
        usuario_id: body.email,    // Usamos el email como ID
        generos: body.generos,
        autor_favorito: body.autor,
        // --- NUEVOS CAMPOS ---
        edad: body.edad,           
        sexo: body.sexo,
        fecha: new Date().toISOString() // Agregamos la fecha de registro
      },
    });

    // 3. Enviamos a DynamoDB
    await docClient.send(command);

    return {
      statusCode: 200,
      headers: { 
        "Access-Control-Allow-Origin": "*", 
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,POST"
      },
      body: JSON.stringify({ message: "¡Guardado con éxito!" }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" }, // Importante para que no de error CORS si falla
      body: JSON.stringify({ message: "Error guardando datos", error: error.message }),
    };
  }
};