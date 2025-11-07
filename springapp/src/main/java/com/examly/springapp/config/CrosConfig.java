package com.examly.springapp.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CrosConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {

            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("https://8081-dcefbfacaeeaaceabbaadabccfcadfcffafabbddccf.premiumproject.examly.io",
                                        "https://8081-fabefadddbacabaadabccfcadfcffafabbddccf.premiumproject.examly.io",
                                        "https://8081-debaabafadcbaadabccfcadfcffafabbddccf.premiumproject.examly.io",
                                        "https://8081-fbcbdbdabebaadabccfcadfcffafabbddccf.premiumproject.examly.io"
                        )
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true)
                        .maxAge(3600);
            }
        };
    }
}
