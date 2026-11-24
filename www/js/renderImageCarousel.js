/**
 * Created by delmarhager on 4/21/15.
 */

function renderImageCarousel (images, imagePos, selector) {
	var source = $("#images-slider-template").html();
	var template = Handlebars.compile(source),
		nextPos,
		divSelector,
		prevPos;

	nextPos = imagePos + 1;
	if (nextPos >= images.length ) {
		nextPos = 0;
	}

	prevPos = imagePos - 1;

	if (prevPos < 0) {
		prevPos = images.length - 1;
	}

	var data = images[imagePos];

	$(selector).empty().html(template(data));

	updateAppCSS();

	divSelector = selector.slice(1);

	$('.displayPrevHelpImage'+ divSelector).unbind().bind('click', function () {
		renderImageCarousel(images, prevPos, selector);
	});

	$('.displayNextHelpImage'+ divSelector).unbind().bind('click', function () {
		renderImageCarousel(images, nextPos, selector);
	});

	iphone10fix();
}
