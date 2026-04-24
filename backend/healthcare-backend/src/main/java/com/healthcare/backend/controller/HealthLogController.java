package com.healthcare.backend.controller;

import com.healthcare.backend.entity.HealthLog;
import com.healthcare.backend.service.HealthLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/logs")
public class HealthLogController {
    @Autowired
    private HealthLogService healthLogService;

    @PostMapping
    public ResponseEntity<HealthLog> addHealthLog(@RequestBody HealthLog log) {
        HealthLog saved = healthLogService.saveHealthLog(log);
        return ResponseEntity.status(201).body(saved);
    }

    @GetMapping("/{patientId}")
    public ResponseEntity<List<HealthLog>> getLogsByPatient(@PathVariable Long patientId) {
        List<HealthLog> logs = healthLogService.getLogsByPatientId(patientId);
        return ResponseEntity.ok(logs);
    }
}
