package com.example.backend.attachment;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ContentDisposition;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.presigner.S3Presigner;
import software.amazon.awssdk.services.s3.presigner.model.GetObjectPresignRequest;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

@Service
public class S3StorageService implements FileStorage {

    private final S3Client s3;
    private final S3Presigner presigner;
    private final String bucket;
    private final int urlExpiryMinutes;

    public S3StorageService(
            S3Client s3,
            S3Presigner presigner,
            @Value("${aws.s3.bucket:}") String bucket,
            @Value("${aws.s3.url-expiry-minutes:5}") int urlExpiryMinutes) {
        this.s3 = s3;
        this.presigner = presigner;
        this.bucket = bucket;
        this.urlExpiryMinutes = urlExpiryMinutes;
    }

    @Override
    public void upload(String key, InputStream content, long size, String contentType) {
        PutObjectRequest request = PutObjectRequest.builder()
            .bucket(bucket)
            .key(key)
            .contentType(contentType)
            .build();
        try {
            s3.putObject(request, RequestBody.fromInputStream(content, size));
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload file to S3", e);
        }
    }

    @Override
    public byte[] download(String key) {
        GetObjectRequest request = GetObjectRequest.builder()
            .bucket(bucket)
            .key(key)
            .build();
        try {
            return s3.getObjectAsBytes(request).asByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Failed to read file from S3: " + key, e);
        }
    }

    @Override
    public void delete(String key) {
        DeleteObjectRequest request = DeleteObjectRequest.builder()
            .bucket(bucket)
            .key(key)
            .build();
        s3.deleteObject(request);
    }

    // Signed link so the browser pulls straight from S3, bucket stays private
    @Override
    public String presignedDownloadUrl(String key, String originalFilename) {
        // encode it, a quote in the filename would let extra directives through
        String name = originalFilename != null ? originalFilename : "file";
        String disposition = ContentDisposition.attachment()
            .filename(name, StandardCharsets.UTF_8)
            .build()
            .toString();

        GetObjectRequest getRequest = GetObjectRequest.builder()
            .bucket(bucket)
            .key(key)
            .responseContentDisposition(disposition)
            .build();

        GetObjectPresignRequest presignRequest = GetObjectPresignRequest.builder()
            .signatureDuration(Duration.ofMinutes(urlExpiryMinutes))
            .getObjectRequest(getRequest)
            .build();

        return presigner.presignGetObject(presignRequest).url().toString();
    }
}
