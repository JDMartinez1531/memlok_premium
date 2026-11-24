/**
 * Created by delmarhager on 9/4/15.
 */

function renderAddRemoveUser() {
	var source = $("#add-remove-user-template").html();
	var template = Handlebars.compile(source);
	var userCount;

	var data = {
		users: []
	};
	var licensesLeft;
	_.forEach(app.licenseUserList, function (o) {
		o.email = o.email.toLowerCase();
	});

	var userLicenses = _.cloneDeep(app.licenseUserList);
	//data.users = _.sortBy (userLicenses, [function(o) { return o.email; }]);

	data.users = userLicenses.sort(function (a, b) {
		var nameA = a.email.toLowerCase(), nameB = b.email.toLowerCase();
		if (nameA < nameB) //sort string ascending
			return -1;
		if (nameA > nameB)
			return 1;
		return 0;//default return value (no sorting)
	});
	if (app.license) {
		userCount = app.license.liccount || 0;
		if (parseInt(userCount) > 0) {
			$('.jsElLicenseCount').show();
		}
	} else {
		userCount = 0;
		$('.jsElLicenseCount').hide();
	}
	userCount = parseInt(userCount) - 1;
	if (userCount > 5) {
		userCount++;
	}
	licensesLeft = 'Group Users ' + data.users.length + '/' + userCount.toString();
	$('.jsElLicenseCount').html(licensesLeft);
	$('.jsElLicenseCount').show();
	$('#template-add-remove-user').empty().html(template(data));
	localizeHTMLReplace(editMasterLicense);
	updateAppCSS();
	prepareMainPage();
}


function sendWelcomeEmail(userId) {
	var user = app.userPreferences.email;
	var userName = $('#usersFirstName').val();
	if (userName.length === 0) {
		memlokAlert(property.userNameNeeded);
		return;
	}
	memlokServer.sendWelcomeEmail(user, userName, userId);
	memlokAlert(property.usersEmailSent);
}

function jsRemoveUserFromList(user) {
	removeUserDialog(user);

}

function jsAddeUserToList() {
	var email = _.trim($('#addUserToLicense').val().toLowerCase());
	var name = _.trim($('#usersFirstName').val());
	if (!validator.isEmail(email)) {
		memlokAlert(property.emailNotValid, 'INVALID EMAIL');
		event.stopPropagation();
		return;
	}
	if (email === app.license.email) {
		memlokAlert(property.addingMasterLicense, 'LICENSE HOLDER');
		event.stopPropagation();
		return;
	}
	memlokServer.addTolicenseGroup(email, addLicenseUserCB);
	memlokServer.sendWelcomeGroupUser(email, name);

	BootstrapDialog.show({
		title: 'GROUP USER ADDED',
		message: 'We have added this user to your group. An email has been sent to your new group user with instructions on how to download the app.',
		buttons: [{
			label: 'OK',
			action: function (dialogItself) {
				dialogItself.close();
			},
			cssClass: 'ui-btn-dialog-small btn-outline-memlok aleft'
		}],
		closable: false, // <-- Default value is false
		draggable: true // <-- Default value is false


	});
	jsAddUserClear();
}

function jsAddUserClear() {
	$('#addUserToLicense').val('');
	$('#usersFirstName').val('');
}


function manageLicenseList(users) {
	users.sort(function (user1, user2) {
		return user1.userEmail > user2.userEmail;
	});
	app.licenseUserList = users;
	$('.jsElCreateUserInstructions').hide();
	renderAddRemoveUser();
}



function getLicenseUsersCB(users) {
	if (users) {

		manageLicenseList(users);
		app.licenseUserList = _.cloneDeep(users);
	} else {
		$('#template-add-remove-user').empty();
		$('.jsElLicenseCount').html('');
	}

	$('.jsElCreateUserInstructions').hide();

	setAddUserItems();
	prepareMainPage();
	mlShowPage('addEditUsers');
}


function getMultiLicenseUsersCB(users) {
	manageLicenseList(users);
	prepareMainPage();
}

function removeMultiLicenseUserCB() {
	memlokServer.licenseGroup(getMultiLicenseUsersCB);
}

function removeLicenseUserCB() {
	memlokServer.licenseGroup(getLicenseUsersCB);
}

function addLicenseUserCB() {
	memlokServer.licenseGroup(getLicenseUsersCB);
}

function addMultiLicenseUserCB() {
	memlokServer.licenseGroup(getMultiLicenseUsersCB);
}

function removeUserDialog(userToRemove) {
	var user = userToRemove;

	BootstrapDialog.show({
		title: 'REMOVE A USER',
		closable: false,
		cssClass: 'ui-btn-dialog-small btn-outline-memlok',
		message: addEditProperties.HTMLRemoveUserFromMasterLicense + '\n' + user,
		buttons: [{
			label: 'Yes',
			action: function (dialogItself) {
				memlokServer.removeFromlicenseGroup(user, removeLicenseUserCB);
				dialogItself.close();
			},
			cssClass: 'ui-btn-dialog-small btn-outline-memlok aleft'
		},
			{
				label: 'No',
				action: function (dialogItself) {
					dialogItself.close();
				},
				cssClass: 'ui-btn-dialog-small btn-outline-memlok aleft'
			}
		],

		draggable: true
	});
}





