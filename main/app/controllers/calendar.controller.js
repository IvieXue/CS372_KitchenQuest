const { Calendar } = require('../models/Database'); // Assuming User schema is defined in Database.js

module.exports = {
    addCalendar:async (req, res) => {
        try {
            const { userId, recipeId, date } = req.body;
    
            // Check if all required data is present
            if (!userId || !recipeId || !date) {
                return res.status(400).json({ message: "Missing required fields." });
            }
    
            // Check if an existing calendar entry exists for the user on that date
            let calendar = await Calendar.findOne({ userId, date });
    
            if (!calendar) {
                // If no entry exists, create a new calendar entry
                calendar = new Calendar({
                    userId,
                    date,
                    recipe: [recipeId] // Initialize with the current recipeId
                });
                await calendar.save();
                return res.status(200).json({ message: "Recipe added to your calendar!" });
            }
    
            // If the calendar entry exists, add the recipeId to the array
            if (!calendar.recipe.includes(recipeId)) {
                calendar.recipe.push(recipeId);
                await calendar.save();
                return res.status(200).json({ message: "Recipe added to your calendar!" });
            } else {
                return res.status(400).json({ message: "Recipe already added for this date." });
            }
        } catch (error) {
            console.error("Error adding to calendar:", error);
            res.status(500).json({ message: "An error occurred while adding to the calendar." });
        }
    }

};
