package mk.ukim.finki.emc;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class EmcApplication {
    public static void main(String[] args) {
        SpringApplication.run(EmcApplication.class, args);
    }
}
