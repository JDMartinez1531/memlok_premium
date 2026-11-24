/**
 * Created by delmarhager on 2/23/15.
 */

function setupSendPage(base64Image) {
    renderSendVerse(base64Image);
}

function sendMemlokGroupVerse(verseId) {
    if (app.licenseUserList.length > 0) {
        app.licenseUserList.forEach(function (doc) {
            var message = app.userPreferences.userId + ' - ' + generateReference(verse);
            memlokServer.sendMemlokUserVerse(doc.userId, verseId, function () {
                memlokServer.putMessage(doc.userId, 'gift', false, message);
            });
        });
        memlokAlert(property.sentToGroup);
    } else {
        memlokAlert(property.notSentToGroup);
    }
}

function renderSendVerse(base64Image) {

    var source = $("#send-verse-template").html();
    var template = Handlebars.compile(source);
    var data = _.clone(app.shareVerse);
    data.base64Image = base64Image;
    app.sendHTML = template(data);
    $('#sendVerse').empty().html(app.sendHTML);

    localizeHTML(sendVerseProperties);
    setFontSizeInHTML();
    displayHelps();

//	mlShowPage('sendUserVerse');
    updateAppCSS();
}


function updatedVerseToLocalStorage(verse) {
    var storedUserVerses = JSON.parse(window.localStorage.getItem('userVerses'));
    verse.id = verse.id || verse.ID;
    verse.id = parseInt(verse.id);
    if (!storedUserVerses) {
        storedUserVerses = [];
    } else {
        storedUserVerses = _.reject(storedUserVerses, function (aVerse) {
            aVerse.id = aVerse.id || aVerse.ID;
            aVerse.id = parseInt(aVerse.id);
            return aVerse.id == verse.id;
        });
    }
    storedUserVerses.push(verse);
    window.localStorage.setItem('userVerses', JSON.stringify(storedUserVerses));
}


function sendToFriends(verseId) {
	var dataHeader = {};
	dataHeader.title = "ASSIGN CARD";
	dataHeader.back = 'back';
	dataHeader.template = '#nav-header-simple-template';
	dataHeader.location = '#sendMemlokVersePageHeader';
	renderNavHeader(dataHeader);


    var source = $("#send-memlok-verse-template").html();
    var template = Handlebars.compile(source);
    var data = _.clone(memlokDB.getVerseById(verseId));


    var dataHeader = {};
    dataHeader.title = "ASSIGN CARD";
    dataHeader.back = 'back';
    dataHeader.template = '#nav-header-simple-template';
    dataHeader.location = '#sendMemlokVersePageHeader';
    renderNavHeader(dataHeader);


    $('#sendMemlokVerse').empty().html(template(data));


	localizeHTML(sendVerseProperties);
	$('#sendToUserEmail').attr('placeholder', placeHolders.memlokUserId);
	setFontSizeInHTML();
	displayHelps();

//	mlShowPage('sendMemlokVerse');
	updateAppCSS();
	if (parseInt(app.license.liccount) > 0) {
		$('#jsElGroupSend').show();
	} else {
		$('#jsElGroupSend').hide();
	}
	iPadFix();
/*
	source = $("#gift-group-list-template").html();
	template = Handlebars.compile(source);
	data = {
		"groups": [
			{'name': 'group1', 'users': ['done1@io.com','done2@io.com','done3@io.com']},
			{'name': 'group2', 'users': ['done4@io.com','done5@io.com','done6@io.com']},
			{'name': 'group3', 'users': ['done7@io.com','done8@io.com','done9@io.com']}
		]
	};
	$('#giftGroupList').empty().html(template(data));

    */
    $('#sendMemlokVerse').trigger('create');
    updateAppCSS();
}


function informAssignedVerses() {
    if (app.userPreferences.assignedCards && app.userPreferences.assignedCards.length > 0) {
        app.userPreferences.assignedCards = [];
        BootstrapDialog.alert('A new verse or verses have been assigned to you. You can find them in your Waiting List.');
    }

}
function sendMemlokUserVerse(verseId) {
    memlokServer.getAssignCard(app.userPreferences.userId, verseId, function (verseInfo) {
        assignVerse(verseId, verseInfo);
    })
}


