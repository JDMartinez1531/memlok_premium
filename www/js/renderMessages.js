function renderGiftMessages() {
	setTimeout(function () {
		if (app.bootstrapGiftMessage === true && app.showGiftMessage === true) {
			app.bootstrapGiftMessage = true;
			var message = HTMLGiftProperty.HTMLShowGiftMessagePre;
			var source = $("#gift-message-template").html();
			var template = Handlebars.compile(source);


			var data = {
				messages: []
			};

			data.messages = app.messages;
			message += template(data);
			message += HTMLGiftProperty.HTMLShowGiftMessageSuffix;

			BootstrapDialog.show({
				type: BootstrapDialog.TYPE_INFO,
				title: property.haveGift,
				message: message,
				buttons: [
					{
						cssClass: 'btn-primary ui-btn-dialog-small btn-outline-memlok aleft',
						label: property.giftClose,
						action: function (dialogRef) {
							dialogRef.close();
							app.showGiftMessage = false;
							memlokServer.deleteMessages(app.userPreferences.userId, 'gift', false);
							app.bootstrapGiftMessage = false;
//							hasPersonalMessages();
						}
					}
				],
				closable: false
			});
			setTimeout(function () {
				$('.modal-backdrop.in').css('opacity', '0.3');
			}, 1000);
		}
	}, app.notificationDelay);

}

function shareSuccessCB() {
	iosDeviceFixes();
	updateAppCSS();
}

function shareMessage(message) {
	if (app.desktop === false) {
		var mailBody = message.message;
		window.plugins.socialsharing.share(mailBody, message.title, null, null, shareSuccessCB);

	} else {
		sendSocialMediaMessage(message.message, message.title);
	}
}

function previousMessage(data, increment) {
	if (increment - 1 >= 0) {
		increment--;
	} else {
		increment = data.length - 1;
	}
	displayGeneralMessageMenu(data, increment);

}

function nextMessage(data, increment) {
	if (increment < data.length - 1) {
		increment++;
	} else {
		increment = 0;
	}
	displayGeneralMessageMenu(data, increment);
}

function closeDialog(dialogRef) {
	dialogRef.close();
}

function displayGeneralMessageMenu(data, increment) {
	BootstrapDialog.show({
		type: BootstrapDialog.TYPE_INFO,
		title: function () {
			var title = $('<div class="container"><div class="row"><div class="col-10">' + data[increment].title + '</div>' +
				'<div class="aright moonfont userFontSize icon-cross ui-btn-dialog-medium-size-btn-message" onclick="BootstrapDialog.closeAll();" style=""></div></div></div>');
			return title;
		},

		message: function () {
			var $message = $('<div class="userFontSize">' + data[increment].message + '</div>');
			return $message;
		},
		buttons: [

			{
				label: "<",
				cssClass: 'ui-btn-dialog-medium-size ',
				action: function (dialogRef) {
					dialogRef.close();
					previousMessage(data, increment);
				}
			},
			{
				label: "",
				cssClass: ' moonfont icon-share2 ui-btn-dialog-medium-size-btn ',
				action: function (dialogRef) {
					dialogRef.close();
					shareMessage(data[increment]);


				}
			},

			{
				label: ">",
				cssClass: 'ui-btn-dialog-medium-size  ',
				action: function (dialogRef) {
					dialogRef.close();
					nextMessage(data, increment);
				}
			}
		],
		closable: false
	});
}

function renderGeneralMessages() {
	if (app.createdNewUser === false) {
		if (app.userPreferences.generalMessage === true || app.userPreferences.generalMessage === "true") {
			setTimeout(function () {
				if (app.bootstrapGeneralMessage === true && app.showGeneralMessage === true) {
					var data = {
						messages: []
					};
					data.messages = app.messages;

					//console.log('Done');
					memlokServer.getLastdailymessages(displayGeneralMessageMenu);
				}
			}, app.notificationDelay);
		} else {
			app.showGeneralMessage = false;
			app.bootstrapGeneralMessage = false;
//			hasGiftMessage();
		}
	}

}

function renderGeneralNotificationlMessages() {
	setTimeout(function () {
		var data = {
			messages: []
		};

		data.messages = app.messages;

		BootstrapDialog.show({
			type: BootstrapDialog.TYPE_INFO,
			title: property.generalMessage,
			message: function () {
				var $message = $('<div>' + data.messages[0].content + '</div>');
				return $message;
			},
			buttons: [
				{
					cssClass: 'btn-primary ui-btn-dialog-small btn-outline-memlok aleft',
					label: property.messageClose,
					action: function (dialogRef) {
						dialogRef.close();
					}
				}
			],
			closable: false,
		});
	}, app.notificationDelay);


}

function renderSpecialMessages(id) {
	setTimeout(function () {
		memlokServer.getMessages(id, 'special', false, function (messages) {
			var data = {
				messages: []
			};
			data.messages = messages;

			BootstrapDialog.show({
				cssClass: 'btn-primary ui-btn-dialog-small btn-outline-memlok aleft',
				type: BootstrapDialog.TYPE_DEFAULT,
				title: property.generalMessage,
				message: function () {
					var $message = $('<div>' + data.messages[0].content + '</div>');
					return $message;
				},
				buttons: [
					{
						cssClass: 'btn-primary ui-btn-dialog-small btn-outline-memlok aleft',
						label: property.messageClose,
						action: function (dialogRef) {
							dialogRef.close();
						}
					}
				],
				closable: false
			});

		});
	}, app.notificationDelay);


}

function renderNotificationMessages(data) {
	app.showGeneralMessage = true;
	app.bootstrapGeneralMessage = true;
	var messageCode = "";
	data.message = _.trim(data.message);
	if (data.message.endsWith('}')) {
		messageCode = data.message.substring(data.message.lastIndexOf('{') + 1, data.message.lastIndexOf('}'));
		renderSpecialMessages(messageCode);
	} else if (app.messages.length > 0) {
		renderGeneralNotificationlMessages();
	}

	app.showGeneralMessage = false;
	app.bootstrapGeneralMessage = false;
}

function renderPersonalMessages() {
	if (app.bootstrapPersonalMessage === true && app.showPersonalMessage === true) {
		var message = "";
		var source = $("#gift-message-template").html();
		var template = Handlebars.compile(source);


		var data = {
			messages: []
		};

		data.messages = app.messages;
		message += template(data);

		BootstrapDialog.show({
			type: BootstrapDialog.TYPE_INFO,
			title: property.personalMessage,
			message: message,
			buttons: [
				{
					cssClass: 'btn-primary ui-btn-dialog-small btn-outline-memlok aleft',
					label: property.messageClose,
					action: function (dialogRef) {
						dialogRef.close();
						app.showPersonalMessage = false;
						memlokServer.deleteMessages(app.userPreferences.userId, 'personal', false);
						app.bootstrapPersonalMessage = false;
						app.bootstrapPersonalMessage = false;
						app.showPersonalMessage = true;
					}
				}
			],
			closable: false
		});

	}

}