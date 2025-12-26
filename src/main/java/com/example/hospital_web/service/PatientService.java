package com.example.hospital_web.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.hospital_web.model.Patient;
import com.example.hospital_web.repository.PatientRepository;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public Patient savePatient(Patient patient) {
        return patientRepository.save(patient);
    }

    public List<Patient> findAllPatients() {
        return patientRepository.findAll();
    }

    public Patient updatePatient(Long id, Patient patientDetails) {
        if (patientDetails == null) {
            throw new IllegalArgumentException("Patient details cannot be null");
        }
        return patientRepository.findById(id).map(patient -> {
            patient.setName(patientDetails.getName());
            patient.setReason(patientDetails.getReason());
            patient.setPhone(patientDetails.getPhone());
            patient.setAge(patientDetails.getAge());
            return patientRepository.save(patient);
        }).orElseThrow(() -> new RuntimeException("Patient not found with id " + id));
    }

    public void deletePatientById(Long id) {
        if (!patientRepository.existsById(id)) {
            throw new RuntimeException("Patient not found with id " + id);
        }
        patientRepository.deleteById(id);
    }

    public boolean existsById(Long id) {
        return patientRepository.existsById(id);
    }
}