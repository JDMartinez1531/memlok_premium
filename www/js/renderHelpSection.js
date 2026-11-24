/**
 * Created by delmarhager on 4/21/15.
 */

var imageSliderDiv = ['.onlineHelpSlider'];
function renderHelpSection (helpSections) {
	var source = $("#help-section-template").html(),
		template = Handlebars.compile(source);

	var data = {
		helpSections: helpSections
	};

	$('#helpSection').empty().html(template(data));

	updateAppCSS();
	renderImageCarousel(onlineHelp, 0, imageSliderDiv[0]);

}
