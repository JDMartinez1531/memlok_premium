/**
 * Created by delmarhager on 11/16/15.
 */

function readConfigFile() {
	window.requestFileSystem(LocalFileSystem.PERSISTENT, 0, gotFS, fail);
}

function gotFS(fileSystem) {
	fileSystem.root.getFile("config.xml", null, gotFileEntry, fail);
}

function gotFileEntry(fileEntry) {
	fileEntry.file(gotFile, fail);
}

function gotFile(file){
	readAsText(file);
}
function readAsText(file) {
	var reader = new FileReader();
	reader.onloadend = function(evt) {
	};
	reader.readAsText(file);
}

function fail(evt) {
	//console.log(evt.target.error.code);
}
