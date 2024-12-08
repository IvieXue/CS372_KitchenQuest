import requests
from bs4 import BeautifulSoup

# URL of the page to scrape
url = "https://www.allrecipes.com/recipes/739/healthy-recipes/diabetic/"

# Send an HTTP request to the URL
response = requests.get(url)
response.raise_for_status()

# Parse the HTML content using BeautifulSoup
soup = BeautifulSoup(response.text, 'html.parser')

# Loop through the sections (e.g., tax-sc__recirc-list_1-0, tax-sc__recirc-list_2-0, ..., tax-sc__recirc-list_8-0)
for i in range(1, 9):  # Loop from 1 to 8 (for tax-sc__recirc-list_1-0 to tax-sc__recirc-list_8-0)
    section = soup.find('div', id=f'tax-sc__recirc-list_{i}-0')  # Dynamically generate the ID for each section
    if section:
        links = section.find_all('a', href=True)  # Find all <a> tags with href attribute
        recipe_links = [link['href'] for link in links]  # Extract the href values
        
        # Optionally, save the links to a text file (append mode)
        with open('recipes.txt', 'a') as file:
            for link in recipe_links:
                file.write(link + '\n')  # Write each link to the file

        print(f"Successfully scraped {len(recipe_links)} links from section {i}!")
    else:
        print(f"Section with ID 'tax-sc__recirc-list_{i}-0' not found!")

print("Links saved to recipes.txt")
