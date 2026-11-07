package com.example.backend;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentMethodService {

    private final PaymentMethodRepository repo;

    public PaymentMethodService(PaymentMethodRepository repo) {
        this.repo = repo;
    }

    public List<PaymentMethod> listFor(String userId) {
        return repo.findByUserIdOrderByIsPrimaryDescCreatedAtAsc(userId);
    }

    public Optional<PaymentMethod> findOwned(Long id, String userId) {
        return repo.findById(id).filter(pm -> userId.equals(pm.getUserId()));
    }

    public PaymentMethod create(PaymentMethodDTO dto, String userId) {
        dto.setUserId(userId);
        if (repo.countByUserIdAndIsActiveTrue(userId) == 0) {
            dto.setIsPrimary(true);
        }
        return repo.save(dto.toEntity());
    }

    public Optional<PaymentMethod> update(Long id, PaymentMethodDTO dto, String userId) {
        return findOwned(id, userId)
            .filter(PaymentMethod::getIsActive)
            .map(method -> {
                if (dto.getCardType() != null) method.setCardType(dto.getCardType());
                if (dto.getCardBrand() != null) method.setCardBrand(dto.getCardBrand());
                if (dto.getLastFour() != null) method.setLastFour(dto.getLastFour());
                if (dto.getExpiryMonth() != null) method.setExpiryMonth(dto.getExpiryMonth());
                if (dto.getExpiryYear() != null) method.setExpiryYear(dto.getExpiryYear());
                if (dto.getCardholderName() != null) method.setCardholderName(dto.getCardholderName());
                if (dto.getIsPrimary() != null) method.setIsPrimary(dto.getIsPrimary());
                return repo.save(method);
            });
    }

    public boolean delete(Long id, String userId) {
        Optional<PaymentMethod> existing = findOwned(id, userId);
        existing.ifPresent(repo::delete);
        return existing.isPresent();
    }

    public Optional<PaymentMethod> makePrimary(Long id, String userId) {
        return findOwned(id, userId).map(method -> {
            for (PaymentMethod pm : listFor(userId)) {
                pm.setIsPrimary(false);
                repo.save(pm);
            }
            method.setIsPrimary(true);
            return repo.save(method);
        });
    }

    public long count(String userId) {
        return repo.countByUserId(userId);
    }

    public boolean hasPrimary(String userId) {
        return repo.findByUserIdAndIsPrimaryTrue(userId).isPresent();
    }
}
