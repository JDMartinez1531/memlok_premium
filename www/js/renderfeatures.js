/**
 * Created by delmarhager on 9/4/15.
 */



function renderNewFeatures() {
    var source = $("#features-template").html();
    var data = {};
    var template = Handlebars.compile(source);
    data = {
        features: []
    };
    memlokServer.getNewFeatures(buildConfig.version, function (newFeaturesList) {

        data.features = newFeaturesList[0].features;

        $('#template-newFeatures-intro').empty()
        $('#template-newFeatures').empty().html(template(data));
    });

}

function renderNewPrivacy() {
    BootstrapDialog.show({
        title: property.privacy,
        message: property.privacyPolicy,
        closable: true, // <-- Default value is false
        draggable: true, // <-- Default value is false
        onshow: function (dialog) {

        },
        buttons: [
            {
                cssClass: ' ui-btn-dialog-small btn-outline-memlok aleft',
                label: property.privacyShow,
                action: function (dialog) {
                    var ref = window.open(property.privacyurl, app.inappTarget, 'location=yes,toolbar=yes');

                    ref.addEventListener('exit', function () {
                        StatusBar.hide();

                        setTimeout(function () {
                            if (app.os != 'ios') {
                                StatusBar.show();
                            }
                        }, 1000);
                    });
                    dialog.close();
                }
            }
        ]
    });
    var source = $("#features-template").html();
    var template = Handlebars.compile(source);
    var newFeatures = _.filter(newFeaturesList, function (element) {
        if (element.device === 'all') {
            return true;
        }
        if (element.device === app.os.toLowerCase()) {
            return true;
        }
        return false;
    });


    var data = {
        features: []
    };

    data.features = newFeatures;

    $('#template-newFeatures').empty().html(template(data));

}

function renderNewFeaturesList() {
    var source = $("#new-features-template").html();
    var data = {};
    var template = Handlebars.compile(source);
    var message;
    data = {
        features: []
    };

    memlokServer.getNewFeatures(buildConfig.version, function (newFeaturesList) {
        data.features = newFeaturesList[0].features;

        $('#template-newFeatures-intro').empty().html(template(data));
        message = $('#template-newFeatures-intro').html();
        let dialog = BootstrapDialog.show({
            title: function () {
                var title = $('<div class="container"><div class="row"><div class="col-10">' + "NEW FEATURES" + '</div>' +
                    '<div class="aright moonfont userFontSize icon-cross ui-btn-dialog-medium-size-btn-message" onclick="app.userPreferences.showNewFeatures83 = false; BootstrapDialog.closeAll();" style=""></div></div></div>');
                return title;
            },
            message: message,
            closable: false, // <-- Default value is false
            draggable: true, // <-- Default value is false
            onshow: function (dialog) {

            }
        })
    })
}

function renderUpdates() {
    var source = $("#new-features-template").html();
    var data = {};
    var template = Handlebars.compile(source);
    var message;
    data = {
        features: []
    };

    memlokServer.getUpdates( function (newFeaturesList) {
        data.features = newFeaturesList[0].features;
        let dialogTitle = newFeaturesList[0].title;
        if (data.features.length === 0) { return;}
        $('#template-newFeatures-intro').empty().html(template(data));
        message = $('#template-newFeatures-intro').html();
        BootstrapDialog.show({
            title: function () {
                var title = $('<div class="container"><div class="row"><div class="col-10">' + dialogTitle + '</div>' +
                    '</div></div>');
                return title;
            },
            message: message,
            buttons: [{
                label: 'Close',
                action: function (dialogItself) {
                    dialogItself.close();
                },
                cssClass: 'ui-btn-dialog-small btn-outline-memlok'
            }],

            closable: false, // <-- Default value is false
            draggable: true, // <-- Default value is false
            onshow: function (dialog) {

            }
        })
    })
}

function renderStartSteps() {
    var source = $("#steps-template").html();
    var template = Handlebars.compile(source);


    var data = {
        steps: []
    };

    data.steps = stepsList;

    $('#template-steps').empty().html(template(data));
    $('#template-steps').trigger('create');

}


function renderEvalFeatures() {
    var source = $("#features-template").html();
    var template = Handlebars.compile(source);


    var data = {
        features: []
    };

    data.features = evaluationInfo;

    $('#eval-features').empty().html(template(data));

}

