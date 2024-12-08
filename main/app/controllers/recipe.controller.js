const { Recipe } = require('../models/Database'); // Assuming User schema is defined in Database.js

module.exports = {
    showFinder: (req, res) => {
        res.render('pages/finder', {
            search: searchQuery,  // The search term
            name: req.user.name,
            userProfileImage: req.user.userProfileImage,
            currentPath: req.path,
            recipes,
            userId: req.user._id,
            totalPages,
            currentPage: page
        });
    },

    searchFinder: async (req, res) => {
        const { page = 1, searchTerm = '', tags = [] } = req.body; // Now using req.body, not req.query
        console.log("req body: ", req.body);

        // Set up query object
        const query = {};

        // Search by search term (optional)
        if (searchTerm) {
            query.$text = { $search: searchTerm };
        }

        // Filter by tags (checkboxes and radio buttons)
        if (tags && tags.length > 0) {
            query.tags = { $all: tags };  // Match any tags in the tags array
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

            // Send the response with the fetched recipes
            res.json({
                recipes,
                totalPages,
                currentPage: page,
            });
        } catch (error) {
            console.error('Error fetching recipes:', error);
            res.status(500).send('Internal Server Error');
        }
    },

    // showRecipes: async (req, res) => {
    //     try {
    //         const recipeId = req.params.id; // Get recipe ID from URL
    //         const recipe = await Recipe.findById(recipeId); // Find recipe by ID in database
    //         if (!recipe) {
    //             return res.status(404).json({ message: 'Recipe not found' });
    //         }
    //         res.json(recipe); // Return the recipe data as JSON
    //     } catch (error) {
    //         console.error(error);
    //         res.status(500).json({ message: 'Error fetching recipe' });
    //     }
    // }

    showRecipe: async (req, res) => {
        try {
            const recipeId = req.params.id;  // Get recipe ID from URL
            const recipe = await Recipe.findById(recipeId); // Find recipe by ID in the database

            if (!recipe) {
                return res.status(404).json({ message: 'Recipe not found' });
            }

            // Render the recipe details page with the recipe data
          //  res.render('recipe', { recipe });
            res.render('pages/recipe', { name: req.user.name, userProfileImage: req.user.userProfileImage, userId: req.user._id, recipeId: recipe._id, currentPath: req.path, recipe });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error fetching recipe' });
        }
    }
}