/**
 * Created by delmarhager on 4/25/16.
 */

function androidNotificationMessage() {
    var message = "You must:\t\n" +
        "Go to Settings > Apps > MemLok > Alarms & Reminders\n" +
        "Make sure “Allow setting alarms and reminders” is toggled ON";
    var title = "Android Alarms";
    BootstrapDialog.show({
        title: title,
        message: message,
        draggable: true,
        buttons: [{
            label: 'CLOSE',
            cssClass: 'ui-btn-dialog-small btn-outline-memlok',
            action: function (dialogItself) {
                dialogItself.close();
            }
        }]
    })
}

function toggleRotationOnOff(event) {
    var rotationValue = true;
    event.preventDefault();
    if ($('#useRotateConfig').val() === 'ON') {
        $('#useRotateConfig').val('OFF');
    } else if ($('#useRotate').val() === 'OFF') {
        $('#useRotateConfig').val('ON');
    } else {
        $('#useRotateConfig').val('ON');
    }

    if ($('#useRotateConfig').val() === 'OFF') {
        rotationValue = false;
    }
    app.showSeldom = false;  //make sure we turn seldom view off it it is on
    app.userPreferences.rotation = rotationValue;
    //   removeTodayDate();
    //   createTodayRotations();
    //   firstVerse();
    writeUserProfile();
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);

}

/*function toggleBibleVersion(event) {
	event.preventDefault();
	var bibleVersion = 0;
	var bibleText = '';
	var currentVersion =  $('#bibleVersionConfig').val();
	bibleVersion = mlConstants.versions.indexOf(currentVersion);
	bibleVersion++;
	if (bibleVersion > mlConstants.versions.length - 1) {
		bibleVersion = 1;
	}
	bibleText = mlConstants.versions[bibleVersion];
	$('#bibleVersionConfig').val(bibleText);
	app.userPreferences.version = bibleVersion;
	writeUserProfile();
	memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);
}*/

function toggleBibleVersion(event) {
    event.preventDefault();
    var bibleVersion = 0;
    var bibleText = '';
    var currentVersion = $('#bibleVersionConfig').val();
    bibleVersion = mlConstants.versions.indexOf(currentVersion);
    bibleVersion++;
    if (bibleVersion > mlConstants.versions.length - 1) {
        bibleVersion = 1;
    }
    bibleText = mlConstants.versions[bibleVersion];
    app.versionText = bibleText;
    $('#bibleVersionConfig').val(bibleText);
    $('#versionConfig').val('SELECT');
    app.userPreferences.version = bibleVersion;
    writeUserProfile();
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);
}

function createTimepicker() {
    $('#timePicker').timepicker({
        'className': 'userFontSize',
        'scrollDefault': 'now',
        'disableTextInput': true,
        'disableTouchKeyboard': true,
        'stopScrollPropagation': true,
        'step': 5
    });
}

