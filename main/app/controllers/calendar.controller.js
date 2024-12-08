const { Calendar } = require('../models/Database');

module.exports = {

    // Handle the removal of a meal from the calendar
    handleRemove: async (req, res) => {
        try {
            const { recipeId, date } = req.body; // Extract recipeId and date from request body
            const userId = req.user.id; // Get userId from the authenticated user

            console.log("Request Data:", req.body);

            // Find the user's calendar entry for the given date
            const userCalendar = await Calendar.findOne({ userId, date });

            if (!userCalendar) {
                return res.status(404).json({ message: "No meals found for this date" });
            }

            // Remove the recipeId from the recipe array
            const recipeIndex = userCalendar.recipe.indexOf(recipeId);

            if (recipeIndex !== -1) {
                userCalendar.recipe.splice(recipeIndex, 1); // Remove the recipeId from the recipes array
            } else {
                return res.status(404).json({ message: "Recipe not found for this date" });
            }

            // If the recipe array is now empty, delete the entire calendar entry for that date
            if (userCalendar.recipe.length === 0) {
                await Calendar.deleteOne({ _id: userCalendar._id });
            } else {
                // Otherwise, save the updated document
                await userCalendar.save();
            }

            return res.status(200).json({ message: "Meal removed successfully" });
        } catch (err) {
            console.error("Error removing meal:", err);
            return res.status(500).json({ message: "Server error" });
        }
    }

};
