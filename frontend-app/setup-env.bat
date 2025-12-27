@echo off
echo ===================================================================
echo Setting up Environment Variables for React Native Development
echo ===================================================================
echo.
echo This will set JAVA_HOME and ANDROID_HOME environment variables.
echo.
pause

REM Set JAVA_HOME
setx JAVA_HOME "C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot"
echo JAVA_HOME set to: C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot

REM Set ANDROID_HOME
setx ANDROID_HOME "C:\Android\Sdk"
echo ANDROID_HOME set to: C:\Android\Sdk

REM Add to PATH
setx PATH "%PATH%;%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%ANDROID_HOME%\tools;%ANDROID_HOME%\tools\bin"
echo.
echo ===================================================================
echo Environment variables set successfully!
echo ===================================================================
echo.
echo IMPORTANT: You need to RESTART your terminal/IDE for changes to take effect.
echo After restarting, you can run: npx react-native run-android
echo.
pause



