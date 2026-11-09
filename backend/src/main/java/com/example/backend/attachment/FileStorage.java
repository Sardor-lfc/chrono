package com.example.backend.attachment;

import java.io.InputStream;

public interface FileStorage {

    void upload(String key, InputStream content, long size, String contentType);

    byte[] download(String key);

    void delete(String key);

    String presignedDownloadUrl(String key, String originalFilename);
}
