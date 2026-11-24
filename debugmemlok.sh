#!/bin/zsh

echo "Building..."

./androidbuild.sh

echo "build 1"

./androidbuild.sh

echo 'build 2'

cordova build android

cordova build android


# ~/dev3/memlok/platforms/android/app/build/outputs/apk/debug 
                                  
cd  platforms/android/app/build/outputs/apk/debug


adb install -r app-debug.apk


echo "Done."
