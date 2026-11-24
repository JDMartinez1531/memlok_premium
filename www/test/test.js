/**
 * Created with JetBrains WebStorm.
 * User: delmarhager
 * Date: 8/10/13
 * Time: 3:53 PM
 * To change this template use File | Settings | File Templates.
 */
//uncomment for testing
/*
var should = require('should');
var assert = require('assert');
var request = require('supertest');
var _ = require('lodash');
var utils = require ('../js/utils');
var moment = require('moment');


function createList(length) {
	var value = 1,
		dayList = [];
	while (value <= length) {
		dayList.unshift(value);
		value++;
	}
	return dayList;
}



describe('@Review', function () {
	describe('@Review List', function () {

		it('should return return true for proper list length', function () {
			var listLength = 250;
			var dayList = createList(listLength)
			assert.equal(dayList.length, listLength);
		})
	})

	describe('@Utils List', function () {

		it('should return return true for proper list length', function () {
			//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
			var dailyReviewLength = 12;
			var listLength = 250;
			var verses = createList(listLength);
			var todayVerses = utils.getTodayVerses(verses, 1, 5, 5, 1, dailyReviewLength, 1);
			console.log(todayVerses + "\n");
			assert.equal(todayVerses.length, dailyReviewLength);
		})
	})

	describe('@Utils List', function () {

		it('should return return true for proper list length', function () {
			//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
			var dailyReviewLength = 12;
			var listLength = 250;
			var verses = createList(listLength);
			var todayVerses = utils.getTodayVerses(verses, 1, 7, 5, 4, dailyReviewLength, 1);
			console.log(todayVerses + "\n");
			assert.equal(todayVerses.length, dailyReviewLength);
		})
	})

	describe('@Utils List', function () {

		it('should return return true for proper list length', function () {
			//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
			var dailyReviewLength = 12;
			var listLength = 250;
			var verses = createList(listLength);
			var todayVerses = utils.getTodayVerses(verses, 2, 6, 5, 4, dailyReviewLength, 1);
			console.log(todayVerses + "\n");
			assert.equal(todayVerses.length, dailyReviewLength);
		})
	})

	describe('@Utils List', function () {

		it('should return return true for proper list length', function () {
			//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
			var dailyReviewLength = 12;
			var listLength = 250;
			var verses = createList(listLength);
			var todayVerses = utils.getTodayVerses(verses, 3, 6, 5, 4, dailyReviewLength, 1);
			console.log(todayVerses + "\n");
			assert.equal(todayVerses.length, dailyReviewLength);
		})
	})

	describe('@Utils List', function () {

		it('should return return true for proper list length', function () {
			//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
			var dailyReviewLength = 12;
			var listLength = 250;
			var verses = createList(listLength);
			var todayVerses = utils.getTodayVerses(verses, 4, 6, 5, 4, dailyReviewLength, 1);
			console.log(todayVerses + "\n");
			assert.equal(todayVerses.length, dailyReviewLength);
		})
	})


	it('should return return true for proper list length', function () {
		//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
		var dailyReviewLength = 12;
		var listLength = 20;
		var verses = createList(listLength);
		var todayVerses = utils.getTodayVerses(verses, 1, 5, 5, 4, dailyReviewLength, 1);
		console.log(todayVerses + "\n");
		assert.equal(todayVerses.length, dailyReviewLength);
	})

	it('should return return true for proper list length', function () {
		//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
		var dailyReviewLength = 12;
		var listLength = 20;
		var verses = createList(listLength);
		var todayVerses = utils.getTodayVerses(verses, 2, 5, 5, 4, dailyReviewLength, 1);
		console.log(todayVerses + "\n");
		assert.equal(todayVerses.length, dailyReviewLength);
	})

	it('should return return true for proper list length', function () {
		//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
		var dailyReviewLength = 12;
		var listLength = 20;
		var verses = createList(listLength);
		var todayVerses = utils.getTodayVerses(verses, 3, 5, 5, 4, dailyReviewLength, 1);
		console.log(todayVerses + "\n");
		assert.equal(todayVerses.length, dailyReviewLength);
	})

	it('should return return true for proper list length', function () {
		//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
		var dailyReviewLength = 12;
		var listLength = 20;
		var verses = createList(listLength);
		var todayVerses = utils.getTodayVerses(verses, 4, 5, 5, 4, dailyReviewLength, 1);
		console.log(todayVerses + "\n");
		assert.equal(todayVerses.length, dailyReviewLength);
	})

	it('should return return true for proper list length', function () {
		//getTodayVerses(verses, day, numberOfReviewDays, dailyCardsPerDay, weeklyCardsPerDay, maximumCardsPerDay, week)
		var dailyReviewLength = 12;
		var listLength = 20;
		var verses = createList(listLength);
		var todayVerses = utils.getTodayVerses(verses, 5, 5, 5, 4, dailyReviewLength, 1);
		console.log(todayVerses + "\n");
		assert.equal(todayVerses.length, dailyReviewLength);
	})
})
*/

