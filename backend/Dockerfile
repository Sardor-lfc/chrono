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

# Run the app
CMD java -jar target/backend-*.jar
