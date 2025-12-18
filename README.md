# ☁️ Serverless Relationship Tracker - AWS Full Stack

Este proyecto es una aplicación **Serverless** completa diseñada para demostrar una arquitectura escalable, costo-eficiente y orientada a eventos en AWS. Permite a los usuarios registrar y consultar datos en tiempo real mediante una interfaz web estática.

## 🏗️ Arquitectura de la Solución

El sistema utiliza una arquitectura 100% Serverless, eliminando la necesidad de aprovisionamiento y mantenimiento de servidores.

![Diagrama de Arquitectura AWS Serverless](assets/arquitectura.png)

**Flujo de Datos:**
1. **Frontend:** Alojado en **Amazon S3** y distribuido globalmente mediante **Amazon CloudFront** (CDN) para baja latencia.
2. **API:** **Amazon API Gateway** actúa como punto de entrada seguro, manejando las solicitudes REST (GET/POST).
3. **Backend Logic:** **AWS Lambda** (Node.js) procesa la lógica de negocio y validación de datos.
4. **Base de Datos:** **Amazon DynamoDB** (NoSQL) proporciona almacenamiento de milisegundos de un solo dígito para los registros.
5. **Analytics:** Integración directa con **Microsoft Power BI** para visualización de datos y análisis demográfico.

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (Vanilla).
* **Compute:** AWS Lambda (Node.js Runtime).
* **Storage:** Amazon S3 (Static Web Hosting).
* **Database:** Amazon DynamoDB.
* **Networking:** Amazon CloudFront & API Gateway.
* **Analytics:** Power BI.

## 🚀 Cómo funciona

La aplicación expone dos endpoints principales a través de API Gateway:
* `POST /guardar`: Recibe datos JSON (Usuario, Pareja, Edad, Sexo), agrega timestamps y los persiste en DynamoDB.
* `GET /leer`: Consulta la tabla de DynamoDB y devuelve los registros al frontend para su renderizado dinámico.

## 📊 Business Intelligence

El sistema incluye una capa de análisis de datos conectada a Power BI, permitiendo visualizar:
* Distribución demográfica por Sexo.
* Correlación entre Edad y Duración de la relación.
* Métricas de retención de usuarios.

---
*Proyecto creado como demostración de habilidades en Arquitectura Cloud AWS hecho con Gemini IA.*