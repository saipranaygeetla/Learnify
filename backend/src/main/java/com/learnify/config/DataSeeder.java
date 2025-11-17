/*package com.learnify.config;

import com.learnify.model.Domain;
import com.learnify.repository.DomainRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder {

    private final DomainRepository repo;

    public DataSeeder(DomainRepository repo) {
        this.repo = repo;
    }

    @PostConstruct
    public void seed() {
        try {
            if (repo.count() == 0) {
                repo.save(new Domain("Web Development", "HTML, CSS, JavaScript fundamentals", null));
                repo.save(new Domain("Programming", "C++, Java, Python basics to advanced", null));
                repo.save(new Domain("Data Analytics", "SQL, Excel, Power BI, ML basics", null));
                repo.save(new Domain("Cloud & DevOps", "Linux, AWS, Docker, Kubernetes", null));
                System.out.println("DataSeeder: basic domains seeded.");
            } else {
                System.out.println("DataSeeder: domains present — skipping.");
            }
        } catch (Exception ex) {
            System.err.println("DataSeeder: failed to seed domains: " + ex.getMessage());
            ex.printStackTrace();
        }
    }
}*/
