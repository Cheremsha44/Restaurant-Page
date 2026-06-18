const menuData = [
    { name: "Classic Burger", desc: "Juicy beef patty with cheddar, lettuce, and our signature sauce.", price: "$12.00" },
    { name: "Caesar Salad", desc: "Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.", price: "$9.50" },
    { name: "Margherita Pizza", desc: "Fresh tomatoes, mozzarella, basil, and extra virgin olive oil.", price: "$14.00" }
];

export default function loadMenu(){
    const contentDiv = document.createElement('div');
    contentDiv.id = 'content';
    contentDiv.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = 'Our Menu';
    contentDiv.appendChild(title);

    const menuItemsContainer = document.createElement('div');
    menuItemsContainer.classList.add('menu-items');

    menuData.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('menu-item');

        itemDiv.innerHTML = `
        <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <span class="price" style="font-weight: bold; color: #e74c3c;">${item.price}</span>
            <hr style="border: 0; border-top: 1px solid #ecf0f1; margin: 15px 0;">
        `;
        menuItemsContainer.appendChild(itemDiv);
    });

    contentDiv.appendChild(menuItemsContainer);
    return contentDiv
}