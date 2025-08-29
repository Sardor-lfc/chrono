# Use an official Java runtime as a parent image
FROM eclipse-temurin:17-jdk-alpine

# Set working directory
WORKDIR /app

# Copy Maven wrapper and project files
COPY .mvn/ .mvn
COPY mvnw pom.xml ./
COPY src ./src

# Make mvnw executable
RUN chmod +x ./mvnw

# Build the project
RUN ./mvnw clean package -DskipTests

# Expose port
EXPOSE 8080

# Set environment variables with defaults (will be overridden by Render)
ENV SERVER_PORT=8080
ENV DDL_AUTO=update
ENV HIBERNATE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
ENV JWT_EXPIRATION=86400000

# Run the app
CMD java -jar target/backend-*.jar
