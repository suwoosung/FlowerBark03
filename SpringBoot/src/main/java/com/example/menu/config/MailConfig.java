package com.example.menu.config;

import java.util.Properties;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;

@Configuration
public class MailConfig {

    @Value("${spring.mail.gmail.host}")
    private String gmailHost;
    @Value("${spring.mail.gmail.port}")
    private int gmailPort;
    @Value("${spring.mail.gmail.username}")
    private String gmailUsername;
    @Value("${spring.mail.gmail.password}")
    private String gmailPassword;

    @Value("${spring.mail.naver.host}")
    private String naverHost;
    @Value("${spring.mail.naver.port}")
    private int naverPort;
    @Value("${spring.mail.naver.username}")
    private String naverUsername;
    @Value("${spring.mail.naver.password}")
    private String naverPassword;

    @Bean(name = "gmailMailSender")
    public JavaMailSender gmailMailSender() {
        JavaMailSenderImpl sender = new JavaMailSenderImpl();
        sender.setHost(gmailHost);
        sender.setPort(gmailPort);
        sender.setUsername(gmailUsername);
        sender.setPassword(gmailPassword);

        Properties props = sender.getJavaMailProperties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");

        return sender;
    }

    @Bean(name = "naverMailSender")
    public JavaMailSender naverMailSender() {
        JavaMailSenderImpl sender = new JavaMailSenderImpl();
        sender.setHost(naverHost);
        sender.setPort(naverPort);
        sender.setUsername(naverUsername);
        sender.setPassword(naverPassword);

        Properties props = sender.getJavaMailProperties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.ssl.enable", "true");
        props.put("mail.smtp.ssl.trust", "smtp.naver.com");

        return sender;
    }
}