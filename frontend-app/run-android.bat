@echo off
echo ===================================================================
echo React Native Android Run Script (with Java 17)
echo ===================================================================
echo.

REM Set Java 17 and Android SDK tools
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot
set ANDROID_HOME=C:\Android\Sdk
set PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%ANDROID_HOME%\tools;%ANDROID_HOME%\tools\bin;%PATH%

echo Java version:
java -version
echo.

echo ===================================================================
echo Starting Metro bundler and running app on Android...
echo ===================================================================
echo.
echo Make sure you have:
echo   - Android device connected via USB with USB debugging enabled
echo   OR
echo   - Android emulator running
echo.

REM Run React Native
npx react-native run-android

pause

