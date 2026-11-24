#!/bin/zsh

echo "Building..."
buildincrement.sh

./androidbuild.sh

echo "build 1"

./androidbuild.sh

echo 'build 2'

cordova build android --release -- --packageType=bundle
 
cordova build android --release -- --packageType=bundle

cordova build android --release --buildConfig=build.json

cd  /Users/delmarhager/dev3/memlok/platforms/android/app/build/outputs/bundle/release/

open .


echo "Done."
