/* -- Header -- */
const SCROLL_THRESHOLD = 20;
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav'); // Select the nav element
    const tabs = document.querySelectorAll('.tabs a');

    if (window.scrollY > SCROLL_THRESHOLD) {  // Adjust scroll threshold as needed
        header.classList.add('header-scrolled');
        nav.classList.add('tabs-scrolled'); // Add class to nav
        tabs.forEach(tab => tab.classList.add('tabs-scrolled')); // Optional: add class to tabs
    } else {
        header.classList.remove('header-scrolled');
        nav.classList.remove('tabs-scrolled'); // Remove class from nav
        tabs.forEach(tab => tab.classList.remove('tabs-scrolled')); // Optional: remove class from tabs
    }
});



/* -- Body -- */
/**Variables**/
// Select DOM elements
let calendarHeader = document.querySelector(".display-header"); // calendar's month and year title
let days = document.querySelector(".days"); // where the calendar's days are displayed
let previous = document.querySelector(".left"); // left calendar arrow
let next = document.querySelector(".right"); // right calendar arrow
let selected = document.querySelector(".selected"); // string displaying the day selected on right panel
let meals = document.querySelector(".meals"); // where user's meals are displayed
let viewSelect = document.getElementById('view-select'); // drop down menu for diff calendar views

// Initialize Date variables
let date = new Date(); // date object
let year = date.getFullYear(); // current year 
let month = date.getMonth(); // current month 
let today = new Date(); // today's date

let selectedDay = today; // track the currently selected day
let currentView = "Monthly"; // default view on load

// Select the reset button
let resetBtn = document.getElementById('reset-btn');

// Placeholder array to store meals for specific dates; Will be replaced when database is set up
const placeholderMeals = [
    { date: "Sun Oct 20 2024", meals: ["Pancakes", "Salad", "Grilled Chicken"] },
    { date: "Sat Oct 19 2024", meals: ["Omelette", "Soup", "Spaghetti"] },
    { date: "Thu Oct 31 2024", meals: ["Cereal", "Sandwich", "Steak"] },
];


/**Functions**/
/* -- The updateMonthYear() function sets the month and year displayed in the calendar's header. -- */
function updateMonthYear() {
    let formattedDate = date.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });
    calendarHeader.innerHTML = `${formattedDate}`;
}

/* -- The swicthView() function handles the type of calendar view chosen by the user. -- */
function switchView(view) {
    currentView = view; // the selected view
    // clear the calendar
    days.innerHTML = '';
    // clear the selected meals display
    selected.innerHTML = '';

    // remove any previous view-specific classes
    days.parentElement.classList.remove('week-view');

    // if user selects monthly view, call displayCalendar()
    if (view === 'Monthly') {
        displayCalendar();
        // if user selects weekly view, call displayWeeklyView()
    } else if (view === 'Weekly') {
        days.parentElement.classList.add('week-view');
        displayWeeklyView();
    }
}

// Call switchView() to display monthy calendar set to today
switchView(currentView);

/* -- The displayCalendar() function displays a monthly calendar. -- */
function displayCalendar() {
    // display the month and year header
    updateMonthYear();

    const firstDay = new Date(year, month, 1); // first day of current month
    const firstDayIndex = firstDay.getDay(); // use firstDay to get index (0 to 6) of first day of the week
    const lastDay = new Date(year, month + 1, 0); // last day of current month
    const numberOfDays = lastDay.getDate(); // use lastDay to get number of days in a month

    // place empty divs/days until the first day of the month to even out layout
    for (let x = 0; x < firstDayIndex; x++) {
        // create div
        let div = document.createElement("div");
        // display empty div
        div.innerHTML = "";
        // add empty div to days container
        days.appendChild(div);
    }

    // display the days of the month
    for (let i = 1; i <= numberOfDays; i++) {
        // create div element for each day
        let div = document.createElement("div");
        // current date for day i in the loop
        let currentDate = new Date(year, month, i);
        // store day i's current date as a string in data-date attribute
        div.dataset.date = currentDate.toDateString();
        // display div's day number
        div.innerHTML = i;
        // add div to days contatiner
        days.appendChild(div);
    }
    // load today's meals by default
    displayMealsForDay(today.toDateString());
    // set up calendar behavior
    displaySelected();
}

