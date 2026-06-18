export default function loadAbout() {
    const contentDiv = document.createElement('div');
    contentDiv.id = 'content';
    contentDiv.innerHTML = ''; // Обязательно очищаем контейнер перед рендером

    const aboutContainer = document.createElement('div');
    aboutContainer.classList.add('about-wrapper');


    aboutContainer.innerHTML = `
        <h2>About Us</h2>
        <p style="line-height: 1.6; color: #34495e;">
            Welcome to our humble restaurant. We started with a passion for simple, 
            high-quality ingredients and straightforward recipes. No fluff, no spaghetti — just perfectly balanced flavors.
        </p>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #ecf0f1; border-radius: 6px;">
            <h3 style="margin-top: 0;">Visit Us</h3>
            <ul style="list-style-type: none; padding: 0; text-align: left; display: inline-block;">
                <li style="margin-bottom: 8px;"><strong>📍 Address:</strong> 127 Localhost Blvd, Tech District</li>
                <li style="margin-bottom: 8px;"><strong>🕒 Hours:</strong> Mon-Sun: 10:00 AM - 10:00 PM</li>
                <li><strong>📞 Phone:</strong> (555) 123-4567</li>
            </ul>
        </div>
    `;

    contentDiv.appendChild(aboutContainer);
    return contentDiv;
}
