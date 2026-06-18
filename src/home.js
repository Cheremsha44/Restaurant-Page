import restImage from './image/123.jpg'

export default function createHome(){
    const homeContainer = document.createElement('div');
    homeContainer.id = 'content';

    const pageTitle = document.createElement('h2');
    pageTitle.id = 'page-title';
    pageTitle.textContent = 'Welcome!';

    const pageDesc = document.createElement('p');
    pageDesc.id = 'page-desc';
    pageDesc.textContent = 'This is where they serve the cleanest, most uncluttered code. A great place to start.';

    const image = document.createElement('img')
    image.id = 'hero-image';
    image.src = restImage;

    homeContainer.appendChild(pageTitle);
    homeContainer.appendChild(pageDesc);
    homeContainer.appendChild(image);

    return homeContainer;
}