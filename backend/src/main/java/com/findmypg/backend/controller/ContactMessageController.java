package com.findmypg.backend.controller;

import com.findmypg.backend.model.ContactMessage;
import com.findmypg.backend.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactMessageController {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @GetMapping
    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAll();
    }

    @PostMapping
    public ContactMessage createMessage(@RequestBody ContactMessage message) {
        message.setMessageReference("MSG-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        if (message.getStatus() == null) {
            message.setStatus("Unread");
        }
        return contactMessageRepository.save(message);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ContactMessage> updateMessageStatus(@PathVariable Long id, @RequestParam String status) {
        return contactMessageRepository.findById(id).map(msg -> {
            msg.setStatus(status);
            return ResponseEntity.ok(contactMessageRepository.save(msg));
        }).orElse(ResponseEntity.notFound().build());
    }
}
