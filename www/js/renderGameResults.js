function sortAndDisplayGameResults(gameResults) {
    if (gameResults.length > 0) {
        var source = $("#show-game-results-template").html();
        var template = Handlebars.compile(source);

        var data = {
            gameResults: []
        };

        _.forEach(gameResults, function (gameResult) {
            gameResult.duration = parseFloat(gameResult.duration);
        })

        sortedResults = _.sortBy(gameResults, 'duration');

        if (gameResults.length === 1) {
            gameResults = [];
        }
        _.remove(gameResults, (game) => game._id === sortedResults[0]._id);
        data.gameResults = gameResults;
        data.gameResults.unshift(sortedResults[0])


        $('#show-game-results').empty().html(template(data));
//	$('#show-game-results').innerHeight();
        localizeHTMLReplace(HTMLGameResults);
        $('#practiceDash').enhanceWithin();
    }
}

/**
 * Created by delmarhager on 6/9/16.
 */

function renderGameResults(verse, userPreferences) {
	var source = $("#show-game-results-template").html();

	if (!userPreferences) {
		userPreferences = app.userPreferences;
	}

	if (!userPreferences.games) {
		app.userPreferences.games = [];
	}
    $('#show-game-results').empty();
	//var gameResults = _.find(userPreferences.games, {'verseId': verse.ID});
    memlokServer.getGameInfo({verseId: verse.ID, userId: userPreferences.userId}, function (gameResults) {
        sortAndDisplayGameResults(gameResults);
    })

}function renderGameResultsPerGame(verse, userPreferences, gameInfo) {


	if (!userPreferences) {
		userPreferences = app.userPreferences;
	}

	if (!userPreferences.games) {
		app.userPreferences.games = [];
	}
    $('#show-game-results').empty();
	//var gameResults = _.find(userPreferences.games, {'verseId': verse.ID});
    memlokServer.getGameInfo(gameInfo, function (gameResults) {

        sortAndDisplayGameResults(gameResults);
    })

}

function clearGameResults() {
	$('#show-game-results').empty();
}