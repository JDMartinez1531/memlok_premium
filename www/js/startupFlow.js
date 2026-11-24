function setTryPremiumButton(license) {
	$('#purchaseBox').addClass('information');
	if (license ) {
		$('.jsElTryPremium').hide();
	} else {
		$('.jsElTryPremium').show();
		$('#purchaseBox').removeClass('information');
	}
}
/**
 * Created by delmarhager on 7/30/15.
 */

function checkLicense(failureCB) {
	var license = app.license;
	if (license && license.email && app.online === true) {
		storeAndUpdateLicense(license);
		setTryPremiumButton(license);
	} else if (failureCB) {
		if (app.online === true) {
			failureCB();
		}
	}
}

function isExpired(license) {
	expiration = license.expiration;
	//non expiring licenses have a empty value
	if (_.trim(expiration).length === 0) {
		return true;
	}
	var momentExpiration = moment(expiration);
	var specialExpiration = moment(config.specialExpiration);
	if (momentExpiration.isBefore(specialExpiration)) {
		momentExpiration.add(30, 'days');
		license.expiration = momentExpiration.format();
	}
	if (moment().isAfter(momentExpiration)) {
		app.licenseIsExpired = true;
		return true;
	}
	app.licenseIsExpired = false;
	return false;

}
function isLicenseExpired() {}

function isLicenseAboutToExpire() {}

function copyUserLicense(license) {
	license.dashboard = false;
		if (license.liccount >= mlConstants.dashboardLimit &&
			license.email === license.owner) {
		license.dashboard = true;
	}
	return _.cloneDeep(license);
}

function checkLicenseToExpireCB(license) {
	app.expiresSoon = false;
	app.license = copyUserLicense(license);
//	setAppLicense();
	renderMessageArea(app.message);
	if (license.expiresSoon && license.expiresSoon === true) {
		app.expiresSoon = true;
		} else {
		removePurchaseGui();
		setUIFeatures(license);
	}

}

function checkLicenseExpirationCB(license) {
	if (!license) {
		license = {};
	}
	if (license.expired === true) {
//		renderPurchaseSection();
	} else {
		removePurchaseGui();
		setUIFeatures(license);
	}
}

function appOffLineCB() {
	memlokAlert(property.offlineStartup);
}


function userHasLicense(successCB){
	if (!successCB) {
		successCB = userHasLicenseCB;
	}
	memlokServer.userHasLicense(successCB, createEvalLicenseCB, noMoreLicenseCB);
}

function userHasLicenseForConfig(successCB){
	if (!successCB) {
		successCB = userHasLicenseConfigCB;
	}
	memlokServer.userHasLicense(successCB, successCB, null);
}

function userHasLicenseSelectVersion(successCB, noLicenseCB){
	if (!successCB) {
		successCB = userHasLicenseCB;
	}
	if (!noLicenseCB) {
		noLicenseCB = createEvalLicenseCB;
	}
	memlokServer.userHasLicense(successCB, noLicenseCB, noMoreLicenseCB);
}


function noMoreLicenseCB(license) {
	storeAndUpdateLicense(license);
	hideLicensedMaterial(true);
	app.licensed = false;
	setLicenseTitle();
}



function checkUserLicense(license) {
	if (license) {
		app.license = copyUserLicense(license);
		app.userPreferences.license = _.cloneDeep(license);
		storeAndUpdateLicense(license);
		setLicenseTitle();
	} else {
		app.license = app.userPreferences.license || null;
	}
	setLicenseTitle();
	app.email = app.userPreferences.userId;
	app.licenseUserList = [];
//	setupReviewFlow(getReviewVerses(app.userPreferences));

	prepareDisplayFeatures();
	setTryPremiumButton(license);


	prepareMainPage();
}


function checkUserLicenseConfig(license) {
	if (license) {
		app.license = copyUserLicense(license);
		app.userPreferences.license = _.cloneDeep(license);
		storeAndUpdateLicense(license);
		setLicenseTitle();
	} else {
		app.license = app.userPreferences.license || null;
	}
	setLicenseTitle();
	app.email = app.userPreferences.userId;
	app.licenseUserList = [];

	prepareDisplayFeatures();
	setTryPremiumButton(license);

	prepareMainPage();
}

function userHasLicenseCB(license) {
	$('#eval-days').hide();
	$('.jsElLicensed').hide();
	if (license) {
		checkUserLicense(license);

	} else {
		$('.jsElLicensed').hide();
		$('#mlLicense').val(property.freeKJV);
	}

	setLicenseTitle();

}


function configVersions(page) {
	var data = {},
		bibleVersion = parseInt(app.userPreferences.version) || 1;
	if (app.license && app.license.expired === true){
		bibleVersion = 1;
	}
	if (!app.license) {
		bibleVersion = 1;
	}
	data.title = "PREFERENCES";
	if (page === '1') {
		data.template = '#nav-header-version-1-template';
	} else {
		data.template = '#nav-header-config-template';
	}
	data.location = '#versions-' + page + '-header';

	bibleVersion = mlConstants.versions[bibleVersion];
	jsSelectVersion (bibleVersion, page);

	renderNavHeader(data);
	mlShowPage('versions-' + page);
	iosDeviceFixes();
}


