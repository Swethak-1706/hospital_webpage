package com.example.hospital_web.controller;

import org.springframework.stereotype.Component;

// Disabled controller: serving HTML is disabled to avoid interfering with the React frontend.
// To re-enable server-side pages, revert this file to use @Controller and restore mappings.

@Component
public class WebController {

    // Controller methods are disabled to avoid serving HTML while the React/Vite frontend is used.
    // To re-enable, restore @Controller and uncomment the methods below.
    /*
    // Landing page
    @GetMapping("/")
    public String home() {
        return "home";
    }

    // Dashboard view
    @GetMapping("/dashboard")
    public String index() {
        return "index";
    }

    // This is ONLY for after a successful add
    @GetMapping("/success")
    public String success() {
        return "success";
    }
    */
}