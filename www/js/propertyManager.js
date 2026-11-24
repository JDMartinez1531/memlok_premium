/**
 *Createdbydelmarhageron2/4/16.
 */

function setCurrentLanguage(lang) {
	HTMLTopics = lang.HTMLTopics;
	HTMLLanguage = lang.HTMLLanguage;
	HTMLGameResults = lang.HTMLGameResults;
	HTMLLanguageOne = lang.HTMLLanguageOne;
	displayLang = lang.displayLang;
	placeHolders = lang.placeHolders;
	property = lang.property;
	HTMLreview = lang.HTMLreview;
	HTMLAddVerse = lang.HTMLAddVerse;
	HTMLProperties = lang.HTMLProperties;
	HTMLOnlinePopup = lang.HTMLOnlinePopup;
	HTMLZoomHeader = lang.HTMLZoomHeader;
	HTMLPurchase = lang.HTMLPurchase;
	HTMLPrefsConfig = lang.HTMLPrefsConfig;
	HTMLInitialPurchase = lang.HTMLInitialPurchase;
	HTMLInitialPurchaseIos = lang.HTMLInitialPurchaseIos;
	newVerseProperties = lang.newVerseProperties;
	sendVerseProperties = lang.sendVerseProperties;
	editMasterLicense = lang.editMasterLicense;
	addVerseProperties = lang.addVerseProperties;
	addVersesProperties = lang.addVersesProperties;
	addWaitProperties = lang.addWaitProperties;
	deleteFromEditProps = lang.deleteFromEditProps;
	myReviewProperties = lang.myReviewProperties;
	cardProperties = lang.cardProperties;
	newFeaturesList = lang.newFeaturesList;
	stepsList = lang.stepsList;
	stepsProps = lang.stepsProps;
	myStudentProperties = lang.myStudentProperties;
	app.userPreferences.lang = lang.displayLang;
}

function setVerseArray() {
	allVersesBackup = [];
	var englishTranslations = [1, 2, 3, 4, 5];

	if (!app.userPreferences.translations) {
		app.userPreferences.translations = _.clone (englishTranslations);
	}
	if (app.userPreferences.translations) {
		app.userPreferences.translations.forEach ( function (o, index) {
			app.userPreferences.translations[index] = parseInt(o);
		});
		if (app.userPreferences.translations.indexOf(nvipt[0].bible_id) >= 0) {
			allVersesBackup = allVersesBackup.concat(nvipt);
		}

		if (app.userPreferences.translations.indexOf(rvr1960[0].bible_id) >= 0) {
			allVersesBackup = allVersesBackup.concat(rvr1960);
		}

		if (_.intersection(app.userPreferences.translations, englishTranslations).length > 0) {
			allVersesBackup = allVersesBackup.concat(enVersions);
		}
		var storedUserVerses = JSON.parse(window.localStorage.getItem('userVerses'));
		_.forEach(storedUserVerses, function (verse) {
			allVersesBackup.push(verse);
		});
		app.getVerses();
	}
}