function assignVerse(verseId, verseInfo) {
    let users = [];
    let assignedUsers = [];
    if (verseInfo) {
        users = verseInfo.users;
    }
    var sendEmails = [];
    var emails = _.trim($("#sendToUserEmail").val().toLowerCase());
    $("#sendToUserEmail").val('');
    if (emails.length === 0) {
        BootstrapDialog.alert('The user email list is empty!')
        return;
    }
    emails = emails.split(',');
    _.forEach(emails, function (email) {
        email = _.trim(email).toLowerCase();
        if (users.indexOf(email) >= 0) {
    //        memlokAlert(property.memlokErrAlreadyAssigned + email);
            assignedUsers.push(email);
        } else if (!validator.isEmail(email)) {
            memlokAlert("The email, " + email + ", is not a valid email " );
        } else if (email === app.userPreferences.userId)  {
            memlokAlert(property.memlokErrSameEmail);
        } else {
            sendEmails.push(email)
        }

    })
    if (assignedUsers.length > 0 && sendEmails.length > 0) {
        BootstrapDialog.alert('The following users are already assigned to this verse: ' + assignedUsers.join(', '));
    } else if (sendEmails.length === 0  && assignedUsers.length > 0) {

            BootstrapDialog.alert('All of the users are already assigned to this verse: ' + assignedUsers.join(', '))

    }else if (sendEmails.length === 0 ) {

            BootstrapDialog.alert('The user email list is empty!')

    }
    /*
    if (!validator.isEmail(email)) {
        memlokAlert(property.emailNotValid);
    } else if (email === app.userPreferences.userId)  {
        memlokAlert(property.memlokErrSameEmail);
    }
*/
    if (sendEmails.length > 0 ) {
        memlokServer.assignCard( verseId, sendEmails,
            function( result) {
                memlokAlert(property.memlokCardAssigned); //todo handle errors
                $("#sendToUserEmail").val("")
//				var message = app.userPreferences.userId + ' - ' + generateReference(getVerseById(verseId));
//				memlokServer.putMessage(email, 'gift', false, message);
            },
            function() {
                memlokAlert(property.memlokCardAssignError);
                memlokServer.syncFromServer(app.userPreferences.userId,  app.userPreferences.password, function (returnObj) {
                    app.userPreferences = _.cloneDeep(returnObj.prefs);
                });

            }
        );
    }
}
function sendMemlokGroupUserVerse(verseId) {
    memlokServer.getAssignCard(app.userPreferences.userId, verseId, function (verseInfo) {
        assignVerseToUsers(verseId, verseInfo);
    })
}
function assignVerseToUsers(verseId, verseInfo) {
    let emails = [];
    let assignedUsers = [];
    let alreadyAssigned = [];
    if (verseInfo) {
        assignedUsers = verseInfo.users;
    }
    memlokServer.licenseGroup(function (users) {
        if (users) {

            _.forEach(users, function (user) {
                if (assignedUsers.indexOf(user.userId) >= 0) {
       //             memlokAlert(property.memlokErrAlreadyAssigned + user.userId);
                    alreadyAssigned.push(user.userId);
                } else {
                    emails.push(user.userId)
                }
            })
            app.licenseUserList = _.cloneDeep(emails);
            if (alreadyAssigned.length > 0 && emails.length > 0) {
                BootstrapDialog.alert('The following users are already assigned to this verse: ' + alreadyAssigned.join(', '));
            }
            if (emails.length === 0) {
                BootstrapDialog.alert('The user email list is empty! You have already assigned all the users in the group.');
                return;
            }

        } else {
            BootstrapDialog.alert('The user email list is empty! You have no shared users.');
            return;
        }
        if (emails.length > 0) {
            memlokServer.assignCard(verseId, emails,
                function (result) {
                    memlokAlert(property.memlokCardAssigned); //todo handle errors
//				var message = app.userPreferences.userId + ' - ' + generateReference(getVerseById(verseId));
//				memlokServer.putMessage(email, 'gift', false, message);
                    memlokServer.syncToServer(app.userPreferences);
                },
                function () {
                    memlokAlert(property.memlokCardAssignError);
                }
            );
        }

    }, true);
    /*
        if (!validator.isEmail(email)) {
            memlokAlert(property.emailNotValid);
        } else if (email === app.userPreferences.userId)  {
            memlokAlert(property.memlokErrSameEmail);
        }
    */


}

function sendMemlokUserVerseUI(verseId) {
    var email = _.trim($("#sendToUserEmail").val().toLowerCase());
    if (!validator.isEmail(email)) {
        memlokAlert(property.emailNotValid);
    } else if (email === app.userPreferences.userId) {
        memlokAlert(property.memlokErrSameEmail);
    } else {
        memlokServer.sendMemlokUserVerse(email, verseId,
            function () {
                memlokAlert(property.memlokCardSent);
                var message = app.userPreferences.userId + ' - ' + generateReference(getVerseById(verseId));
                memlokServer.putMessage(email, 'gift', false, message);
            },
            function () {
                memlokAlert(property.memlokCardSentError);
            }
        );
    }

}

