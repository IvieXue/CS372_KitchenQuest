document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded');  // Debugging to see if the page loaded and script executed properly

    const recipeContainer = document.querySelector('.recipe-cards');
    const paginationContainer = document.querySelector('.pagination-container');

    // Get current search term and page from the URL
    const urlParams = new URLSearchParams(window.location.search);
    let searchQuery = urlParams.get('search') || '';  // Default to empty string if no search term
    let currentPage = parseInt(urlParams.get('page')) || 1;  // Default to page 1 if not provided

    // Log out the values to ensure the page and search are being correctly extracted
    console.log('Search Query:', searchQuery);
    console.log('Current Page:', currentPage);

    const form = document.querySelector('form');
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        console.log('Search Query:', searchQuery);
        console.log('Current Page:', currentPage);
        
        const formData = new FormData(form);
        const body = {};

        formData.forEach((value, key) => {
            if (!body[key]) {
                body[key] = [];
            }
            body[key].push(value); // Collect multiple values (e.g., checkboxes)
        });

        // Collect selected tags (checkboxes and radio buttons)
        const tags = [];
        const checkboxes = document.querySelectorAll('input[name="allergies"]:checked');
        checkboxes.forEach(checkbox => {
            tags.push(checkbox.value);  // Push checked values to the tags array
        });

        const meals = document.querySelector('input[name="meals"]:checked');
        if (meals) {
            tags.push(meals.value); // Push selected meal type (radio button)
        }

        const cooktime = document.querySelector('input[name="cooktime"]:checked');
        if (cooktime) {
            tags.push(cooktime.value); // Cooktime filter (radio button)
        }

        // Include selected tags in the request body
        body.tags = tags;

        // Make a POST request to send the data to the server
        const response = await fetch('/finder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (response.ok) {
            const { recipes, totalPages, currentPage } = await response.json();
            renderRecipes(recipes);
            renderPagination(totalPages, currentPage);
        } else {
            console.error('Error:', await response.text());
        }
    });



    // Initial fetch of recipes when the page loads
    fetchRecipes(currentPage, searchQuery);  // This should trigger the function

    async function fetchRecipes(page = 1, search = '') {
        console.log('Fetching recipes...');  // Debugging line to see if the function is triggered


        const response = await fetch('/finder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                search: search,
                page: page
            })
        });

        console.log('After Fetch');
        // Check if the response is OK (status code 200)
        if (!response.ok) {
            console.error('Error fetching recipes:', response.status, response.statusText);
            return;
        }

        try {
            console.log('Before await');
            const { recipes, totalPages, currentPage } = await response.json();
            console.log('After await');

            if (!recipes) {
                console.log("something broke");
            }
            console.log("this should work");
            console.log(recipes);
            console.log('Fetched Recipes:', recipes);  // Debugging line to check the data
            console.log('Total Pages:', totalPages);  // Debugging line to check totalPages

            if (!recipes || recipes.length === 0) {
                recipeContainer.innerHTML = '<p>No recipes found</p>';
                return;
            }

            // Clear previous recipes
            recipeContainer.innerHTML = '';

            // Render each recipe as a card
            recipes.forEach(recipe => {
                const recipeCard = document.createElement('div');
                recipeCard.classList.add('recipe-card');
                recipeCard.innerHTML = `
                    <img src="${recipe.image || '../images/default.jpg'}" alt="Recipe Image" class="recipe-banner">
                    <div class="recipe-body">
                        <h4 class="recipe-name">${recipe.name}</h4>
                        <p class="recipe-description">${recipe.cookTime} | ${recipe.tags.join(', ')}</p>
                    </div>
                `;
                recipeContainer.appendChild(recipeCard);
            });

            // Call the renderPagination function
            renderPagination(totalPages, currentPage);
        } catch (error) {
            console.error('Error parsing JSON:', error);
        }
    }


    // Function to render pagination controls
    function renderPagination(totalPages, currentPage) {
        console.log('Rendering Pagination');  // Debugging line to check if this function is invoked

        const paginationLimit = 3; // Limit number of pages to display before and after the current page
        paginationContainer.innerHTML = '';  // Clear previous pagination

        // Create the "Previous" button if not on the first page
        if (currentPage > 1) {
            const prevButton = document.createElement('a');
            prevButton.classList.add('pagination-btn');
            prevButton.textContent = 'Prev';
            prevButton.href = `?search=${searchQuery}&page=${currentPage - 1}`;
            paginationContainer.appendChild(prevButton);
        }

        // Show the first few pages
        for (let i = 1; i <= Math.min(paginationLimit, totalPages); i++) {
            const button = document.createElement('a');
            button.classList.add('pagination-btn');
            button.textContent = i;
            button.href = `?search=${searchQuery}&page=${i}`;
            if (i === currentPage) {
                button.classList.add('active');  // Mark the current page as active
            }
            paginationContainer.appendChild(button);
        }

        // Add "..." for middle pages if there's a gap
        if (currentPage > paginationLimit + 1) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            paginationContainer.appendChild(ellipsis);
        }

        // Show pages near the current page (currentPage - 1, currentPage, currentPage + 1)
        for (let i = Math.max(currentPage - 1, paginationLimit + 1); i <= Math.min(currentPage + 1, totalPages - paginationLimit); i++) {
            const button = document.createElement('a');
            button.classList.add('pagination-btn');
            button.textContent = i;
            button.href = `?search=${searchQuery}&page=${i}`;
            if (i === currentPage) {
                button.classList.add('active');
            }
            paginationContainer.appendChild(button);
        }

        // Add "..." for the last pages if there's a gap
        if (currentPage < totalPages - paginationLimit) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            paginationContainer.appendChild(ellipsis);
        }

        // Show the last few pages
        for (let i = totalPages - paginationLimit + 1; i <= totalPages; i++) {
            const button = document.createElement('a');
            button.classList.add('pagination-btn');
            button.textContent = i;
            button.href = `?search=${searchQuery}&page=${i}`;
            if (i === currentPage) {
                button.classList.add('active');
            }
            paginationContainer.appendChild(button);
        }

        // Create the "Next" button if not on the last page
        if (currentPage < totalPages) {
            const nextButton = document.createElement('a');
            nextButton.classList.add('pagination-btn');
            nextButton.textContent = 'Next';
            nextButton.href = `?search=${searchQuery}&page=${currentPage + 1}`;
            paginationContainer.appendChild(nextButton);
        }
    }
});
