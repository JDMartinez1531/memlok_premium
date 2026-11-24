/**
 * Created by delmarhager on 4/17/15.
 */
function renderGames(verse, options) {
	var source = $("#word-blanks-template").html();
	var buttonViewHeight;
	var template = Handlebars.compile(source);
	resetGameMonitor();
	var data = {
			words: []
		},
		verseWords = verse.scripture;
	data.words = _.filter(verseWords.replace(/(\r\n|\n|\r)/gm, " ").replace('  ', ' ').split(' '),
		function (word) {
			return word.length > 0;
		});

	if (options && options.instructions) {
		$('#gameInstructions').html(options.instructions);
	}

	if (options && options.title) {
		$('.HTMLFillInBlanks').html(options.title);
	}

	function prepareBlanks(word) {
		var firstCharacter,
			blanks;

		if (options && options.hard) {
			blanks = " _";
		} else {
			blanks = word.replace(/./gi, "_");
		}

		if (options && options.firstCharacter) {
			firstCharacter = word.charAt(0);
			blanks = firstCharacter + blanks.slice(1);
		}

		return blanks;
	}

	Handlebars.registerHelper('blanks', function () {
		return prepareBlanks(this);

	});

	Handlebars.registerHelper('buttonIdText', function () {
		var suffixNum = 100,
			suffixInt = Math.ceil(suffixNum);

		return ( "bb" + this.index + suffixInt);

	});

	Handlebars.registerHelper('gameButtonStyle', function () {
		var style = "font-size: " + app.gameBtn.toString() + "rem";
		return ( style);

	});

	Handlebars.registerHelper('itemWord', function () {
		return this.word;

	});


	$('#gameBlanks').empty().html(template(data));

	source = $("#word-buttons-template").html();
	template = Handlebars.compile(source);


	verseWords = data.words.sort(function (x, y) {
		var a = String(x).toUpperCase();
		var b = String(y).toUpperCase();
		if (a > b) {
			return 1;
		}
		if (a < b) {
			return -1;
		}
		return 0;
	});

	resetGameMonitor();
	GGameTracker.words = verseWords.length;
	GGameTracker.verseId = verse.ID || verse.id;
	if (options.gameName) {
		GGameTracker.gameName = options.gameName;
	}
	data.words = _.map(verseWords, function (word, index) {
		var blankWord = {};
		blankWord.word = word;
		blankWord.index = index;
		return blankWord;
	});

	$('#gameButtons').empty().html(template(data));

	buttonViewHeight = parseInt((GGameTracker.words / 3) * 40 + 100);
	buttonViewHeight = buttonViewHeight.toString() + 'px';
	$('.game-buttons').css('height', buttonViewHeight);
//	$('#gameButtons').addClass('game-buttons');
	$('.jsGamesReference').html(generateReference(verse));

	updateAppCSS();

	mlShowPage('games');
}
