/**
 * Created by delmarhager on 10/24/16.
 */
var books = [
	"Genesis",
	"Exodus",
	"Leviticus",
	"Numbers",
	"Deuteronomy",
	"Joshua",
	"Judges",
	"Ruth",
	"1 Samuel",
	"2 Samuel",
	"1 Kings",
	"2 Kings",
	"1 Chronicles",
	"2 Chronicles",
	"Ezra",
	"Nehemiah",
	"Esther",
	"Job",
	"Psalm",
	"Proverbs",
	"Ecclesiastes",
	"Song of Solomon",
	"Isaiah",
	"Jeremiah",
	"Lamentations",
	"Ezekiel",
	"Daniel",
	"Hosea",
	"Joel",
	"Amos",
	"Obadiah",
	"Jonah",
	"Micah",
	"Nahum",
	"Habakkuk",
	"Zephaniah",
	"Haggai",
	"Zechariah",
	"Malachi",
	"Matthew",
	"Mark",
	"Luke",
	"John",
	"Acts",
	"Romans",
	"1 Corinthians",
	"2 Corinthians",
	"Galatians",
	"Ephesians",
	"Philippians",
	"Colossians",
	"1 Thessalonians",
	"2 Thessalonians",
	"1 Timothy",
	"2 Timothy",
	"Titus",
	"Philemon",
	"Hebrews",
	"James",
	"1 Peter",
	"2 Peter",
	"1 John",
	"2 John",
	"3 John",
	"Jude",
	"Revelation"
];


function createSearch(book, chapter, version, verse) {
	if (version === 'NASB') {
		version = 'NASB1995';
	}
	if (verse) {
		return 'https://www.biblegateway.com/passage/?search=' + book + '+' + chapter + '%3A' + verse +
			'&version=' + version;
	} else {
		return 'https://www.biblegateway.com/passage/?search=' + book + '+' + chapter +
			'&version=' + version;
	}
}


function renderContext(event, verseId) {
	event.stopPropagation();

	var verse = memlokDB.getVerseById(parseInt(verseId));
	var version = mlConstants.bgversions[parseInt(verse.bible_id)];
	memlokServer.verseAction (verse, 'context');
	var url = createSearch (verse.book, verse.chapter, version);
	var bookNumber;
	bookNumber = getBookNumber(verse.book);

	memlokServer.getVerses(bookNumber, verse.chapter, null, version, function (verses) {
		BootstrapDialog.show({
			title: verse.book + ' ' + verse.chapter,
			message: verses,
			draggable: true,
			closable: true,
			buttons: [{
				label: 'OK',
				cssClass: 'ui-btn-dialog-small btn-outline-memlok',
				action: function (dialogItself) {
					dialogItself.close();
				}
			}]
		});
	})
	return false;


}


function renderContextRef() {

	var version = $('#title_bible_text').html();
	var book = $('#title_book_text').html();
	var chapter = parseInt($('#title_chapter_text').html());

	var url = createSearch (book, chapter,  version);

	var ref = window.open(url, app.inappTarget, 'location=no,toolbar=yes');

	ref.addEventListener('exit', function () {
		StatusBar.hide();

		setTimeout(function () {
			if (app.os != 'ios') {
				StatusBar.show();
			}
		}, 1000);
	});


	return false;

}


