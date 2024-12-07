const { Recipe } = require('../models/Database'); // Assuming User schema is defined in Database.js

module.exports = {
    showFinder: (req, res) => {
        res.render('pages/finder', {
            search: searchQuery,  // The search term
            name: req.user.name,
            userProfileImage: req.user.userProfileImage,
            currentPath: req.path,
            recipes,
            totalPages,
            currentPage: page
        });
    },

    searchFinder: async (req, res) => {
        const { searchTerm, tags, page = 1 } = req.body;
    
        // Set up query object
        const query = {};
    
        // Search by search term (optional)
        if (searchTerm) {
            query.$text = { $search: searchTerm };
        }
    
        // Filter by tags (checkboxes and radio buttons)
        if (tags && tags.length > 0) {
            query.tags = { $all: tags };  // Ensure all tags are matched
            query.tags = query.tags || {};  // If not already present, initialize query.tags
            query.tags.$in = query.tags.$in || [];  // Ensure $in is an array
            query.tags.$in.push(tags);
        }
    
        try {
            // Paginate and fetch recipes
            const pageSize = 10;  // Define the number of recipes per page
            const skip = (page - 1) * pageSize;
    
            const recipes = await Recipe.find(query)
                .skip(skip)
                .limit(pageSize);
    
            // Get total count for pagination
            const totalRecipes = await Recipe.countDocuments(query);
            const totalPages = Math.ceil(totalRecipes / pageSize);
    
            // console.log('Sending Response:', { recipes, totalPages });
            // Render the page with the search results
            res.render('pages/finder', {
                search: searchTerm,  // Include the search term (empty on initial load)
                name: req.user.name,
                userProfileImage: req.user.userProfileImage,
                currentPath: req.path,
                recipes, // Pass all recipes (or filtered recipes if search term exists)
                totalPages,
                currentPage: page
            });
        } catch (error) {
            console.error('Error fetching recipes:', error);
            res.status(500).send('Internal Server Error');
        }
    }
    
}