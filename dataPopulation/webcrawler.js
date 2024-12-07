const MONGODB_URI="mongodb+srv://alawizard01:Five3902@kitchenquestcluster.6qd9k.mongodb.net/kitchenQuest?retryWrites=true&w=majority&appName=kitchenQuestCluster";
const axios = require('axios');
const cheerio = require('cheerio');
const { MongoClient } = require('mongodb');
const fs = require('fs');

const client = new MongoClient(MONGODB_URI);

// Array of 20 generic image paths (from temp1.jpg to temp20.jpg)
const genericImages = [
    '/images/temp1.jpg',
    '/images/temp2.jpg',
    '/images/temp3.jpg',
    '/images/temp4.jpg',
    '/images/temp5.jpg',
    '/images/temp6.jpg',
    '/images/temp7.jpg',
    '/images/temp8.jpg',
    '/images/temp9.jpg',
    '/images/temp10.jpg',
    '/images/temp11.jpg',
    '/images/temp12.jpg',
    '/images/temp13.jpg',
    '/images/temp14.jpg',
    '/images/temp15.jpg',
    '/images/temp16.jpg',
    '/images/temp17.jpg',
    '/images/temp18.jpg',
    '/images/temp19.jpg',
    '/images/temp20.jpg'
];

async function fetchRecipeAndSave(recipeUrl) {
    try {
        console.log("Connecting to MongoDB...");
        await client.connect();
        const db = client.db('kitchenQuest');
        const recipesCollection = db.collection('recipes');
        console.log("Connected to MongoDB!");

        console.log(`Fetching recipe from: ${recipeUrl}`);
        const response = await axios.get(recipeUrl);
        const $ = cheerio.load(response.data);

        // Extracting the title (name)
        const name = $('#main article#allrecipes-article_1-0 div.loc.article-post-header h1').text().trim() || '';

        // Extracting the description
        const description = $('#article-header--recipe_1-0 > p').text().trim() || '';

        // Function to parse time and convert to minutes
        const parseTime = (timeStr) => {
            let totalMinutes = 0;
            let match;
            console.log(`Parsing time string: "${timeStr}"`); // Debugging line
            const timeRegex = /(\d+)\s*(hr|min|hrs|mins)/gi;

            while ((match = timeRegex.exec(timeStr)) !== null) {
                const value = parseInt(match[1]);
                if (match[2].startsWith("hr")) {
                    totalMinutes += value * 60;
                } else if (match[2].startsWith("min")) {
                    totalMinutes += value;
                }
            }

            console.log(`Converted time: ${totalMinutes} minutes`); // Debugging line
            return totalMinutes;
        };

        // Helper function to check if the label is related to time or servings
        const isTimeLabel = (labelText) => {
            const timeLabels = ['prep time', 'cook time', 'total time'];
            return timeLabels.some(label => labelText.toLowerCase().includes(label));
        };

        // Initialize variables for prepTime, cookTime, totalTime, and servings
        let prepTime = '';
        let cookTime = '';
        let totalTimeText = '';  // Variable to store total time text

        // Loop through all the label-value pairs
        $('#main article#allrecipes-article_1-0 div#mm-recipes-details_1-0 div.mm-recipes-details__content > div.mm-recipes-details__item').each(function(index) {

            // Get the label text and value
            const labelText = $(this).find('.mm-recipes-details__label').text().trim().toLowerCase();
            const valueText = $(this).find('.mm-recipes-details__value').text().trim();

            console.log('Label:', labelText);
            console.log('Value:', valueText);

            // Check if the label is related to time or servings
            if (isTimeLabel(labelText)) {
                if (labelText.includes('prep time')) {
                    prepTime = valueText || '';  // Set prep time if label matches
                } else if (labelText.includes('cook time')) {
                    cookTime = valueText || '';  // Set cook time if label matches
                } else if (labelText.includes('total time')) {
                    totalTimeText = valueText || '';  // Set total time if label matches
                } else if (labelText.includes('servings')) {
                    // Set servings if label matches
                }
            }
        });

        // Parse the total time
        const totalTime = parseTime(totalTimeText);

        console.log(`Prep Time: ${prepTime}`);
        console.log(`Cook Time: ${cookTime}`);
        console.log(`Total Time: ${totalTime}`);

        // Extracting ingredients
        const ingredients = [];
        $('#main article#allrecipes-article_1-0 div#mm-recipes-lrs-ingredients_1-0 ul.mm-recipes-structured-ingredients__list li').each((_, el) => {
            const ingredient = $(el).text().trim().toLowerCase();
            if (ingredient) ingredients.push(ingredient);
        });

        // Extracting steps
        const steps = [];
        $('#main article#allrecipes-article_1-0 div.loc.article-content div#mm-recipes-steps_1-0 div#mm-recipes-steps__content_1-0 ol li').each((_, el) => {
            const step = $(el).text().trim();
            if (step) steps.push(step);
        });

        console.log({ name, description, prepTime, cookTime, totalTime, ingredients, steps });

        // Determine tags
        const tags = [];
        const allergenTags = {
            Vegetarian: ['meat', 'chicken', 'beef', 'pork', 'fish', 'shrimp', 'sausage', 'ham', 'bacon', 'turkey', 'duck', 'lamb', 'goat', 'veal', 'shellfish', 'caviar', 'anchovies', 'chorizo'],
            'Egg-free': ['egg', 'eggs', 'mayonnaise', 'custard', 'meringue', 'omelet', 'frittata', 'quiche', 'hollandaise', 'egg wash', 'egg yolk', 'egg white', 'eggplant (misleading name)', 'scrambled eggs', 'baked goods with eggs'],
            'Soy-free': ['soy', 'tofu', 'soya', 'edamame', 'soy sauce', 'tempeh', 'miso', 'soy lecithin', 'soy protein', 'soybean', 'natto', 'teriyaki', 'soybean oil', 'vegetable oil (if made with soy)'],
            'Nut-free': ['nut', 'almond', 'pecan', 'walnut', 'cashew', 'peanut', 'hazelnut', 'pistachio', 'macadamia', 'brazil nut', 'pine nut', 'shea nut', 'filbert', 'marzipan', 'nut butter', 'granola', 'pesto'],
            'Gluten-free': ['flour', 'bread', 'pasta', 'wheat', 'crust', 'rolls', 'dough', 'barley', 'rye', 'oats', 'semolina', 'spelt', 'kamut', 'couscous', 'seitan', 'wheat starch', 'malt', 'beer', 'bulgur', 'pie shell'],
            'Dairy-free': ['milk', 'butter', 'cheese', 'cream', 'yogurt', 'ghee', 'cream cheese', 'sour cream', 'buttermilk', 'cottage cheese', 'whey', 'casein', 'milk powder', 'evaporated milk', 'condensed milk', 'cheese powder', 'cheese sauce'],
            'Shellfish': ['shrimp', 'lobster', 'crab', 'clams', 'oysters', 'scallops', 'mussels', 'squid', 'octopus']
        };
       
        const diabetesFriendly = [
            'sugar', 'corn syrup', 'honey', 'maple syrup', 'molasses', 'glucose', 'sweetened', 
            'high fructose corn syrup', 'agave syrup', 'fruit juice concentrate', 'brown sugar', 
            'white sugar', 'cane sugar', 'confectioners sugar', 'cornstarch', 'sucrose', 'fructose', 
            'sorbitol', 'xylitol', 'artificial sweeteners', 'aspartame', 'sucralose', 'saccharin', 
            'stevia', 'coconut sugar', 'date sugar', 'syrups', 'frosting', 'candies', 'chocolate', 
            'sweetened condensed milk', 'sweetened yogurt', 'energy drinks', 'sweetened beverages', 
            'granola bars', 'fruit preserves', 'jam', 'jelly', 'ice cream', 'pudding', 'cakes', 'pies', 
            'cookies', 'pastries', 'sweetened cereal', 'frozen desserts', 'baked goods with sugar', 
            'muffins', 'sweets', 'desserts', 'sugar alcohols', 'caramel', 'chocolate syrup'
        ];

        // Check the title first for special diet tags
        const titleLower = name.toLowerCase();
        for (const [tag, allergens] of Object.entries(allergenTags)) {
            if (allergens.some(allergen => titleLower.includes(allergen))) {
                console.log(`Found allergen in title for tag: ${tag}`); // Debugging
                continue; // Skip further checking for this tag
            }
            // Fallback: Check the ingredients if not found in the title
            if (!allergens.some(allergen => ingredients.some(ingredient => ingredient.includes(allergen)))) {
                tags.push(tag);
            }
        }

        const diabetesKeywords = ['lowfat', 'diabetic', 'diabetic-friendly', 'sugarless', 'sugar-free', ,'no sugar', 'no-sugar', 'diabetes-friendly'];
        // Check for Diabetes-friendly in the title first
        if (diabetesKeywords.some(keyword => titleLower.includes(keyword))) {
            tags.push('Diabetes-friendly');
        } else {
            // Fallback: Check the ingredients if not found in the title
            if (!ingredients.some(ingredient => diabetesFriendly.some(sweetener => ingredient.includes(sweetener)))) {
                tags.push('Diabetes-friendly');
            }
        }

        // Cook Time Tags
        if (totalTime <= 15) {
            tags.push('15 Minutes');
        } else if (totalTime <= 30) {
            tags.push('30 Minutes');
        } else if (totalTime <= 45) {
            tags.push('45 Minutes');
        } else if (totalTime <= 60) {
            tags.push('1 Hour');
        } else {
            tags.push('1 Hour+');
        }

        // Meal Tags: Check title first for meal-related keywords
        const mealKeywords = {
            Breakfast: [
                "breakfast", "pancake", "waffle", "egg", "eggs", "toast", "bagel", "cereal", "granola", "oatmeal", 
                "hash browns", "sausage", "bacon", "scrambled eggs", "omelet", "smoothie", "porridge", "muffin", 
                "croissant", "breakfast burrito", "quiche"
            ],
            Lunch: [
                "lunch", "sandwich", "salad", "soup", "wrap", "bento", "burger", "taco", "quesadilla", 
                "grilled cheese", "pasta salad", "rice bowl", "poke bowl", "panini", "vegetable soup", "clam chowder", 
                "chili", "chicken salad", "egg salad", "club sandwich"
            ],
            Dinner: [
                "dinner", "steak", "chicken", "pasta", "meatballs", "curry", "roast", "lasagna", "stew", 
                "risotto", "casserole", "noodles", "seafood", "fish", "lamb", "prime rib", "chow mein", 
                "pad thai", "shepherd's pie", "stuffed peppers", "grilled salmon"
            ],
            Dessert: [
                "cake", "cookie", "pie", "brownie", "ice cream", "pudding", "cheesecake", "cupcake", "mousse", 
                "macaroon", "tart", "eclair", "truffle", "sorbet", "gelato", "fudge", "donut", "cobbler", "crumble", 
                "crepe", "churro"
            ]
        };

        let mealFound = false;
        for (const [meal, keywords] of Object.entries(mealKeywords)) {
            if (keywords.some(keyword => titleLower.includes(keyword))) {
                tags.push(meal);
                mealFound = true;
                console.log(`Found meal tag in title: ${meal}`); // Debugging
                break;
            }
        }

        // Fallback for meal-related keywords based on ingredients
        if (!mealFound) {
            for (const [meal, keywords] of Object.entries(mealKeywords)) {
                if (keywords.some(keyword => ingredients.some(ingredient => ingredient.includes(keyword)))) {
                    tags.push(meal);
                    console.log(`Found meal tag in ingredients: ${meal}`); // Debugging
                    break;
                }
            }
        }

        console.log({ tags });

        // Image extraction: Try to find image URL from the website
        const imageUrl = getRandomImage($) || getRandomImage(); // Use random image from list
        console.log(`Image URL: ${imageUrl}`);

        // Save to MongoDB
        const recipeData = {
            name,
            link: recipeUrl,
            description,
            steps,
            ingredients,
            totalTime: totalTimeText,  // Keep the total time as the text, to be parsed later
            prepTime: prepTime || '',  // Set prep time, or default to empty string if not found
            cookTime: cookTime || '',  // Set cook time, or default to empty string if not found
            tags,
            image: imageUrl,
            creatorId: null,
        };

        const result = await recipesCollection.insertOne(recipeData);
        console.log(`Recipe saved with ID: ${result.insertedId}`);
    } catch (err) {
        console.error('Error fetching or inserting recipe:', err.message);
    } finally {
        await client.close();
        console.log("MongoDB connection closed.");
    }
}

// Function to get a random image from the generic list
function getRandomImage() {
    const randomIndex = Math.floor(Math.random() * genericImages.length);
    return genericImages[randomIndex];
}

// Function to read URLs from a text file and call fetchRecipeAndSave
async function processLinksFromFile(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        const links = data.split('\n').filter(link => link.trim() !== '');

        for (const link of links) {
            await fetchRecipeAndSave(link);
        }
    } catch (err) {
        console.error('Error reading file:', err.message);
    }
}

// Example usage with your links text file
processLinksFromFile('recipes.txt');
