
package com.newsapp.backend.config;

import com.newsapp.backend.model.Category;
import com.newsapp.backend.repository.CategoryRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(CategoryRepository repo) {

        return args -> {

            if (repo.count() > 0) return;

            List.of(
                    "U.S.",
                    "Politics",
                    "World",
                    "Business",
                    "Tech",
                    "Sports",
                    "Entertainment",
                    "Health"
            ).forEach(name -> {

                Category c = new Category();

                c.setName(name);

                c.setSlug(
                        name.toLowerCase()
                                .replaceAll("[^a-z0-9]+", "-")
                                .replaceAll("(^-|-$)", "")
                );

                repo.save(c);
            });
        };
    }
}
