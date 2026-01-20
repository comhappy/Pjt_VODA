# Use a Java 17 JDK base image
FROM eclipse-temurin:17-jdk-jammy

# Set the working directory
WORKDIR /app

# Copy the entire project into the container
COPY . .

# Grant execute permission to gradlew
RUN chmod +x ./gradlew

# Build the application using the Gradle wrapper
RUN ./gradlew bootJar

RUN cp build/libs/*.jar app.jar
# Expose the application port
EXPOSE 8080

# Set the entry point to run the application
ENTRYPOINT ["java", "-jar", "app.jar"]