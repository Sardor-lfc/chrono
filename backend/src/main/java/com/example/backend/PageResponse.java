package com.example.backend;

import org.springframework.data.domain.Page;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

public final class PageResponse {

    private PageResponse() {}

    public static <T, R> Map<String, Object> of(Page<T> page, Function<T, R> mapper) {
        Map<String, Object> response = new HashMap<>();
        response.put("content", page.getContent().stream().map(mapper).collect(Collectors.toList()));
        response.put("currentPage", page.getNumber());
        response.put("totalItems", page.getTotalElements());
        response.put("totalPages", page.getTotalPages());
        return response;
    }
}
