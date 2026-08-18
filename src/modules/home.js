import historyImage from "../assets/images/history-section.jpg";
import restaurantImage from "../assets/images/restaurant-section.jpg";
import ingredientImage from "../assets/images/ingredient-section.jpg";
import foodImage from "../assets/images/food-section.jpg";

function createHomePage() {
    const sectionsContainer = document.createElement("div");
    sectionsContainer.id = "section-container";

    sectionsContainer.innerHTML = `
        <div class="section">
            <img src="${historyImage}" alt="History of The Olive Table">

            <div class="section-content">
                <h2>Our History</h2>
                <p>
                    The Olive Table began with a simple idea: good food brings people together.
                    What started as a small family kitchen grew into a place where friends,
                    families, and food lovers could gather around the same table. Over the years,
                    we've stayed true to our roots while continuing to experiment with new flavors
                    and recipes. Every dish we serve is inspired by our love for honest ingredients,
                    thoughtful cooking, and the moments shared around a meal.
                </p>
            </div>
        </div>

        <div class="section">
            <div class="section-content">
                <h2>Our Restaurant</h2>
                <p>
                    At The Olive Table, we believe a restaurant should feel like more than just a
                    place to eat. Our space was designed to be warm, welcoming, and comfortable,
                    whether you're joining us for a quick lunch, a family dinner, or a special
                    evening with friends. From the atmosphere to the smallest details on your plate,
                    everything is designed to make your visit memorable. Take a seat, slow down,
                    and enjoy good food in good company.
                </p>
            </div>

            <img src="${restaurantImage}" alt="The Olive Table restaurant">
        </div>

        <div class="section">
            <img src="${ingredientImage}" alt="Fresh ingredients">

            <div class="section-content">
                <h2>Our Ingredients</h2>
                <p>
                    We believe great food begins with great ingredients. That's why we carefully
                    select fresh produce, quality meats, fragrant herbs, and wholesome ingredients
                    for every dish we prepare. From the first ingredient to the final touch, we
                    keep things simple, fresh, and full of flavor.
                </p>
            </div>
        </div>

        <div class="section">
            <div class="section-content">
                <h2>Our Food</h2>
                <p>
                    Our menu is built around fresh ingredients, familiar flavors, and a little
                    creativity. We prepare our dishes with care, combining timeless favorites with
                    our own modern twists. From hearty mains and freshly prepared sides to indulgent
                    desserts, there's something for everyone at The Olive Table. We keep our food
                    simple, flavorful, and made to be enjoyed.
                </p>
            </div>

            <img src="${foodImage}" alt="Food at The Olive Table">
        </div>
    `;

    return sectionsContainer;
}

export default createHomePage;