function setupGoConfig() {
    mlShowPage('config');
    var manSaysShow,
        topicReviewShow,
        setValue = 0,
        bibleVersion = 1,
        prompt,
        rotation,
        picture,
        speakRate;

    if (app.os !== 'android') {
        $('#androidNotification').hide();
    }
    if (app.intro === false && licensed()) {

        bibleVersion = app.userPreferences.version;
        if (!bibleVersion) {
            app.userPreferences.version = 1;
        }
        if (typeof bibleVersion === 'string') {
            bibleVersion = parseInt(bibleVersion);
        }
        if (bibleVersion <= 0 || bibleVersion >= mlConstants.versions.length) {
            bibleVersion = 1;
        }

    } else {
        bibleVersion = 1;
    }

    if (app.license && (app.license.expired === 'true' || app.license.expired === true)) {
        bibleVersion = 1;
    }

    bibleVersion = mlConstants.versions[bibleVersion];
    $('#bibleVersionConfig').val(bibleVersion);
    $('#versionConfig').val('SELECT');

    if (app.online === true) {
        setValue = true;
    } else {
        setValue = false;
    }

    setConnectionValue(setValue);


    rotation = getPref('rotation');

    if (rotation === 'true' || rotation === true) {
        rotation = 'ON';
    } else {
        rotation = 'OFF';
    }

    $('#useRotateConfig').val(rotation);


    //app.verseTextSlider.setValue(app.userPreferences.)
    var reviewDaysCount = (getPref('numberOfReviewDays') || mlConstants.numberOfReviewDays);

    $("#numberOfReviewDaysText").html(reviewDaysCount);

    var occasionalDaysCount = (getPref('occasionalDays') || mlConstants.numOccasionalDays);

    $("#daysBetweenOccasionalText").html(occasionalDaysCount);

    var occasionalCardCount = (getPref('occasionalCards') || mlConstants.occasionalCards);

    $("#numberOccasionalCardsText").html(occasionalCardCount);

    var seldomCardCount = (getPref('seldomCards') || mlConstants.seldomCards);

    $("#numberSeldomCardsText").html(seldomCardCount);

    var count = (getPref('maximumCardsPD') || getPref('maximumCardsPerDay') || mlConstants.maximumCardsPD);

    $("#maximumCardsPDText").html(count);

    var dailyCardsCount = (getPref('dailyCardsPD') || mlConstants.dailyCardsPD);

    $("#numberOfDailyCardsText").html(dailyCardsCount);

    //$('input:radio[name=server-rotation-pref]')[setValue].checked = true;

    numberOfReviewDaysHtml();
    numberOfDailyCardsHtml();
    daysBetweenOccasionalHtml();
    numberOfOccasionalCardHtml()
    numberOfOccasionalHtml();
    numberOfSeldomHtml();
    maximumCardsHtml(parseInt(dailyCardsCount));

    //$(".jsElServerRotation input[type='radio']").checkboxradio().checkboxradio("refresh");

    // $('input:radio[name=newsletter-pref]')[setValue].checked = true;
    //
    //
    // $(".jsElnewsletter input[type='radio']").checkboxradio().checkboxradio("refresh");

    try {
        cordova.plugins.notification.local.hasPermission(function (granted) {
            //           granted = true;
            if (granted) {
                $('#notifictionSet').hide();
                $('#reminderId').show();
                createTimepicker();
            } else {
                $('#reminderId').hide();
                $('#notifictionSet').hide();
            }
        });
    } catch (e) {
        $('#reminderId').hide();
        $('#notifictionSet').hide();

    }

    speakRate = getPref('speakRate');
    if (!speakRate) {
        speakRate = 'normal'
    }
    speakRateHtml(speakRate);
}

var dropDownStyle = 'style="height: 28px; width: 100px; display: flex; color: black; font-size: 24px;align-items: center;justify-content:center;"';

function callSystemDialogForLocalNotification() {


    cordova.plugins.notification.local.requestPermission(function (granted) {
        //           granted = true;
        if (granted) {
            $('#notifictionSet').hide();
            $('#reminderId').show();
            createTimepicker();
            getMemorizeTime();
        } else {
            $('#reminderId').hide();
            $('#notificationConfig').val('Go');
            $('#notifictionSet').show();
        }
    });


}

function numberOfDailyCardsHtml() {
    var maximumCardsPD = (getPref('maximumCardsPD') || mlConstants.maximumCardsPD);

    var daysHTML = '';
    var pos = 0;
    while (pos < maximumCardsPD) {
        pos++;
        daysHTML += '<li onclick="renderNumDailyCards(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#numberOfDailyCardsSelect').html(daysHTML);
}

function numberOfReviewDaysHtml() {

    var daysHTML = '';
    var pos = 0;
    while (pos < 50) {
        pos++;
        daysHTML += '<li onclick="renderReviewDays(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#numberOfReviewDaysSelect').html(daysHTML);
}

function speakRateHtml(speakRate) {
    $('#speakRateText').html(speakRate);
    var rates = ['slow', 'normal', 'fast', 'veryfast']
    var pos = 0;
    var speakRateHTML = '';
    while (pos < rates.length) {
        speakRateHTML += '<li onclick="chooseSpeakRate(event);"><a ' + dropDownStyle + '>' + rates[pos] + '</a></li>';
        pos++;
    }

    $('#speakRateSelect').html(speakRateHTML);
}

function daysBetweenOccasionalHtml() {

    var daysHTML = '';
    var pos = 0;
    while (pos < 10) {
        pos++;
        daysHTML += '<li onclick="renderOccasionalDays(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#daysBetweenOccasionalSelect').html(daysHTML);
}


