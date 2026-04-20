package mk.ukim.finki.emc.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Accommodation Rental API")
                        .description("EMC Lab 1 - API for managing rental accommodations (сместувања)")
                        .version("1.0.0"));
    }
}
