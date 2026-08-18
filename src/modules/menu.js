function createMenuPage() {
    const menuContainer = document.createElement("div");
    menuContainer.id = "menu-container";

    menuContainer.innerHTML = `
        <h2>Menu</h2>

        <div class="item-category">
            <h3>Starters</h3>

            <div class="item-content">
                <p>Garlic Herb Bread</p>
                <p>Toasted sourdough with garlic butter and fresh herbs</p>
                <p>5 EUR</p>
            </div>

            <div class="item-content">
                <p>Crispy Chicken Bites</p>
                <p>Golden chicken pieces served with house sauce</p>
                <p>8 EUR</p>
            </div>

            <div class="item-content">
                <p>Bruschetta</p>
                <p>Toasted bread topped with tomato, basil, and olive oil</p>
                <p>7 EUR</p>
            </div>

            <div class="item-content">
                <p>Creamy Mushroom Soup</p>
                <p>Mushrooms, herbs, and cream in a rich broth</p>
                <p>6 EUR</p>
            </div>
        </div>

        <div class="separator"></div>

        <div class="item-category">
            <h3>Main Course</h3>

            <div class="item-content">
                <p>Classic Beef Burger</p>
                <p>Grilled beef patty, cheddar, lettuce, tomato, and house sauce</p>
                <p>12 EUR</p>
            </div>

            <div class="item-content">
                <p>Grilled Chicken Pasta</p>
                <p>Creamy garlic sauce, grilled chicken, and penne</p>
                <p>14 EUR</p>
            </div>

            <div class="item-content">
                <p>Creamy Mushroom Pasta</p>
                <p>Sautéed mushrooms, parmesan, and creamy herb sauce</p>
                <p>13 EUR</p>
            </div>

            <div class="item-content">
                <p>Herb Grilled Chicken</p>
                <p>Grilled chicken breast with roasted vegetables and potatoes</p>
                <p>15 EUR</p>
            </div>

            <div class="item-content">
                <p>Classic Margherita Pizza</p>
                <p>Tomato, mozzarella, basil, and olive oil</p>
                <p>11 EUR</p>
            </div>

            <div class="item-content">
                <p>The Olive Table Pizza</p>
                <p>Pepperoni, mushrooms, olives, peppers, mozzarella, and herbs</p>
                <p>14 EUR</p>
            </div>

            <div class="item-content">
                <p>Grilled Beef Steak</p>
                <p>Tender grilled steak served with potatoes and seasonal vegetables</p>
                <p>19 EUR</p>
            </div>
        </div>

        <div class="separator"></div>

        <div class="item-category">
            <h3>Sides</h3>

            <div class="item-content">
                <p>Truffle Fries</p>
                <p>Crispy fries with parmesan and herbs</p>
                <p>6 EUR</p>
            </div>

            <div class="item-content">
                <p>Roasted Potatoes</p>
                <p>Crispy potatoes with garlic and rosemary</p>
                <p>5 EUR</p>
            </div>

            <div class="item-content">
                <p>Garden Salad</p>
                <p>Mixed greens, tomato, cucumber, and house dressing</p>
                <p>6 EUR</p>
            </div>
        </div>

        <div class="separator"></div>

        <div class="item-category">
            <h3>Desserts</h3>

            <div class="item-content">
                <p>Chocolate Lava Cake</p>
                <p>Warm chocolate cake with a molten center</p>
                <p>7 EUR</p>
            </div>

            <div class="item-content">
                <p>Classic Cheesecake</p>
                <p>Creamy cheesecake with berry sauce</p>
                <p>7 EUR</p>
            </div>

            <div class="item-content">
                <p>Tiramisu</p>
                <p>Espresso-soaked ladyfingers with mascarpone cream</p>
                <p>8 EUR</p>
            </div>

            <div class="item-content">
                <p>Vanilla Panna Cotta</p>
                <p>Silky vanilla cream topped with seasonal berries</p>
                <p>7 EUR</p>
            </div>
        </div>

        <div class="separator"></div>

        <div class="item-category">
            <h3>Drinks</h3>

            <div class="item-content">
                <p>Fresh Lemonade</p>
                <p>4 EUR</p>
            </div>

            <div class="item-content">
                <p>Iced Tea</p>
                <p>3 EUR</p>
            </div>

            <div class="item-content">
                <p>Sparkling Water</p>
                <p>3 EUR</p>
            </div>

            <div class="item-content">
                <p>Fresh Orange Juice</p>
                <p>4 EUR</p>
            </div>

            <div class="item-content">
                <p>House Coffee</p>
                <p>3 EUR</p>
            </div>
        </div>
    `;

    return menuContainer;
}

export default createMenuPage;
