variable "location" {
  description = "Azure region for resources"
  default     = "East US 2"
}

variable "resource_group_name" {
  description = "Name of the resource group"
  default     = "tarea3-rg-rep"
}

variable "app_service_name" {
  description = "Name of the Azure App Service"
  default     = "tarea3-appservice-rep"
}

variable "static_web_app_name" {
  description = "Name of the Azure Static Web App"
  default     = "tarea3-staticwebapp-rep"
}
