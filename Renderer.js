class Renderer {
    render(data) {
        this._clearPage();
        this._renderMainUser(data.mainUser);
        this._renderFriends(data.friends);
        this._renderQuote(data.quote);
        this._renderPokemon(data.pokemon);
        this._renderAboutMe(data.aboutMe);
    }

    _renderMainUser(mainUser) {
        document.getElementById('profile-img').src = mainUser.profilePic;        
        document.getElementById('profile-name').textContent = mainUser.name;
        document.getElementById('profile-location').textContent = mainUser.location;
    }

    _renderFriends(friends) {
        const friendsList = document.getElementById('friends-list');
        
        friends.forEach(friend => {
            const li = document.createElement('li');
            li.textContent = friend;
            friendsList.appendChild(li);
        });
    }

    _renderQuote(quote) {
        document.getElementById('quote-text').textContent = `"${quote}"`;
    }

    _renderAboutMe(aboutMeText) {
        document.getElementById('about-me-text').textContent = aboutMeText;
    }

    _renderPokemon(pokemon) {
        document.getElementById('pokemon-img').src = pokemon.image;
        document.getElementById('pokemon-name').textContent = pokemon.name;
    }

    _renderAboutMe(aboutMeText) {
        document.getElementById('about-me-text').textContent = aboutMeText;
    } 

    _clearPage() {
        const friendsList = document.getElementById('friends-list');
        friendsList.innerHTML = ''; 
    }
}