#bash
rm -rf platforms/android
rm -rf plugins
version=$(grep 'com.agilebuilders.memlok' config.xml | cut -d '"' -f 6)
echo $version
myDate=$(date)
echo $myDate
cp www/config-template-test.js config1.js
sed "s/VERSION/$version/g" config1.js | sed "s/DATE/$myDate/g" > ./www/config.js
cat www/config.js
cordova platform add android@11
cordova plugin add cordova-plugin-file
cordova plugin add cordova-plugin-camera
cordova plugin add cordova-plugin-tts-advanced
cordova plugin add cordova-plugin-x-socialsharing-android12
cordova plugin add cordova-plugin-local-notification-12
#cordova plugin add cordova-plugin-rawzor-local-notification
cp local.properties platforms/android/.
