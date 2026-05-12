# Tarea 3 - Infraestructura Cloud y Despliegue en Azure

Este repositorio contiene la Tarea 3, centrada en la implementación de infraestructura como código (IaC) utilizando Terraform y despliegue continuo mediante GitHub Actions en Microsoft Azure.

## Componentes del Proyecto

1.  **Infraestructura (IaC):** Definida en la carpeta `iac/`, utiliza Terraform para crear:
    *   Un Grupo de Recursos.
    *   Un Azure App Service para la aplicación web (basada en Docker).
    *   Una Azure Static Web App para contenido estático.

2.  **Aplicación Web:** Ubicada en `app/`, desarrollada con NestJS.
    *   Incluye una imagen Docker para el App Service.
    *   Contiene contenido estático en `app/static/` para la Static Web App.

3.  **Automatización (CI/CD):**
    *   Workflows de GitHub Actions en `.github/workflows/` para el despliegue automático de ambos servicios.

## Autor
**Ricardo Esquivel Palacios**
