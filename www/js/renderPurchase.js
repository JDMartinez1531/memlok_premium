function getDeviceLicense() {
	var deviceLicense = window.localStorage.getItem('machineLicense');
	if (deviceLicense) {
		deviceLicense = JSON.parse(deviceLicense);
		return deviceLicense;
	} else {
		return null;
	}
}


function setAppLicense() {
	app.license = app.userPreferences.license || null;
	return app.license;
}

function jsAppPurchase (product) {
	$('#purchase').hide();
	$('#purchaseProcessing').show();
	$('#purchaseCancel').hide();
	const {store, ProductType, Platform} = CdvPurchase;
	app.setupStore(app.os);
}

function upgradeApp() {
//	app.os = 'ios';
	$('#purchase').show();
	$('#purchaseProcessing').hide();
	const {store, ProductType, Platform} = CdvPurchase;
	if (app.os === 'ios') {
		$('.jsElForeverPrice').show();
		$('.jsElSinglePrice').hide();
	} else {
		$('.jsElForeverPrice').hide();
		$('.jsElSinglePrice').show();

	}

	mlShowPage('store-purchase');
	return false;
}

/**
 * Created by delmarhager on 4/21/15.
 */


function purchaseUnloadCB() {
	memlokServer.action({
		action: 'purchaseFromApp'
	});
	isLicenseAboutToExpire();
	userHasLicense(registerUser);
	setLicenseTitle();
}

function purchaseCB() {
	memlokServer.syncToServer(app.userPreferences, function (rObj) {
		syncFromServerCB(rObj);
		isLicenseAboutToExpire();
		userHasLicense();
		setLicenseTitle();
	}, false);
}

function removePurchaseSection() {
	$('.template-purchase').empty();
}

function preparePurchaseTextExpireEmail(text) {

	return text;
}

function prepareEvaluationText() {
	$("#eval-days").hide();
	var text = '';
	var expiration = null;
	var days = null;
	$('#upgradeBasic').hide();
	var license = app.license;
	if (app.license) {
		if (license.sku === 'evaluation') {
			text = HTMLInitialPurchase.HTMLFreeTrialDays;
			expiration = moment(license.expiration);
			days = expiration.diff(moment(), 'days') + 1;
					if (days < 0) {
						days = 0;
					}
					if (days > 15) {
						days = 15;
					}
					text = text.replace('%DAYS%', days.toString());
					if (license.sku === 'evaluation') {
						if (days <= 0) {
							text = 'The evaluation license has expired.';
						}
					} else {
						text = '';
					}
			$("#eval-days").html(text);
			$("#eval-days").show();

			$('#upgradeBasic').show();
		}


	} else {
		$('#upgradeBasic').show();
		$('.jsElLicensed').hide();
	}
}