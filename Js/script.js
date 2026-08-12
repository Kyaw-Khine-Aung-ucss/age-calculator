const inputDateTag = document.querySelector("#inputDate");
const resultContainerDiv = document.querySelector(".resultContainerDiv");

inputDateTag.max = new Date().toISOString().split("T")[0]; // get today year/month/day

const calculateAge = () => {
  let resultDay, resultMonth, resultYear;
  let birthdayDate = new Date(inputDateTag.value);
  // const data = birthdayDate.toLocaleDateString() // get today year/month/day

  let birthdayDay = birthdayDate.getDate();
  let birthdayMonth = birthdayDate.getMonth() + 1;
  let birthdayYear = birthdayDate.getFullYear();

  let todayDate = new Date();
  let todayDateDay = todayDate.getDate();
  let todayDateMonth = todayDate.getMonth() + 1;
  let todayDateYear = todayDate.getFullYear();

  resultYear = todayDateYear - birthdayYear;

  if (todayDateMonth >= birthdayMonth) {
    resultMonth = todayDateMonth - birthdayMonth;
  } else {
    resultYear--;
    resultMonth = todayDateMonth + 12 - birthdayMonth; // here there is no problem because 12 months in a year
  }

  if (todayDateDay >= birthdayDay) {
    resultDay = todayDateDay - birthdayDay;
  } else {
    resultMonth--;
    //resultDay = getDaysInMonth(birthdayYear, birthdayMonth) //use getDatsInMonth() because don't know days in month(such as 30, 31, 29, 28 in month)
    resultDay =
      getDaysInMonth(birthdayYear, birthdayMonth) + todayDateDay - birthdayDay;
  }
  if (resultMonth < 0) {
    // if the month is the same and toDateDay is less than birthdayDataDay
    resultMonth = 11;
    resultYear--;
  }

  return {
    years: resultYear,
    months: resultMonth,
    days: resultDay,
  };
};

// this function return exactly days of month
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate(); // use getDatsInMonth() because don't know days in month(such as 30, 31, 29, 28 in month)
}

const handleAgeCalculation = () => {
  if (inputDateTag.value.length > 0) {
    const age = calculateAge();
    resultContainerDiv.innerHTML = ""; //this state is used not to repeat age container element
    let resultContainerTag = document.createElement("div");
    resultContainerTag.classList.add("resultContainer");

    let result_Text = document.createElement("p");

    let imgTag = document.createElement("img");
    imgTag.classList.add("image");
    imgTag.src = "./image/cross-23-16.png";
    result_Text.innerHTML = `You are <span>${age.years}</span> years, <span>${age.months}</span> months and <span>${age.days}</span> days old.`;

    resultContainerTag.append(result_Text, imgTag);
    resultContainerDiv.append(resultContainerTag);

    imgTag.addEventListener("click", () => {
      resultContainerTag.remove();
    });

    inputDateTag.value = "";
  } else {
    inputDateTag.classList.add("error");

    setTimeout(() => {
      inputDateTag.classList.remove("error");
    }, 1000);
  }
};
