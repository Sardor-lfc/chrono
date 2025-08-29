# ---------- Build Stage ----------
    FROM eclipse-temurin:17-jdk-alpine AS build

    # Set working directory inside container
    WORKDIR /app
    
    # Copy Maven wrapper and config files first (for better layer caching)
    COPY .mvn/ .mvn
    COPY mvnw pom.xml ./
    
    # Make Maven wrapper executable
    RUN chmod +x mvnw
    
    # Download dependencies (helps with caching)
    RUN ./mvnw dependency:go-offline
    
    # Copy source code
    COPY src ./src
    
    # Build the project without tests
    RUN ./mvnw clean package -DskipTests
    
    # ---------- Run Stage ----------
    FROM eclipse-temurin:17-jdk-alpine
    
    # Set working directory
    WORKDIR /app
    
    # Copy only the built jar from the build stage
    COPY --from=build /app/target/*.jar app.jar
    
    # Expose application port
    EXPOSE 8080
    
    # Set environment variables (these will be overridden by Render dashboard)
    ENV SERVER_PORT=8080
    
    # Run the Spring Boot application
    ENTRYPOINT ["java", "-jar", "app.jar"]
    