package br.com.delivery.config;
import org.springframework.beans.factory.annotation.Value;import org.springframework.context.annotation.*;import org.springframework.web.servlet.config.annotation.*;
@Configuration public class WebConfig implements WebMvcConfigurer {@Value("${app.cors.allowed-origin:http://localhost:5173}") private String origem;@Override public void addCorsMappings(CorsRegistry registry){registry.addMapping("/api/**").allowedOrigins(origem).allowedMethods("GET","POST","PUT","PATCH","DELETE","OPTIONS").allowedHeaders("*");}}
