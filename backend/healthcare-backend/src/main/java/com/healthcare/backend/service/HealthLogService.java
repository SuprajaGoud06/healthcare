package com.healthcare.backend.service;

import com.healthcare.backend.entity.HealthLog;
import com.healthcare.backend.repository.HealthLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HealthLogService {
    @Autowired
    private HealthLogRepository healthLogRepository;

    public HealthLog saveHealthLog(HealthLog log) {
        return healthLogRepository.save(log);
    }

    public List<HealthLog> getLogsByPatientId(Long patientId) {
        return healthLogRepository.findByPatientId(patientId);
    }
}
