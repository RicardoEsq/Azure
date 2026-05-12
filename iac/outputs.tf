output "app_service_url" {
  value = azurerm_linux_web_app.appservice.default_hostname
}

output "static_web_app_url" {
  value = azurerm_static_web_app.staticwebapp.default_host_name
}