/* -- The displayWeeklyView() function displays a 7 day calendar. -- */
function displayWeeklyView() {
    // display month and year header
    updateMonthYear();

    let currentWeekDay = selectedDay.getDay(); // index of day selected 0 (Sun) to 6 (Sat)
    let weekStart = new Date(year, month, selectedDay.getDate() - currentWeekDay); // start from Sunday

    // create 7 divs for 7 days of the week
    for (let i = 0; i < 7; i++) {
        let div = document.createElement("div");
        let currentDate = new Date(weekStart);
        currentDate.setDate(weekStart.getDate() + i);
        div.dataset.date = currentDate.toDateString();
        div.innerHTML = currentDate.toLocaleDateString("en-US", { day: 'numeric' });
        days.appendChild(div);
    }
    // load today's meals by default
    displayMealsForDay(today.toDateString());
    // set up calendar behavior
    displaySelected();
}

/* -- The displaySelected() function sets up the calendar's behavior for when a day is clicked. -- */
function displaySelected() {
    // get all div elements representing the days in the .days container
    const dayElements = document.querySelectorAll(".days div");

    // add event listener to each day div
    dayElements.forEach((day) => {
        day.addEventListener("click", (e) => {
            // Update the selected day and store it
            selectedDay = new Date(e.target.dataset.date);
            // Display meals for the selected day
            const selectedDate = e.target.dataset.date;
            displayMealsForDay(selectedDate);
        });
    });
}

/* -- The displayMealsForDay() function displays the user's meals for a selected day
*     (will be remade once database is set up). -- */
function displayMealsForDay(selectedDate) {
    meals.innerHTML = "";
    selected.innerHTML = `Meals For: ${selectedDate}`;

    // Find meals for the selected date
    const mealForDay = placeholderMeals.find(meal => meal.date === selectedDate);

    if (mealForDay) {
        mealForDay.meals.forEach((meal, index) => {
            let mealCard = document.createElement("div");
            mealCard.classList.add("meal-card");

            // Placeholder image for the meal
            let img = document.createElement("img");
            img.src = "tacos.jpg"; // Placeholder image
            img.alt = `${meal} Image`;

            // Create a container for the meal details (title, notes, delete button)
            let mealContent = document.createElement("div");
            mealContent.classList.add("meal-card-content");

            // Meal Title
            let mealTitle = document.createElement("mtitle");
            mealTitle.innerHTML = meal;

            // Notes Section
            let notes = document.createElement("textarea");
            notes.placeholder = "Add your notes here...";

            // Delete Button
            let deleteBtn = document.createElement("button");
            deleteBtn.innerHTML = "Delete";
            deleteBtn.addEventListener("click", () => deleteMealForDay(selectedDate, index));

            // Append title, notes, and delete button to meal content
            mealContent.appendChild(mealTitle);
            mealContent.appendChild(notes);
            mealContent.appendChild(deleteBtn);

            // Append the image and the meal content to the meal card
            mealCard.appendChild(img);
            mealCard.appendChild(mealContent);

            // Append the meal card to the meals container
            meals.appendChild(mealCard);
        });
    } else {
        meals.innerHTML = '<h3 style="color: var(--darkbrown);">No Meals Today!</h3>';
    }
}

/* -- The deleteMealForDay() function deletes a specific meal after the user clicks the delete button on a meal card 
*     (will be remade once database is set up). -- */
function deleteMealForDay(selectedDate, mealIndex) {
    const mealForDay = placeholderMeals.find(meal => meal.date === selectedDate);

    if (mealForDay) {
        mealForDay.meals.splice(mealIndex, 1); // Remove the selected meal
        displayMealsForDay(selectedDate); // Re-render meals for the day
    }
}


/**Event Listeners**/
// Event listener for calendar view selection
viewSelect.addEventListener('change', function () {
    const selectedView = this.value;
    switchView(selectedView);
});

// Event listener for previous arrow click
previous.addEventListener("click", () => {
    // Clear the calendar and selected meals
    days.innerHTML = "";
    selected.innerHTML = "";

    // Navigate to previous month
    month = month - 1;
    if (month < 0) {
        month = 11;
        year = year - 1;
    }
    date.setMonth(month);

    // Re-apply the current view
    switchView(currentView);
});

// Event listener for next arrow click
next.addEventListener("click", () => {
    // Clear the calendar and selected meals
    days.innerHTML = "";
    selected.innerHTML = "";

    // Navigate to next month
    month = month + 1;
    if (month > 11) {
        month = 0;
        year = year + 1;
    }
    date.setMonth(month);

    // Re-apply the current view
    switchView(currentView);
});

// Event listener for reset button
resetBtn.addEventListener("click", () => {
    // Reset selectedDay to today
    selectedDay = today;

    // Reset the view to Monthly
    currentView = "Monthly";

    // Clear the calendar and selected meals
    days.innerHTML = "";
    selected.innerHTML = "";

    // Reset the month and year to the current date
    year = today.getFullYear();
    month = today.getMonth();
    date = new Date(); // Reset date to today

    // Switch to monthly view and re-render
    switchView("Monthly");
});