function userHasLicenseConfigCB(license) {
	var evalLicense = false;
	if (!license) {
		license = {};
		license.sku = null;
	}
	checkUserLicenseConfig(license);
	if (license.email === license.owner) {
//		memlokServer.licenseGroup(initStudentListCB);
	}
	evalLicense = (license.sku === 'evaluation' || license.sku === 'Evaluation');
	if (evalLicense) {
		if (license.expired === true ) {
			jsSelectVersion('KJ', '3');
			configVersions('3');

		} else {

			configVersions('2');
		}

	}


	if (license && license.expired === true && !evalLicense) {
		jsSelectVersion('KJ', '5');
		configVersions('5');
		return;
	}

	if (license.sku === '15120106') {
		configVersions('4');
	}

	if (license.sku === '15110501') {
		configVersions('4');
	}

	if (license.sku === '16121801' && license.email === app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === '16121801' && license.email !== app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === '16092701' && license.email === app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === '16092701' && license.email !== app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === '16092101' && license.email === app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === '16062401' && license.email !== app.userPreferences.userId) {
		configVersions('4');
	}

	if (license.sku === null) {
        subscribeAlert(property.foreverFeature)
	}
	setLicenseTitle();
}


function userHasLicenseloginCB(license) {
//	checkUserLicense(license);
	showStartLoginPage();
	app.license = _.cloneDeep(license);
	setLicenseTitle();
//	mlShowPage('main');
}

function loginUserExitsCB() {
	mlShowPage('startupPassword');
}


function loginUserNotExistCB() {
	mlShowPage('startupNewPassword');
}

function createUserSuccessCB(returnObj) {
	setupNewUser(returnObj);
//	setupReviewFlow();
	renderImageCard(app.verse);
	//renderTextCard(app.verse);
//	machineHasLicense(machineHasLicenseSuccessCB, userHasLicense);
	userHasLicense();
	registerUser();
//	mlShowPage('newUserHelp');
	app.newUser = true;
//	mlShowPage('main'); //:todo
//	mlShowPage('review'); //:todo
	openHelpOverlay();
}

function signOff () {
	$("#mlLicense").html('')
	resetGlobals();
	resetProfile(true);
	startLandingWelcome();
}
function startupLoginSuccessCB(returnObj) {
	initializeUserInfo(returnObj);
	app.phase2();
}

function storeAndUpdateLicense(license) {
	if (!license) {
		license = app.userPreferences.license || null;
	}
	if (license) {
		app.userPreferences.license = _.cloneDeep(license);
	//	memlokServer.syncToServer(app.userPreferences, syncFromServerCB);
		window.localStorage.removeItem('userPrefs');
		window.localStorage.setItem('userPrefs', JSON.stringify(app.userPreferences));
		app.license = copyUserLicense(license);
		setUIFeatures(license);
	}
}
function createEvalLicenseCB(license) {
	storeAndUpdateLicense(license);
}

function licenseAssignedCB(license) {
	if (license) {
		storeAndUpdateLicense(license);
		app.noLicense = false;
	} else {
		if (app.online === true) {
			removeLicense();
			app.noLicense = true;
		}
		return;
	}
	if (license.sku && license.sku !== 'evaluation') {
		memlokServer.registerMarketing();
	}
	setUIFeatures(license);
}

function registerUser (userId) {
//	memlokServer.registerMarketing(userId);
}

function initializeUserInfo(returnObj, isNewUser) {
	resetProfile(true);
	app.userPreferences = _.cloneDeep(returnObj.prefs);
	app.serverRotation = app.userPreferences.serverRotation || 'false';
	app.userPreferences.email = app.userEmail;
	getReviewVerses(app.userPreferences);
	window.localStorage.setItem("userId", app.userPreferences.userId);
	window.localStorage.setItem("password", app.userPreferences.password);


	resetAllVerses();
	clearLoginFields();
	if (!isNewUser) {
		var userId = app.userPreferences.userId || 'memlokserver';
		var userPassword = app.userPreferences.password || 'memlok4599';
		app.loadUserImages = true;
        app.startupFinishedExt = true;
/*
		memlokServer.getImages(memlokServer.getUserVerses(userId, userPassword, setUserPage, null,
			function (xhr, ajaxOptions, thrownError) {
				memLokErrAlert(property.serverError);
			}), memlokAlert);
*/
	} else {
		setUserPage();
	}
	writeUserProfile();
	setUserProfile(app.userPreferences);
	$('.mainFeature').removeClass('hidden');
	setHomeHeading();
}


function setupNewUser(returnObj) {
	setUIFeatures(app.license);
	resetStockImages();
	app.userId = returnObj.prefs.userId;
	initializeUserInfo(returnObj, true);
//	resetProfile(true);
	clearCreateUserFields();
	imageDisplayReset();
	setHomeHeading();
	setLicenseTitle();

}

function setUIFeatures(license) {

	var fullApp = true;
	if (!license) {
		fullApp = false;
	} else {
		fullApp = !license.expired;
		setFullApp(fullApp);
	}
}

function products() {
	if (!app.products) {
		memlokServer.products(function (productList) {
			app.products = _.clone(productList);
			setLicenseTitle();
		});
	}
}