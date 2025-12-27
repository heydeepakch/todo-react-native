@echo off
echo ===================================================================
echo React Native Android Build Script (with Java 17)
echo ===================================================================
echo.

REM Set Java 17
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot
set PATH=%JAVA_HOME%\bin;%PATH%

echo Java version:
java -version
echo.

echo ===================================================================
echo Building Android app...
echo ===================================================================
cd android

REM Clean .gradle folder if exists
if exist .gradle (
    echo Removing .gradle folder...
    rmdir /s /q .gradle
)

echo.
echo Running Gradle clean and build...
call gradlew.bat clean --init-script init.gradle.kts --no-daemon

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ===================================================================
    echo BUILD SUCCESSFUL!
    echo ===================================================================
    echo.
    echo To run on Android:
    echo   1. Connect your Android device or start an emulator
    echo   2. Run: npx react-native run-android
    echo.
) else (
    echo.
    echo ===================================================================
    echo BUILD FAILED! Check the errors above.
    echo ===================================================================
)

pause


