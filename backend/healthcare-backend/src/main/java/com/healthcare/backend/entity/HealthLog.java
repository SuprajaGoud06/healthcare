package com.healthcare.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "health_log")
public class HealthLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long patientId;
    private String bloodPressure;
    private Integer sugarLevel;
    private Integer heartRate;

    private LocalDate date = LocalDate.now();

    // GETTERS
    public Long getId() { return id; }
    public Long getPatientId() { return patientId; }
    public String getBloodPressure() { return bloodPressure; }
    public Integer getSugarLevel() { return sugarLevel; }
    public Integer getHeartRate() { return heartRate; }
    public LocalDate getDate() { return date; }

    // SETTERS
    public void setId(Long id) { this.id = id; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }
    public void setBloodPressure(String bloodPressure) { this.bloodPressure = bloodPressure; }
    public void setSugarLevel(Integer sugarLevel) { this.sugarLevel = sugarLevel; }
    public void setHeartRate(Integer heartRate) { this.heartRate = heartRate; }
    public void setDate(LocalDate date) { this.date = date; }
}
