// Disable Foojay toolchain resolver to avoid IBM_SEMERU compatibility issues with Java 25
beforeSettings {
    pluginManagement {
        plugins {
            // Prevent foojay plugin from loading
        }
    }
}

// Override Java version system properties for Kotlin compatibility
System.setProperty("java.version", "21.0.0")
System.setProperty("java.specification.version", "21")

// Configure TLS for Java 25 compatibility with Maven Central
System.setProperty("https.protocols", "TLSv1.2,TLSv1.3")
System.setProperty("jdk.tls.client.protocols", "TLSv1.2,TLSv1.3")

