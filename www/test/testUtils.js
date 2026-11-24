/**
 * Created by delmarhager on 12/15/15.
 */
function createList(length) {
	var value = 1,
		dayList = [];
	while (value <= length) {
		dayList.unshift(value);
		value++;
	}
	return dayList;
}