const apiManager = new APIManager();
const renderer = new Renderer();

const generateButton = document.getElementById('generate-button');

async function fetchAndRender() {
    await apiManager.fetchData(); 
    renderer.render(apiManager.data); 
}

generateButton.addEventListener('click', fetchAndRender);
fetchAndRender();