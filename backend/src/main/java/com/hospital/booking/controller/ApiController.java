package com.hospital.booking.controller;

import com.hospital.booking.model.Appointment;
import com.hospital.booking.model.CallRequest;
import com.hospital.booking.service.AppointmentService;
import com.hospital.booking.service.BolnaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {

    @Autowired
    private BolnaService bolnaService;

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/start-call")
    public ResponseEntity<?> startCall(@RequestBody CallRequest request) {
        Map<String, Object> result = bolnaService.initiateCall(request.getPhone());
        return ResponseEntity.ok(result);
    }

    @PostMapping("/webhook/bolna")
    public ResponseEntity<?> handleWebhook(@RequestBody Map<String, Object> payload) {
        // Typically Bolna sends extracted data in nested structures based on your prompt config.
        // Assuming data is merged or top-level for this demo:
        System.out.println("Received Bolna Webhook: " + payload);
        
        try {
            // Depending on payload structure, this might need parsing
            // Assuming Bolna extracts structured fields cleanly at the top map or under 'extracted_data'
            Map<String, Object> extractedData = payload; 
            if (payload.containsKey("extracted_data")) {
                extractedData = (Map<String, Object>) payload.get("extracted_data");
            }
            
            Appointment appt = appointmentService.createAppointment(extractedData);
            return ResponseEntity.ok(appt);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error processing webhook");
        }
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<Appointment>> getAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @GetMapping("/appointments/latest")
    public ResponseEntity<Appointment> getLatestAppointment() {
        Appointment latest = appointmentService.getLatestAppointment();
        if (latest == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(latest);
    }
}
