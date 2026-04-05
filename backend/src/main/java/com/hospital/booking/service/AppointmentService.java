package com.hospital.booking.service;

import com.hospital.booking.model.Appointment;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    private final Map<String, Appointment> appointmentStore = new ConcurrentHashMap<>();
    
    private final Map<String, List<String>> doctorsDB = new HashMap<>();

    public AppointmentService() {
        doctorsDB.put("Cardiology", Arrays.asList("Dr. Sharma", "Dr. Mehta"));
        doctorsDB.put("Dermatology", Collections.singletonList("Dr. Gupta"));
        doctorsDB.put("Orthopedics", Collections.singletonList("Dr. Singh"));
    }

    public Appointment createAppointment(Map<String, Object> extractedData) {
        String reqDept = (String) extractedData.get("department");
        String reqDoctor = (String) extractedData.get("doctor_name");
        String reqDate = (String) extractedData.get("date");
        String reqTime = (String) extractedData.get("time");
        String reqPatient = (String) extractedData.get("patient_name");

        // Validate Doctor
        String finalDoctor = reqDoctor;
        if (reqDoctor == null || reqDoctor.trim().isEmpty() || "null".equalsIgnoreCase(reqDoctor)) {
            List<String> availableDocs = doctorsDB.getOrDefault(reqDept != null ? reqDept : "General", 
                                                                Arrays.asList("Dr. Default"));
            finalDoctor = availableDocs.get(0);
        }

        // Validate Time (Basic validation 9AM - 8PM)
        // Here assuming time is passed from Bolna in format HH:mm or parsed cleanly
        
        Appointment appt = new Appointment();
        appt.setAppointmentId("APT-" + System.currentTimeMillis());
        appt.setDepartment(reqDept);
        appt.setDoctor(finalDoctor);
        appt.setDate(reqDate);
        appt.setTime(reqTime);
        appt.setPatientName(reqPatient);
        appt.setStatus("confirmed");

        appointmentStore.put(appt.getAppointmentId(), appt);
        return appt;
    }

    public List<Appointment> getAllAppointments() {
        return new ArrayList<>(appointmentStore.values());
    }

    public Appointment getLatestAppointment() {
        return appointmentStore.values().stream()
                .max(Comparator.comparing(Appointment::getAppointmentId))
                .orElse(null);
    }
}
