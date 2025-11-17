package com.learnify.config;

import com.learnify.model.*;
import com.learnify.repository.*;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class LearnContentSeeder {

    private final DomainRepository domainRepo;
    private final ModuleRepository moduleRepo;
    private final SubtopicRepository subtopicRepo;
    private final PracticeQuestionRepository practiceRepo;
    private final CodingQuestionRepository codingRepo;

    public LearnContentSeeder(
            DomainRepository domainRepo,
            ModuleRepository moduleRepo,
            SubtopicRepository subtopicRepo,
            PracticeQuestionRepository practiceRepo,
            CodingQuestionRepository codingRepo
    ) {
        this.domainRepo = domainRepo;
        this.moduleRepo = moduleRepo;
        this.subtopicRepo = subtopicRepo;
        this.practiceRepo = practiceRepo;
        this.codingRepo = codingRepo;
    }

    @PostConstruct
    public void seed() {
        try {
            // 🔥 If modules already exist → NO SEEDING
            if (moduleRepo.count() > 0) {
                System.out.println("Seeder: modules already exist → skipping seeding.");
                return;
            }

            System.out.println("Seeder: Seeding initial content...");

            // ---- DOMAINS ----
            Domain web = domainRepo.save(new Domain(
                    "Web Development",
                    "Frontend + Backend fundamentals (HTML, CSS, JS, React, Spring Boot)",
                    null
            ));

            Domain dsa = domainRepo.save(new Domain(
                    "Data Structures & Algorithms",
                    "Arrays, LinkedList, Trees, Graphs, Greedy, DP",
                    null
            ));

            Domain cloud = domainRepo.save(new Domain(
                    "Cloud & DevOps",
                    "Docker, Kubernetes, CI/CD, AWS basics",
                    null
            ));

            // ---- MODULES → WEB ----
            ModuleEntity webBasics = moduleRepo.save(
                    new ModuleEntity("Frontend Basics", "HTML, CSS, JS fundamentals", 1, web)
            );

            ModuleEntity reactBasics = moduleRepo.save(
                    new ModuleEntity("React Basics", "Components, hooks, routing", 2, web)
            );

            // ---- SUBTOPICS → WEB BASICS ----
            Subtopic html = subtopicRepo.save(
                    new Subtopic(web, webBasics,
                            "HTML Basics", "Elements, structure, semantic tags", null, 1)
            );

            Subtopic css = subtopicRepo.save(
                    new Subtopic(web, webBasics,
                            "CSS Basics", "Selectors, box model, flexbox, grid", null, 2)
            );

            Subtopic js = subtopicRepo.save(
                    new Subtopic(web, webBasics,
                            "JavaScript Basics", "Variables, functions, DOM", null, 3)
            );

            // ---- PRACTICE QUESTIONS ----
            practiceRepo.save(new PracticeQuestion(
                    js,
                    "What is the result of 2 + '2'?",
                    "22", "4", "NaN", "Error",
                    "22"
            ));

            // ---- DSA ----
            ModuleEntity arr = moduleRepo.save(
                    new ModuleEntity("Arrays", "Array problems", 1, dsa)
            );

            Subtopic arrIntro = subtopicRepo.save(
                    new Subtopic(dsa, arr, "Arrays Basics", "Indexing, traversal", null, 1)
            );

            codingRepo.save(new CodingQuestion(
                    arrIntro,
                    "Two Sum",
                    "Return indices of numbers that add to target",
                    "easy",
                    "[{\"input\":\"[2,7,11,15],9\",\"output\":\"[0,1]\"}]",
                    null
            ));

            // ---- CLOUD ----
            ModuleEntity docker = moduleRepo.save(
                    new ModuleEntity("Docker Basics", "Images & containers", 1, cloud)
            );

            subtopicRepo.save(
                    new Subtopic(cloud, docker, "Docker Intro", "What are containers?", null, 1)
            );

            System.out.println("Seeder: Completed successfully.");

        } catch (Exception ex) {
            System.err.println("Seeder Error: " + ex.getMessage());
            ex.printStackTrace();
        }
    }
}