function numberOfOccasionalCardHtml() {
    var maximumCardsPD = (getPref('maximumCardsPD') || mlConstants.maximumCardsPD);
    var dailyCardsPD = (getPref('dailyCardsPD') || mlConstants.dailyCardsPD);
    occasionalCardsMax = parseInt(maximumCardsPD) - parseInt(dailyCardsPD);
    var daysHTML = '';
    var pos = 0;
    while (pos < parseInt(occasionalCardsMax)) {
        pos++;
        daysHTML += '<li onclick="renderNumberOfOccasionalCards(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#numberOccasionalCardsSelect').html(daysHTML);
}


function numberOfOccasionalHtml() {
    var maximumCardsPD = (getPref('maximumCardsPD') || mlConstants.maximumCardsPD);
    var dailyCardsPD = (getPref('dailyCardsPD') || mlConstants.dailyCardsPD);
    occasionalCardsMax = parseInt(maximumCardsPD) - parseInt(dailyCardsPD) - 2;
    if (occasionalCardsMax < 0) {
        occasionalCardsMax = 2;
    }
    var daysHTML = '';
    var pos = 0;
    while (pos < occasionalCardsMax) {
        pos++;
        daysHTML += '<li onclick="renderNumberOfOccasionalCards(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#numberOfOccasionalSelect').html(daysHTML);
}

function numberOfSeldomHtml() {
    seldomCardsMax = app.userPreferences.verseBucket.seldom.length - 1;
    if (seldomCardsMax <= 0) {
        seldomCardsMax = mlConstants.seldomCards;
    }
    var daysHTML = '';
    var pos = 0;
    while (pos <= seldomCardsMax) {
        pos++;
        daysHTML += '<li onclick="renderNumberOfSeldomCards(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#numberSeldomCardsSelect').html(daysHTML);
}

function maximumCardsHtml(start) {
    var numberOfCards = '';
    var pos = parseInt(start);
    var posStart = pos;
    var posEnd = pos + 100;
    while (pos < posEnd) {
        pos++;
        numberOfCards += '<li onclick="renderMaximumCardsPD(event);"><a ' + dropDownStyle + '>' + pos + '</a></li>';

    }

    $('#maximumCardsPDSelect').html(numberOfCards);
    var count = (getPref('maximumCardsPD') || mlConstants.maximumCardsPD);
    if (parseInt(count) <= posStart) {

        $("#maximumCardsPDText").html(posStart + 1);
        setPref('maximumCardsPD', posStart + 1);
        setPref('maximumCardsPerDay', posStart + 1);
        removeTodayDate();
        createTodayRotations();
        //       memlokServer.syncToServer(app.userPreferences, syncFromServerCB);

    }


}


function getMemorizeTimeStored() {
    var memorizeTime = app.userPreferences.alarm || "7:00AM", timeTemp = 0, colonPlace, time;

    if (memorizeTime && memorizeTime !== 'OFF' && memorizeTime.length > 0) {
        setMemorizeTime(memorizeTime);
        time = memorizeTime;
        colonPlace = time.indexOf(':');
        if (time.indexOf('PM') > 0) {

            timeTemp = time.slice(0, colonPlace);
            timeTemp = parseInt(timeTemp) + 12;
            time = timeTemp.toString() + time.slice(colonPlace, colonPlace + 3)
        } else {
            time = time.slice(0, colonPlace + 3)
        }
//        createTimepicker();
        $('#timePicker').val(memorizeTime);

    } else {
        $('#timePicker').val("OFF");
        cordova.plugins.notification.local.cancelAll(function () {
        });
        cordova.plugins.notification.local.clearAll(function () {
        });

    }
}

function getMemorizeTime() {
    var time = $('#timePicker').val();//, timeTemp=0, colonPlace;
    /*    if (time !== 'OFF'){
            colonPlace = time.indexOf(':');
            if (time.indexOf('PM') > 0) {

                timeTemp = time.slice(0,colonPlace);
                timeTemp = parseInt(timeTemp) + 12;
                time = timeTemp.toString() + time.slice(colonPlace,colonPlace+3)
            }
            else {
                time = time.slice(0,colonPlace+3)
            }
        }
     */
    app.userPreferences.alarm = time;
    writeUserProfile();
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);
//    createTimepicker();
    setMemorizeTime(time);
}

