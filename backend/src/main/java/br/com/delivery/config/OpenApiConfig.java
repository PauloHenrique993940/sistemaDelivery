package br.com.delivery.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
    info = @Info(
        title = "Delivery API",
        version = "1.0.0",
        description = "API REST para catálogo, clientes e pedidos de um delivery.",
        contact = @Contact(name = "Equipe Delivery", email = "suporte@delivery.local"),
        license = @License(name = "Uso educacional")
    )
)
public class OpenApiConfig {
}
