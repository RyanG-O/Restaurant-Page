const contentLoader = (function() {

    const contentContainer = document.getElementById('content-container')

    function loadHome(){

        // title
        const title = document.createElement('div');
        title.classList.add('title', 'content');
        title.textContent = 'Verdant';
        contentContainer.appendChild(title);

        // intro
        const intro = document.createElement('div');
        intro.id = 'intro';
        intro.classList.add('content');
        let temp = document.createElement('p');
        temp.textContent = 'Welcome to Verdant — where plant-based cooking takes center stage, not as a substitute, but as the main event';
        intro.appendChild(temp);
        intro.appendChild(document.createElement('br'));
        temp = document.createElement('p');
        temp.textContent = 'We believe vegan food should never feel like it\'s missing something. Every dish on our menu is built from scratch with seasonal, locally-sourced produce, bold spices, and techniques borrowed from cuisines around the world — proving that flavor, comfort, and creativity don\'t require animal products to shine.';
        intro.appendChild(temp);
        intro.appendChild(document.createElement('br'));
        temp = document.createElement('p');
        temp.textContent = 'Whether you\'re a lifelong vegan, plant-curious, or just here for a great meal, pull up a chair. This is food that happens to be kind to animals and the planet — and delicious enough that you won\'t think twice about either.';
        intro.appendChild(temp);
        intro.appendChild(document.createElement('br'));
        temp = document.createElement('p');
        temp.textContent = 'Fresh. Bold. Entirely plant-powered.';
        intro.appendChild(temp);
        contentContainer.appendChild(intro);

        // hours
        const hours = document.createElement('div');
        hours.id = 'hours';
        hours.classList.add('content');
        temp = document.createElement('strong');
        temp.textContent = 'Restaurant Hours';
        temp.classList.add('subheading');
        hours.appendChild(temp);
        hours.appendChild(document.createElement('br'));
        hours.appendChild(document.createElement('br'));
        temp = document.createElement('p');
        temp.textContent = 'Monday: Closed';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Tuesday: 11:00 AM – 9:00 PM';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Wednesday: 11:00 AM – 9:00 PM';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Thursday: 11:00 AM – 9:00 PM';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Friday: 11:00 AM – 10:00 PM';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Saturday: 10:00 AM – 10:00 PM';
        hours.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Sunday: 10:00 AM – 3:00 PM (Brunch only)';
        hours.appendChild(temp);
        contentContainer.appendChild(hours);

        // location
        const location = document.createElement('div');
        location.id = 'location';
        location.classList.add('content');
        temp = document.createElement('strong');
        temp.textContent = 'Verdant';
        location.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = '214 Maple Grove Avenue';
        location.appendChild(temp);
        temp = document.createElement('p');
        temp.textContent = 'Portland, OR 97209';
        location.appendChild(temp);
        contentContainer.appendChild(location);
    }

    function loadMenu(){
        // title
        const title = document.createElement('div');
        title.classList.add('title', 'content');
        title.textContent = 'Menu';
        contentContainer.appendChild(title);

        // menu item 1
        let container = document.createElement('div');
        container.classList.add('content');
        let itemName = document.createElement('p');
        itemName.classList.add('subheading');
        itemName.textContent = 'Roasted Beet Carpaccio - $10';
        container.appendChild(itemName);
        container.appendChild(document.createElement('br'));
        let itemDescription = document.createElement('p');
        itemDescription.textContent = 'whipped cashew ricotta, pistachio, balsamic reduction';
        container.appendChild(itemDescription);
        contentContainer.appendChild(container);

        // menu item 2
        container = document.createElement('div');
        container.classList.add('content');
        itemName = document.createElement('p');
        itemName.classList.add('subheading');
        itemName.textContent = 'Charred Cauliflower Steak - $20';
        container.appendChild(itemName);
        container.appendChild(document.createElement('br'));
        itemDescription = document.createElement('p');
        itemDescription.textContent = 'romesco, herb oil, roasted almonds';
        container.appendChild(itemDescription);
        contentContainer.appendChild(container);

        // menu item 3
        container = document.createElement('div');
        container.classList.add('content');
        itemName = document.createElement('p');
        itemName.classList.add('subheading');
        itemName.textContent = 'Smoky Black Bean Burger - $14';
        container.appendChild(itemName);
        container.appendChild(document.createElement('br'));
        itemDescription = document.createElement('p');
        itemDescription.textContent = 'chipotle aioli, pickles, brioche-style bun, hand-cut fries';
        container.appendChild(itemDescription);
        contentContainer.appendChild(container);
    }

    function loadContact(){
        // title
        const title = document.createElement('div');
        title.classList.add('title', 'content');
        title.textContent = 'Contact Us';
        contentContainer.appendChild(title);

        const container = document.createElement('div');
        container.classList.add('content');
        const owner = document.createElement('p');
        owner.classList.add('subheading');
        owner.textContent = 'Owner'
        container.appendChild(owner);
        container.appendChild(document.createElement('br'));
        const telephone = document.createElement('p');
        telephone.textContent = '18472847391';
        container.appendChild(telephone);
        const email = document.createElement('p');
        email.textContent = 'email@gmail.com';
        container.appendChild(email);
        contentContainer.appendChild(container);
    }

    function removeContent(){
        document.querySelectorAll('#content-container > *').forEach((element) => {
            contentContainer.removeChild(element);
        });
    }

    return {loadHome, loadMenu, loadContact, removeContent};
})();

export default contentLoader;