function ids() {
    cordova.plugins.notification.local.getIds(function (ids) {
        console.log(ids);
    });
}

function setMemorizeTime(time) {
//	if (time && time.length > 0 && (app.os === 'ios' || app.os === 'android')) {
    if (time && time.length > 0 && time !== 'OFF') {
        var momentTime = moment(time, 'hh.mm.a');
        var hour = momentTime.hour();
        var minute = momentTime.minute();
        if (app.os === 'ios' || app.os === 'android') {
            cordova.plugins.notification.local.hasPermission(function (granted) {
                ids();
                if (granted) {
                    cordova.plugins.notification.local.cancelAll(
                        cordova.plugins.notification.local.clearAll(function () {
                                ids();
                                cordova.plugins.notification.local.schedule({
                                        id: 1,
                                        title: "MemLok reminder. Let's go!",
                                        trigger: {every: {hour: hour, minute: minute}},
                                        smallIcon: "www//favicon.ico",
                                    }
                                )
                            }
                        )
                    )
                } else {
                    cordova.plugins.notification.local.cancel(1);
                    cordova.plugins.notification.local.clear(1);
                }
            });
        }
    }
}


function updateVerseBucket(prefs, count) {
    var bucket = prefs.verseBucket, cardId;
    while (bucket.daily.length > count) {
        cardId = bucket.daily.pop();
        if (cardId) {
            bucket.frequent.unshift();
            app.userPreferences.syncToken = moment().format();
        }
    }

}

function renderNumDailyCards(event) {
    $("#numberOfDailyCardsText").html(event.target.innerHTML);
    setPref('dailyCardsPD', event.target.innerHTML);
    maximumCardsHtml(parseInt(event.target.innerHTML));
    updateVerseBucket(app.userPreferences, parseInt(event.target.innerHTML));
    //removeTodayDate();
    //createTodayRotations();

    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);


}

function renderReviewDays(event) {
    $("#numberOfReviewDaysText").html(event.target.innerHTML);
    setPref('numberOfReviewDays', event.target.innerHTML);
    maximumCardsHtml(parseInt(event.target.innerHTML));
    //   removeTodayDate();
    //   createTodayRotations();
//	updateVerseBucket(app.userPreferences, parseInt(event.target.innerHTML));
    //  memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);


}

function chooseSpeakRate(event) {
    $("#speakRateText").html(event.target.innerHTML);

    setPref('speakRate', event.target.innerHTML);
//	updateVerseBucket(app.userPreferences, parseInt(event.target.innerHTML));
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);


}

function renderOccasionalDays(event) {
    $("#daysBetweenOccasionalText").html(event.target.innerHTML);
    setPref('occasionalDays', event.target.innerHTML);

    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeCB);
}

function renderNumberOfOccasionalCards(event) {
    $("#numberOccasionalCardsText").html(event.target.innerHTML);
    setPref('occasionalCards', event.target.innerHTML);
    syncUser();
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeUpdateCB);
}

function renderNumberOfSeldomCards(event) {
    $("#numberSeldomCardsText").html(event.target.innerHTML);
    setPref('seldomCards', event.target.innerHTML);
    memlokServer.syncToServer(app.userPreferences, syncFromServerHomeUpdateCB);
}

function renderMaximumCardsPD(event) {
    $("#maximumCardsPDText").html(event.target.innerHTML);
    setPref('maximumCardsPD', event.target.innerHTML);
    setPref('maximumCardsPerDay', event.target.innerHTML);
    numberOfOccasionalCardHtml();
    writeUserProfile();
    app.forceReviewUpdate = true;
    memlokServer.syncToServer(app.userPreferences, function (rObj) {
        syncFromServerHomeCB(rObj);
        removeTodayDate();
        createTodayRotations();
    });

}

function removeTodayDate() {
    var todayDate = getMemLokDate();
    _.pull(app.userPreferences.allReviewDays, todayDate);
}


function jsversions1() {
    var data = {};
    data.title = "PREFERENCES";
    data.template = '#nav-header-version-1-template';
    data.location = '#versions-1-header';
    renderNavHeader(data);
    iosDeviceFixes();
    $('#upgrade').hide();
    mlShowPage('versions-1');
    iosDeviceFixes();
}

