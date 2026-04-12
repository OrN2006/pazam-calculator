
// 1. מקבלים את התאריך של היום
const today = new Date();


// 2. חילוץ התאריך לפי מיקום (ישראל) ובפורמט הנכון
const yyyyMmDdToday = today.toLocaleDateString('en-CA', {
    timeZone: 'Asia/Jerusalem'
});
// 3. מחילים את התאריך על מאפיין ה-max של ה-input
document.getElementById('drafted').setAttribute('max', yyyyMmDdToday);




//Initial web variable
const submitButton = document.querySelector("button");
const addMataiText = document.querySelector(".gradient-text");

submitButton.addEventListener("click", () => {
    const selectedGenderRadio = document.querySelector('input[name="gender"]:checked').value;
    const draftDate = document.querySelector('input[type="date"]').value;
    if (draftDate !== "") {
        let pazamDays = calcPazam(new Date(draftDate));
        let pazamPrecentage = selectedGenderRadio === "man" ? handleMan(pazamDays):
        selectedGenderRadio === "man-job" ? handleManJob(pazamDays)
        : handleWoman(pazamDays);
        pazamPrecentage = pazamPrecentage > 100 ? 100 : pazamPrecentage;
        addMataiText.style.backgroundImage = `linear-gradient(to left, white ${pazamPrecentage}%, transparent ${pazamPrecentage}%)`;
    }

})

function handleMan(pazamdays) {
    const fullService = 2 * 360 + 8 * 30;
    return Math.floor(pazamdays / fullService * 100);

}

function handleManJob(pazamdays) {
    const fullService = 2 * 360 + 6 * 30;
    return Math.floor(pazamdays / fullService * 100);

}

function handleWoman(pazamdays) {
    const fullService = 2 * 360;
    return Math.floor(pazamdays / fullService * 100);
}

function calcPazam(date) {
    return daysBetween(date, today);
}


// Source - https://stackoverflow.com/a/2627482
// Posted by Darin Dimitrov, modified by community. See post 'Timeline' for change history
// Retrieved 2026-04-05, License - CC BY-SA 4.0

function daysBetween(date1, date2) {

    // The number of milliseconds in one day
    const ONE_DAY = 1000 * 60 * 60 * 24;

    // Calculate the difference in milliseconds
    const differenceMs = Math.abs(date1 - date2);

    // Convert back to days and return
    return Math.round(differenceMs / ONE_DAY);

}

