package com.example.hospital_web.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.hospital_web.model.Patient;
@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
}
